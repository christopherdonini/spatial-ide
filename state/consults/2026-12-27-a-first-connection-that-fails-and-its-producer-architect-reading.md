A FIRST CONNECTION THAT FAILS: the user is shown a message; a producer's lease stays out until a later request sweeps its ticket (30 s or more after the mint), or the file is closed, or the app ends; the piece has a part in the failure no, in the lease no; grades S3, S3
REPORT PATH: state/consults/2026-12-27-a-first-connection-that-fails-and-its-producer-architect-reading.md

Every sentence is READ (at commit f646f76c) unless it begins with HYPOTHESIS. Nothing was run. "The look" is the untiled first request. Shell paths are under `frontends/shell/src/`. The lease stays out only when the look's result is larger than the producer can queue (part 2).

## 1. What the user is shown

A message, and an empty map behind it. Strings are verbatim.

| Place | What stands there |
|---|---|
| Map | No rows, and no words on the map itself |
| Status line (`residency/residencyStatus.ts`) | File opened directly: `The map couldn’t load data from this file. Reopen the file to try again.` Project: `The map couldn’t load data from this file. To try again, open another file or project, then open this project again.` |
| Strip (`residency/loadFailure.ts`, `App.tsx` `onLoadFailed`) | `A load of the map’s data stopped. The app could not tell whether trying again would help.` with code `stream-failed` and message `connection error` |
| Problems | The same condition. It is there alone if something more urgent holds the strip |
| Jobs | `No map loading or export is running.` |
| Console | One entry with the event's name only, not the cause |
| Table | Nothing about the map's failure. It speaks only of its own request: `[P6 placeholder] The table could not be loaded.` with code and message |

The session log also gets `candidate-untiled-terminal` with the kind and the detail.

**Does the advice help?** Yes, if the cause was passing. A second open makes a new handle, a new `Dataset` with its own full pool, and a new look; it also closes the old dataset, which frees the old lease.

- **Pan or zoom:** nothing is asked. No grid was established, so `handleViewportChange` ends at `no-frame`, and the sentence stays.
- **Apply, Clear, a card change:** the status sentence and the strip report go, and a new look is asked for (`reissueUnrestricted`). This is a second way out that the user is not told of.
- **Second open of the same file:** works when it was opened directly. For a project it is refused while the window holds it, which is why the project has its own sentence.

**Where the paper of 24 December no longer matches**
- It says strip, Problems and Jobs are silent for its rows A to D. Strip and Problems now speak (repair B); Jobs still says only that nothing runs.
- It says the only raise of `stream-terminal` is the development-only baseline arm. The candidate arm now raises it too.
- It gives the "Reopen the file" sentence for a project. A project now has its own (repair A).
- It has a failed look counted among the covering failures. That write is gone, so a failed look alone no longer gives "part of this view failed" once a plan has run.

Still right: the sentence for a file opened directly, the pan that does nothing, and Clear starting a new look.

## 2. The producer and its lease

**Its life.** `viewport_query` (`kernel/src/skp.rs`) builds the engine's stream, takes a `Stream` lease and starts the producer's thread. Only then does it mint the ticket, and only then can the page connect. So the producer always runs before any connection is accepted.

It fills a queue of two batches (`MAX_QUEUED_BATCHES`, `engine/src/stream.rs`) and then blocks in `tx.send`, holding the lease. That `send` has no time limit. It wakes only when a slot frees or the receiver is dropped. A result that fits the queue finishes with nobody reading, and its lease comes back by itself. The first batches aim at 64 KiB and then four times that, so the limit is roughly 320 KiB.

HYPOTHESIS: a look of 10,000 polygons is above that, so this file's producer blocked.

**What gives the lease back**
- The producer ends: completion, failure or observed cancel.
- The ticket is redeemed, and the channel then cancels or drops the source.
- The ticket is cancelled or swept while `Pending`, which drops the source.
- `close_dataset`, or the end of the generation, cancels the dataset's tickets.
- The page or the app ends.

**Time limits**
- `TICKET_TTL` is 30 s, but no timer enforces it. It is checked only when a call enters the registry: a `viewport_query` for any open dataset, a mint, a redeem, a cancel or a close.
- `START_TIMEOUT` (120 s, or 5 s when crowded) ends the socket's wait and does not touch the ticket.
- There is none on the blocked `send`, and none on credit.

