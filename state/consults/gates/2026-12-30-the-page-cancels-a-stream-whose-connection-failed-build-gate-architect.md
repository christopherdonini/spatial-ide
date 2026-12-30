VERDICT: PASS WITH NOTES — a failed connection at 63967e76f, architect: beyond the form nothing; the seam kept; race rows true 11 of 11; gaps complete yes; ADR-019's note true yes; ADR-034's note true yes, "the request failed" still holds; what a user sees after a failure changed; sights clear; untrue clauses 0; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
cut/a-failed-connection-cancels-its-stream @ 63967e76ff4e660402d59c1b3f5f244fb45123b2

I read code and reports. I ran nothing. "Changed" in the first line is narrow (answer 7): no word on the map changes, but two rare consequences do. By the form's Amendment 3 that sends one clause to the advisor before the merge.

**1. What the diff changes beyond the form.** Nothing.
- `streaming/adapterWs.ts`: `connectionFailed` sets `finished`, sends the cancel without awaiting it, then calls `onTerminal` with the two old texts (2.1). `opened`, `endedHere` and the line in the `close` listener are 2.4. The comment of `startStream` is 2.5 and the gaps of section 5.
- `residency/candidateArmSession.ts`: one line in the attach `catch` of `issueUntiledQuery`, before `endRefusedLook`, not awaited (2.2).
- `streaming/dataPlaneClient.ts`: `cached = null` in the rejection handler, and the comment (2.6).
- `kernel/src/skp.rs`: comments alone.
- "Not in this piece", item by item: no retry; no timer; no caller's `onTerminal` changed; the Console's sentence on `binding_data_plane_attach` untouched; no timer in the kernel; item 56 untouched; the doc on when a producer starts untouched.
- Size: 48 product lines of 70, 673 of 800, 12 files of 12, by the worker's count. Three per-file estimates of section 7 are passed. The stop there is the totals alone, so this is not class 8.

**2. The seam.** Kept.
- *Smallest place:* yes. All five callers go through `startStream`, and a later caller cannot forget the cancel. The other way is five edits in five `onTerminal`s.
- *docs/02:* both clients lie inside `frontends/shell`, which is a client of both planes. No module boundary is crossed, no bulk data moves, and `protocol/` is unchanged.
- *ADR-012 H6:* `cancel` in `skp/client.ts` takes a ticket handle and nothing else. No address, port, token or close code enters SKP. The dependency runs from the transport adapter to the semantic API, which is the allowed direction.
- *Real shape:* `cancel(handle)` in `skp/client.ts`, the Tauri command, `Pages::cancel`, `SkpHost::cancel`, `StreamRegistry::cancel`. I read each interface except the body of `Pages::cancel`. E1 and E2 prove the seam end to end with a real failed connection, by the worker's report.
- *A second transport* must cancel by ticket before it tells its sink, once, and only where no end frame came.
- *As a lasting shape:* accepted while there is one adapter. When a second adapter lands (ADR-012's selection, or docs/10's remote client), the cancel moves into one transport-neutral wrapper above the adapters. The `TransportFailed` end that an adapter makes itself would drive it. That belongs to the piece that brings the second adapter; nothing is owed now.

**3. The race table, 11 rows.** All true.

| Row | By symbol |
|---|---|
| Before redemption | `StreamRegistry::cancel` turns `Pending` into `CancelledBeforeRedeem`; `redeem` refuses that state |
| Beside it | `cancel` and `redeem` take the one mutex `tickets` |
| After it | the `Redeemed` arm calls the producer's cancel once; after `TERMINAL_ENTRY_MAX_AGE` `sweep_locked` removes the entry and the answer is `Unknown`; the data channel's `drive` still cancels when the peer is gone |
| The producer has ended | the three answers follow from the three states |
| The page had cancelled already | same arms; two sent cancels may arrive in either order |
| Cancel refused, or channel gone | the `catch` in `connectionFailed` writes one line, and that line uses the same channel; the end of the session releases the ticket too, which the row does not say |
| `error`, then `close` | `finished` in `connectionFailed` |
| An earlier look fails | the cancel uses that call's own `opts.ticketHandle`; `wasCurrent` keeps the status from it |
| Before the mint's reply | every caller passes the handle from that reply |
| The next request beside the cancel | in `mintAndStart` the drain runs inside `onTerminal`, after the cancel was sent; `viewport_query` runs on a blocking thread, so no arrival order is promised; `requeuedTiles` allows one return to the queue, under its other conditions |
| The dataset closes | `cancel_all_for_dataset` and `cancel` take the same lock; either order is safe |