| Way of failing | The lease |
|---|---|
| (a) never reaches the server | Stays out. The ticket is `Pending`; the server knows nothing |
| (b) origin (403) or token (401) | Stays out. Refused before the upgrade |
| (b) idle count | It refuses no connection; it only shortens the wait for START. If that wait runs out, the ticket stays `Pending` and the lease stays out |
| (b) ceiling on streams | Stays out. Refused before the ticket is redeemed |
| (b) ticket unknown or expired | That ticket no longer holds anything |
| (c) accepted, breaks before START | Stays out. `read_start` gives `Ok(None)` and `handle` returns, with no log line |
| (d) after START, before the first batch | Comes back at once: the channel's reader sees the break and cancels the source. If the OPEN frame itself could not be sent, it comes back at the engine's next delivery |
| (e) later | Comes back at once, the same way |

"Stays out" means until the first registry call 30 s or more after the mint, or the close of the file, or the end of page or app. In an idle app nothing makes that call. The idle, ceiling and ticket refusals of (b) arrive as typed endings with other words, so they are not this case.

**Does the page cancel?** No. `issueUntiledQuery`'s `onTerminal` clears `untiledStreamHandle` and calls no `skpCancel`, so no later path can cancel it either. A cancel would reach the producer: it travels by the control plane, not the broken socket, and `cancel` on a `Pending` ticket drops the source. The same gap stands for a failed tile stream, for the Table's, and for a look whose `dataPlaneAttach` is rejected after the mint.

**How many failures empty a file?** Four within 30 s, each with a result above the queue: the pool has four `Stream` leases for each open. One alone leaves three. The user would then see:
- an Apply or Clear refused in the Filter section with `engine.connections_exhausted`;
- a tile tried once more, then dropped, with the sentence that some areas were not loaded;
- the Table or an export refused with the same code.

After 30 s the next query sweeps first. HYPOTHESIS: the producer's thread returns its lease slightly later, so that same query can still be refused and the one after it pass.

**The case in hand.** A producer active until the app closed fits (a), (b) origin or token, and (c). It does not fit (d) or (e). HYPOTHESIS: with no grid and no user action nothing entered the registry, so nothing swept for those 90 seconds. HYPOTHESIS: "counted as active" was the debug-only line of `pool_poll.rs`, which reads the pool and does not sweep.

## 3. The piece's part

- **Failed connection: has none.** The look's request, its limit, its connection and the handling of a failed end are unchanged in the diff. `protocol/data-plane` is untouched.
- **Producer: has none in this case.** No changed line alters who cancels the look. The new `endRefusedLook` acts only on a refusal at mint or attach. The new `askUnplacedRowsIfDue()` in the look's terminal returns, because nothing was planned.

**Can base and head differ?** Not in the code this case runs through, beyond bookkeeping around the mint. After a first plan they can: head opens one more stream (the unplaced rows), and if that connection fails it is not cancelled either. The gap is old; the piece adds one more place that has it.

`App.tsx` is not in the diff supplied, though the piece's form declares one member there (`hasUsableCovering`). I did not compare that file with the base.

## 4. Why a first connection can fail

`adapterWs.ts` gives `connection error` for any browser `error` event that comes before a terminal frame. It does not record whether the socket had opened. The code allows these causes, in no order of likelihood:
1. The connection is refused or reset, or the server's task has ended. The result of `serve` is discarded, so that end leaves no line.
2. Origin refused, 403.
3. Token refused, 401.
4. The WebSocket handshake or its subprotocol fails.
5. A protocol fault or an abnormal break after the socket opened.
6. The browser, the system or other software blocks or limits the socket.

The app's own content policy is not a cause: `csp` is null.

**What tells them apart today**
- 2 and 3 would repeat for every stream of that process, since origin, token and the cached attach are fixed. One later success in the same run excludes them.
- In a debug build the pool line separates "before redemption" (the lease stays) from "after" (it returns).
- Otherwise none of the six leaves a line of its own. `protocol/data-plane` logs nothing.

**One line for next time:** at the socket's `close` event, write one entry through the existing `logSessionEvent` saying whether `open` had fired, the close code and `wasClean`. It would separate a failure before the handshake from one after it, but not 403, 401 and a refused connection from each other.

## 5. Grades

I found no definition of S1 to S4 in `governance/AUTONOMY.md` or `governance/PRECEDENTS.md`; both searches gave only uses. I graded by the rulings' usage: S1 where the view is wrong and nothing says so (ADV-2026-11-16-12), S3 where it is said or is rare by reading.

- **What is shown: S3.** The failure is told in the status line and on the strip, and the advice works if the cause was passing. The node nearest to it, on a project whose first load failed, is graded S3.
- **The lease: S3.** One failure leaves three of four leases, and the next query after 30 s, or a reopen, frees the fourth. It becomes S2 if a run shows a file left with no stream, or a request refused, because of such leases.

## 6. Is it already known?

**Question 1: yes, whole.** KNOWN-LIMITATIONS item 113 covers it and names a broken connection inside the app as an example. The form A-FAILED-LOAD-SAYS-ITS-CAUSE covers it in §2.5, row `TransportFailed`. The same ending is on record in `state/consults/2026-10-14-shell-status-bar-one-height-e2e-custodian-run-1.md`.

**Question 2: in part, and never as a fault a user can meet.**
- ADR-019, Decision 1's note says a `Pending` ticket holds a leased connection for as long as it sits. That is true, and is the mechanism.
- I found no node in `governance/PLAN.yaml` for it. The nearest are `a-request-refused-for-want-of-a-connection-what-the-shell-does-and-shows`, `a-new-filter-is-refused-while-earlier-first-looks-still-scan-and-the-map-can-stay-empty` and `kernel-ticket-drop-under-registry-lock`, which mentions unredeemed tickets in passing.

**Words that are untrue, or true only at a later call (paraphrased)**
- ADR-019 Decision 5, and the doc of `TICKET_TTL`: an unredeemed ticket is swept and its slot freed. Nothing does so by itself.
- The doc of `TERMINAL_ENTRY_MAX_AGE`: an abandoned client's disconnect is the data plane's to clean up. True only after redemption.
- The doc of `sweep_expired`: the wait is bounded by `TICKET_TTL`. True for a caller of `viewport_query`, not for an idle app.
- KNOWN-LIMITATIONS item 56: four connections for streams. After such a failure fewer are usable, and its list of what uses them up leaves this out.
- Node `dataset-stream-doc-producer-runs-ahead` already records a related untrue doc: that the producer starts at the first read.

## Files read

**Whole:** `streaming/` adapterWs.ts, transport.ts, dataPlaneClient.ts, formatTerminalRefusal.ts; `residency/` loadFailure.ts, residencyStatus.ts; table/tableSource.ts; diagnostics/log.ts; `protocol/data-plane/src/` server.rs, adapter_ws.rs, pump.rs, session.rs, transport.rs; engine/src/cancel.rs; `src-tauri/src/` pool_poll.rs, origin.rs; the paper of 24 December; the form A-FAILED-LOAD-SAYS-ITS-CAUSE.

**In part:** residency/candidateArmSession.ts (most); streaming/tileViewportStreamManager.ts; App.tsx; engine/src/pool.rs, stream.rs; kernel/src/lib.rs, skp.rs; `src-tauri/src/` commands.rs, lib.rs; KNOWN-LIMITATIONS.md (items 56, 113, 126); ADR-012, ADR-019; governance/PLAN.yaml; the form A-FAILED-FIRST-LOOK-THE-THREE-UNTRUE-SENTENCES (first 150 lines); the supplied diff (all but the tail of its last section, kernel/src/publish/mod.rs).

**By search only:** conditions/conditions.ts; jobs/jobs.ts, JobsTab.tsx; canvas/tileGridConstants.ts; engine/src/dataset.rs, error.rs; `src-tauri/` tauri.conf.json, src/page.rs; docs/09; governance/AUTONOMY.md, PRECEDENTS.md; the covering piece's form; state/directives; state/consults.

## Departures from the brief:

- `streaming/client.ts` does not exist. I read `streaming/dataPlaneClient.ts` in its place; `skp/client.ts` exists and was not read.
- `App.tsx` is not in the supplied diff (part 3).
- Named files read only in part or by search: as listed above. For KNOWN-LIMITATIONS.md I searched for the items on failed loads and connections and read those found.
- One search over `state`, `governance` and the e2e folder stopped at its time limit, so "on record" in part 6 may be incomplete.
- My context was condensed during the work. Part of this report rests on my notes of earlier reads, not on a second read.
- I did not measure my time against the 60 minutes.

## Refused calls:

none

---

*Filed by the custodian as the architect gave it, unchanged. The diff that the architect was given left out the piece's one line in App.tsx. The custodian read it: it hands the session whether the file has a usable box column, and touches neither the connection nor its end.*