Orders the table does not name, all read as safe:
- A browser delivers received frames before `close`, so a stream whose end frame arrived is not cancelled.
- A reload in that moment: `page.rs` closes the page's datasets, and a late cancel finds the ticket retired.
- An attach rejected after the look was replaced: the cancel uses that look's own ticket.
- A poisoned sink on a socket that is already closing sends no frame; `drive` sees the peer leave.

I found no order in which a stream that should live is cancelled. Those that live and should not are the named gaps.

**4. The gaps in `startStream`'s comment.** Complete and each true.
- Ended by a frame before redemption: the ceiling, the START wait and the unreadable START are three `terminal_and_drain` paths in `handle` (`protocol/data-plane/src/server.rs`), all before `factory.create`.
- Neither opens nor fails; `new WebSocket` throwing: no listener ever runs.
- Reply lost; attach that never answers: no handle, or no call of `startStream`.
- A page that dies with no reload: only a page load's `Started` runs the closing in `page.rs`.
- The baseline arm: `requestViewport` awaits the attach with no `catch`, and `supersedeCurrent` cancels at the next request. That request can attach again since 2.6.
- A cancel that itself fails is not in the list. It is not a stream "not cancelled here": it is tried, and the `catch` logs it. No change is asked.
- There is no gap that I would not accept. The first is left on purpose by the ruling.

**5. The kernel comments.**
- `TICKET_TTL`. Removed and its stream cancelled at the next call that enters the registry: true (`sweep_locked` in `mint`, `redeem`, `cancel`, `cancel_all_for_dataset`, `sweep_expired`; `BatchStream`'s `Drop` cancels). No timer: true. Until its producer has ended: true (the producer thread gives the lease up). Session closed; process ends: true. Session ended: true, with the corner of answer 6.
- `TERMINAL_ENTRY_MAX_AGE`. Cleaned up by the data plane after redemption: true (`drive`). A ticket never redeemed is not covered, stays `Pending`, and `TICKET_TTL` says when it goes: true.
- `sweep_expired`. The lockout until some other call swept: true. Removes expired tickets before the lease: true (`viewport_query_resolve` runs before `viewport_query_mint`). Each lease comes back when its producer has ended: true, so the same request can still be refused. Bounds nothing without a further call: true.

**6. The ADR-019 note.**
- The quoted words are Decision 5's: true.
- They hold only at a call, no timer: true.
- Older than TICKET_TTL, removed and its stream cancelled at the next call: true.
- Keeps the connection for as long as its producer has not ended: true.
- A page whose connection fails now cancels the ticket itself: true since this piece.
- A ticket whose reply or cancel never arrived waits for a call, the end or close of the session, or the end of the process: true in ordinary use, with one corner.

*The corner.* `GenerationRegistry::prune_locked` forgets which session a ticket belongs to after `TICKET_TTL` plus `TERMINAL_ENTRY_MAX_AGE` (330 s). Suppose a reply or cancel was lost, no call entered the ticket registry for that long, and a call that prunes came between (`record_step`, for example). If the session ends after that, `end_generation` does not name that ticket, and it waits for the next call, the close or the exit. The user sees nothing of it, since an ended session issues no query. I do not count the clause as untrue. Should the advisor want it exact, the whole sentence is:

"A ticket whose reply or whose cancel never arrived still waits for such a call, for the close of its dataset's session, for its end if that comes while the kernel still counts the ticket to the session, or for the end of the process."

*Denied without being named?* Nothing. The note narrows words of Decision 1's implementation note (a connection held "for as long as it sits unredeemed"), and it names Decision 1 there. Decision 3's refusal of an expired ticket stands, because `redeem` sweeps first.

**7. The ADR-034 note.**

*Its opening.* Decision 4, the note of 2026-12-22, item 127 and the status line are described as they are. The human's approval is filed under `state/directives` with today's date and says "approved ADV-2026-12-28-13".

*"The request failed": still holds.* In `issueUnplacedRows` a failed connection reaches `onTerminal` as `TransportFailed`, which carries no `unread`, so `unplaced` becomes `failed`. `unplacedFacts` gives facts only for `answered`, and `unplacedText` then adds nothing. A rejected attach and a refused mint also end in `failed`, in the `catch`. A terminal that ends the session, or a superseded attempt, shows no count either.

*What a user sees after such a failure, in so many words:*
- Words: unchanged.
- Order: unchanged. The failure sentence comes at the same step, and the cancel is not awaited.
- Duration: the sentence stays until the next plan, as at the base. Two things after it can differ. First, the lease comes back sooner, so the next attempt is refused less often and the sentence can give way to a count sooner. Second, if the file changed on disk after the mint and the producer had already ended and seen it, dropping the stream ends the session at once, and the map and Table are cleared with today's message.
- The Console gains one row for the cancel and one for the log line.

In every one of these no count is shown for the failed request. So the clause stands, and I advise leaving it as it is.

*The other five cases:*
- Render budget cut: `outcome.overBudget` in `onBatch` gives `cut-by-budget`, with no facts. True.
- Cancel: `cancelUnplacedRows` gives `due`; the relinquished status has no facts. True.
- Pan or zoom that loads an area: `cancelUnplacedRows` before a tile is issued; `askUnplacedRowsIfDue` at rest. True.
- A shown count, later work cancelled: `candidate-relinquished` carries none and is sticky in `nextResidencyStatus`. True. Over the render budget the count can return with the new plan, before rest; "until" is then an outer bound. The base does the same.
- Beyond the first 100,000: `UNPLACED_ROWS_ROW_LIMIT` is 100,000 in `engine/src/stream.rs`. True.

"Item 127 names each case" and "Every other statement is as the note of 2026-12-22 leaves it": true.

**8. ADR-006.** The cancel stops the page's own read. It changes no workspace and has no effect outside the app. It belongs to the first class (pure transformations): a derived read, dropped. Nothing in the diff is called undoable.

**9. The log line.** `opened`, `code` and `clean`, and nothing else. The rejection line holds only the error's message; the refusals that `cancel` can give (`check_version`) name no handle. docs/09 asks that secrets are redacted from logs, and `append_redacted` does that for the page's lines. ADR-010 rule 7 asks for a log that outlives the session. Both are kept.

**10. What the user sees.**
- *The Console:* true, two rows for each failure, and the closed Console's count rises.
- *The changed file:* true by the code. `EngineSource`'s `Drop` calls `end_session_if_source_changed`, which finds the change only if the producer had already recorded it. The result is large for one failed connection, but it is right: the file on disk is no longer the one that was opened. It is also rare, because the change must fall between the mint's check and the failure. The base does not always wait for a later sweep, as the form's sentence reads: where the source watch works, its sink calls `end_generation` by itself, and otherwise the next query's check finds the change. A watch that saw the change ends the session at both commits.
- *After a rejected attach:* true. A pan that plans tiles also asks again.
- *A fourth, and the purpose of the piece:* after several failures a later request is no longer refused for want of a connection (E2: refused at the base, not at the head).

**11. What else became untrue.** Nothing that this piece made untrue.
- *Item 56:* its sentences stay true. So do 113 and 127.
- *The Console's row for the attach command* (`surfaceRegistry.ts`) was untrue before and has its own node.
- *A lead, not from this piece:* the comment in `viewport_query_resolve` calls the sweep in `mint` "the only other place a `Pending` ticket's expiry is noticed". `redeem`, `cancel` and `cancel_all_for_dataset` sweep too. Whole words for a later light batch: "`tickets.mint`'s own sweep. `redeem`, `cancel` and `cancel_all_for_dataset` sweep too, but none of them runs here before the lease."
- *Plan node `a-first-connection-that-fails-leaves-its-producer-active`:* its half on the producer needs an entry at the merge.
- *The search:* "once per process", "fetched once", "unredeemed", "never redeemed", "not redeemed", "swept", and "ticket" near "expire", over docs, kernel, protocol, the shell's sources and KNOWN-LIMITATIONS; `TICKET_TTL`, `sweep_expired` and `TERMINAL_ENTRY_MAX_AGE` over the whole tree; "TransportFailed", "without a terminal frame" and "connection error" over markdown and YAML; "TransportFailed", "transport failure" and "does not cancel" over the shell's sources.

**12. The nodes beside it.**
- *A ticket nobody redeems or cancels:* stays open, with the failed connection taken out. The gaps of answer 4 are what is left.
- *The first connection that fails:* the cause stays open. The next occurrence will leave its close code and whether it had opened. The producer left active is repaired for this cause.
- *The way to try again after a failed first look:* unchanged. A rejected attach alone no longer fails every later stream of that page.
- *The count of requests in flight:* unchanged; it is a counter of the measuring code.

**13. The sights.** 1 clear: a frame sets `finished`. 2 clear. 3 clear. 4 clear: only a caller's own request asks again. 5 clear. 6 clear. 7 clear: P1 to P6 go through the real callers. 8 clear: the diff changes no existing assertion. 9 clear: the suite replaces `WebSocket` in the page. Amendment 3's: clear. By my eye the note has the ruling's words and nothing above it changed; the byte comparison is the worker's.

**14. The human's three rules of 2026-12-17.**
- *Which records an operation uses is said:* no sentence or count of any operation is touched, and a failed request still claims no rows.
- *Scrolling never changes a control that is not open:* the piece touches no control and no scroll or key handler.
- *Opening a tool never moves the map:* no layout and no call that sets the view is touched.

**15. Posture.**
(a) docs/09: changes nothing.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
(c) What the page may call, its commands and `capabilities/`: changes nothing. Three existing commands get one more occasion each.

**FINDINGS**
- **F1, Evidence, does not block.** `ci-head.txt` lists every check as ended in success but names no commit, and I have no means to look the run up. I rest nothing on it alone. The kernel's build and tests rest on CI only (the worker did not run them, and the kernel diff is comments). Before the pull request leaves draft, the custodian confirms that the run exists at 63967e76ff4e660402d59c1b3f5f244fb45123b2 and how it ended.
- **F2, Evidence, does not block.** E2 at the head shows five `cancel` rows for four failures, and the suite does not say whose the fifth is. By the code it is not `connectionFailed`'s: every connection it cancels also writes a close line, and there were four. Most likely it is a cancel at the render budget. The claim of one cancel for each failed connection rests on T1, T2, P1 to P5 and E1.
- **F3, Documentation, does not block.** The corner of answer 6, for the advisor.
- **F4, Documentation, does not block, older than this piece.** The comment in `viewport_query_resolve`, with its words in answer 11.
- **Architecture:** no finding.
- **Correctness:** no finding.

**FOR THE ADVISOR, in one place**
1. ADR-034's note, "the request failed": it holds at the head. What follows such a failure can differ in the two ways of answer 7, so Amendment 3 asks for a word before the merge. I advise no change.
2. ADR-019's note, last sentence: true in ordinary use, with the corner of answer 6. The exact sentence is there if it is wanted.

**FILES READ**
- *At the head, whole:* `adapterWs.ts`, `dataPlaneClient.ts`, `transport.ts`, `skp/client.ts`, `diagnostics/log.ts`, `unplacedRows.ts`, `residencyStatus.ts`, `loadFailure.ts`; ADR-006, ADR-019; docs/01, 02, 09.
- *At the head, in part:* `candidateArmSession.ts`, `tileViewportStreamManager.ts`, `viewportStreamManager.ts`, `tableSource.ts`; `src-tauri/src` `commands.rs`, `state.rs`, `page.rs`; `kernel/src/skp.rs`, `kernel/src/lib.rs`; `engine/src/stream.rs`; `protocol/data-plane/src/server.rs`; ADR-034; KNOWN-LIMITATIONS. By search alone: `engine/src/pool.rs`, `adapter_ws.rs`, ADR-012, ADR-020, ADR-035, SKP-V0, `surfaceRegistry.ts`.
- *On main:* the form; ADV-2026-12-27-65, ADV-2026-12-28-03, ADV-2026-12-28-04, ADV-2026-12-30-02, ADV-2026-12-30-10; the human's approval; the plan nodes.
- *In the gate folder:* the diff, the worker's report, the suites' report, `ci-head.txt`.
- *Not read:* docs/10, the files under `capabilities/` (the diff touches none), the body of `Pages::cancel`, the raw logs of the runs.

REPORT PATH: state/consults/gates/2026-12-30-the-page-cancels-a-stream-whose-connection-failed-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
