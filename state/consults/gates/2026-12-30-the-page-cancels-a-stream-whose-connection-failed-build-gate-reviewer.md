VERDICT: PASS WITH NOTES — a failed connection at 63967e76f, reviewer: lines 673 of 800, product 48 of 70, files 12 of 12; built as ordered yes; race rows true 11 of 11; orders the table does not name none harmful; tests hold their claims 13 of 13; mutations red as named 14 of 14; the suite reads only its own launch's log yes; ADR-019's note true yes, equal by bytes yes; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: `cut/a-failed-connection-cancels-its-stream @ 63967e76ff4e660402d59c1b3f5f244fb45123b2`, base f1456999951c8e927e180de971c4716badadd404. Between the base Amendment 2 names and this one, only records differ (my `git diff --name-only`). Both lead reports match their hashes. Unless marked as a quote, everything below is paraphrase.

## 1. The bounds (my script, bounds.py)
- Total 673 of 800, product 48 of 70, 12 of 12 files. None of the three ceilings is crossed, so no class 8.
- No file under `engine/` or `protocol/`, no capability file, no lock file; the only manifest is the shell's `package.json`.
- `kernel/src/skp.rs`: 18 changed lines, none of them a code line.
- Three estimate rows of section 7 are exceeded: `adapterWs.ts` 42 against 32, `failedConnection.test.ts` 246 against 230, `failed-connection.mjs` 214 against 170. By section 7's own text only the three ceilings bind.

## 2. Product lines against 2.1, 2.2, 2.4, 2.6
**Ordered and there**
- `connectionFailed(detail)` returns if `finished`, then sets it, sends `skpCancel(opts.ticketHandle)` without awaiting it, and calls the sink. A rejected cancel is logged as `failed-connection-cancel-rejected` with the message alone. Both listeners call it.
- The cancel in the `catch` round `dataPlaneAttach` of `issueUntiledQuery` stands before `endRefusedLook`, is not awaited, and its rejection goes to `logRejectedUntiledCancel`. The error is thrown on.
- The close line stands in the `close` listener before the sink's call.
- `cached = null` stands in the rejection handler of `dataPlaneAttach`.

**Ordered and missing:** nothing. **There and not ordered:** nothing beyond what the order needs (the import, `opened`, `endedHere`).

- The two `onTerminal` texts are unchanged, each once at base and head.
- The five comment texts of 2.5 and 2.6 are found by script.
- All seven gaps of section 5 stand in the comment of `startStream`, and each is true. I read the first against `handle` and `read_start` in the data plane's `server.rs`: the three refusals before redemption each send an end frame. I read the baseline arm against `requestViewport` and `supersedeCurrent`.
- `call` in `skp/client.ts` is async, so the cancel cannot throw synchronously and skip the sink.

## 3. The race table, by symbol
1. Cancel before redemption: **true.** `cancel` puts `CancelledBeforeRedeem`; `redeem` then refuses.
2. Beside it: **true.** One mutex, `tickets`. If the cancel lands just after the redemption, `on_cancel` in `kernel/src/lib.rs` runs a notice registered late.
3. After it: **true.** The `Redeemed` arm cancels the producer. `cancel` sweeps first, so an entry past `TERMINAL_ENTRY_MAX_AGE` answers `Unknown`.
4. Producer ended: **true,** all three answers are possible.
5. Already cancelled by the page: **true.**
6. Cancel refused or channel gone: **true.** `logSessionEvent` uses the same channel.
7. `error`, then `close`: **true.** `finished` guards it.
8. An earlier look fails: **true.** The ticket is this call's own `opts.ticketHandle`; `wasCurrent` keeps the new look untouched.
9. Before the mint's reply: **true.**
10. The next request beside the cancel: **true.** The cancel is invoked first and arrival is not ordered. `requeuedTiles` allows one return to the queue.
11. The dataset closed at that moment: **true,** by `cancel_all_for_dataset`.

**Orders the table does not name**

| Order | Cancel | Close line |
|---|---|---|
| `error` with no `close` | one, right | none, as no close came |
| `close` after this client's own `ws.close()` | none; it is called only after an end frame or in `abandonStream`, both of which set `finished` | none, `endedHere` is set |
| User's Cancel, closing panel or budget cut, then the connection fails before the end frame | a second one, harmless, as C3 says | written, and it belongs: no end frame came |
| User's Cancel over a working connection | no second one: the producer's failure frame comes first | none |
| A newer look over a running one | the older look is not cancelled by the reissue; its own failure cancels it once | written once |
| End frame still being decoded when `close` comes | cannot interleave: decode and sink run inside one synchronous `message` handler | none |
| `onTerminal` throws on an end frame | none; `abandonStream` finds `finished` set | none |
| `stop()` while the first look's attach waits, then a rejection | one, where the base had none | not applicable |

None sends a harmful cancel, omits one, or writes a line where none belongs.

## 4. The close line
- It is written when `close` comes, no end frame came, and `startStream` did not give the stream up.
- It is never written after an end frame, a decode failure or a poisoned sink.
- It is written for a stream that a caller had cancelled by ticket and whose connection then broke before any end frame. The form allows that, and the line names no consequence.
- **Working connections and 1006: the code explains it.** The end frame sets `endedHere`, then the client closes. In `drive` (`adapter_ws.rs`) the reader leaves its loop at the Close message and the socket is dropped, which fits a close with no completed handshake. By then `endedHere` is set.
- **It cannot hold** an address, port, token, reason, ticket, file name or path: it is two yes/no words and `ev.code`, a number.

## 5. `dataPlaneAttach`
- Waiting callers share one promise, the next caller asks again, and an answer is kept.
- **No order clears a newer answer.** In the product only the rejection handler empties `cached`, so no newer promise can exist before it runs. The test-only `__resetForTests` could make one.

## 6. The tests
- **At HEAD:** 3 files, 20 tests, all passed.
- **With BASE's three product files:** 12 failed, 8 passed. T3 is green, as predicted.

| Test | Failing line at the base |
|---|---|
| T1 | `expected [] to deeply equal [ [ 'sh_t1' ] ]` |
| T2 | `opened: false: expected [] to deeply equal [ [ 'sh_t2' ] ]` |
| T4 | `expected [] to deeply equal [ [ …(2) ] ]` |
| T5 | `opened false, error first false: expected [] to deeply equal [ Array(1) ]` |
| P1, P3, P5, P6 | `expected [] to deeply equal [ [ 'sh_1' ] ]` |
| P2, P6 guard | `expected [] to deeply equal [ [ 'sh_2' ] ]` |
| P4 | `expected [] to deeply equal [ [ 'sh_3' ] ]` |
| D1 | `promise rejected "Error: no host" instead of resolving` |

- P1 to P5 go through `startCandidateArmSession`, `TableSource` and `ViewportStreamManager` with the real `startStream`. At the base each fails only at its cancel assertion, after its status, scan or Table assertions passed, so those states are the base's.
- No existing assertion changed. The one removed line is an import.

## 7. The mutations
All mine, each restored, status empty after. My driver (mut.sh) applied each by one replacement that stops unless the old text occurs exactly once.

| Mutation | Changed line | Red |
|---|---|---|
| T1 i | the three cancel lines in `connectionFailed` removed | T1; also T2, T4, P1 to P5 |
| T1 ii | the cancel moved below `opts.sink.onTerminal` | T1; also T2, P2 |
| T2 | `connectionFailed(...)` in `close` back to its old body | T2 |
| T3 i | `skpCancel(opts.ticketHandle).catch(() => {});` added in `abandonStream` | T3 |
| T3 ii | `if (!endedHere) {` to `{` | T3 |
| T4 | the catch body emptied | T4 |
| T5 i | `opened = true;` removed | T5 |
| T5 ii | ` reason=${ev.reason}` added | T5 |
| T5 iii | `if (!endedHere) {` to `if (!finished) {` | T5 |
| P1 to P5 | as T1 i | all five |
| P6 i | the cancel in the attach `catch` removed | P6 and the guard |
| P6 ii | that cancel below `endRefusedLook` | the guard |
| D1 i | `cached = null;` removed from the handler | D1 |
| D1 ii | `cached = null;` after `entry.resolveOk();` | D1 |

All 14 are as the form says. **My own:** in the attach `catch`, `void skpCancel(stream)` to `await skpCancel(stream)`. **All 20 tests stayed green.** See F1.

## 8. The new suite
**It reads only the session log of its own launch.**
- **The rule:** `ownLogs`, the same as in `unplaced-rows-timing.mjs`: a name `session-<seconds>.log` whose stamp is not before the second taken just before `attachOrLaunch`.
- It lists the folder by name, copies only when exactly one name qualifies, and reads the copy.
- With no match or with two it copies nothing, prints how many qualify, and claims nothing of the log.
- `newestSessionLogSinceLaunch` is not used. An app already listening ends the suite with exit 2.

**The socket:** only connections offering `spatial-dp.v0` are redirected or recorded; every other one gets its own URL and protocols. The suite sets nothing in the product: it replaces `window.WebSocket` in the page and calls the existing dev hook `openPath`.

**E2's void conditions are kept:** over 25 s is VOID, and a base that is not refused is VOID. The file's hash is checked first.

## 9. E1 and E2, from the saved outputs
- **The commits:** base ran at 1f82fc03f, which changes tests and the suite only; head at 63967e76f. Both had no uncommitted tracked file.
- **E1 base:** the failed-load sentence, no `cancel` row, no close line.
- **E1 head:** the same sentence, one `cancel` at ok, one line `opened=no code=1006 clean=no`.
- **E2 base:** the fifth request refused with `engine.connections_exhausted`.
- **E2 head:** not refused; four close lines for four failures.
- They show what the form predicts, and no more. The head's extra Console rows are the two that section 5 owns.
- **The fifth `cancel`** comes from `cancelUnplacedStream`, called in the `onBatch` of `issueUnplacedRows` when the render budget is full. The run's own log has the matching `candidate-unplaced-rows-cut` line, "cut at the render budget; the stream is cancelled". It is not this piece's call.

## 10. The four suites
- By the tester's report all four passed; one console step was skipped by design. Nothing in them bears on this piece.
- **What shows that a working connection gets neither a cancel nor a line:**
  - T3 shows it for an end frame, a decode failure and a poisoned sink, and both its mutations turn it red.
  - E2 at head shows it in the real app: six working connections, five `cancel` rows (four failures and the budget cut), four close lines (four failures).
  - One of those six was cancelled by the page and still got no second cancel and no line.
- **That is enough,** with the code.
- I rest on CI for the kernel's tests and the whole shell suite. `ci-head.txt` shows every row ended in success. Its rows carry no commit id, so that they are HEAD's is your brief's statement.

## 11. The notes
**ADR-019, clause by clause**
- "hold only at a call: no timer sweeps a ticket": **true.** `sweep_locked` runs only inside the registry's five methods; `sweep_expired` has one product caller, `viewport_query_resolve`.
- Older than `TICKET_TTL`, removed and its stream cancelled at the next call that enters the registry: **true.** Dropping the entry drops the source, and `BatchStream`'s drop cancels.
- Until then it keeps the connection while its producer has not ended: **true.**
- A page whose connection fails cancels the ticket itself: **true,** `connectionFailed`.
- A ticket whose reply or cancel never arrived waits for such a call, the end or close of the session, or the end of the process: **true,** `end_generation`, `close_dataset`.

Its words equal ADV-2026-12-28-04 item 3 by bytes, with the date filled in (678 bytes). Nothing above it changed.

**ADR-034:** equal to ADV-2026-12-30-02 item 1 by bytes (1253). Nothing above it changed. Its clauses are the architect's.

## 12. The sights
1 clear. 2 clear in the code (F1 is about the tests). 3 clear. 4 clear: every attach follows a mint made for a user step or a map request. 5 clear. 6 clear. 7 clear. 8 clear. 9 clear. Amendment 3's sight clear.

## 13. What else became untrue
Searched in the shell's sources, `kernel/`, `protocol/`, `docs/`, the limitations list, the walkthrough, the suites' README and the plan, for: the attach command and "once per process"; `TICKET_TTL`, "unredeemed", `expires_in_ms`; "no cancel", "not cancelled", "abandon"; `startStream`; `TransportFailed`; lease, ticket and WebSocket in the limitations.
- The Console's sentence on the attach command in `surfaceRegistry.ts` is now less true. It has its own node, by ADV-2026-12-28-03 item 7.
- Limitation items 56 and 113 stay true.
- A comment in `viewport_query_resolve` was untrue before this piece (F3).
- Nothing else found.

## 14. What a user can still meet
- The failed connection itself. First look: the same sentence, and a report with the code `stream-failed`. A tile or the unplaced rows: part of the view failed. The Table: a refusal. Nothing tries again by itself.
- For a moment after a failure, a request can still be refused for want of a connection, until the producer has ended.
- A connection that neither opens nor fails: loading goes on and its place stays taken until a call after 30 s, a close or the exit.
- If the cancel does not get through, the same wait.
- If the file changed on disk, one failed connection can end the session at once, with today's message.
- After a rejected attach, the next open, Apply or map request asks again; before, only a new page did.

## 15. The human's three rules
- **Which records an operation uses:** no sentence or count about them changes.
- **Scrolling never changes a control that is not open:** no control's handler is touched.
- **Opening a tool never moves the map:** no layout line and no call that moves the view changes.

## 16. Posture
Posture (a): changes nothing. Docs/09's grants, threats, loopback socket, token and origin text all describe the code as before, and the new log line carries no secret.
Posture (b): changes nothing. Same port, token and exact origin check; a ticket is still single-use, and a cancelled one is refused at redemption as before. ADR-019 gains a note, not a rule.
Posture (c): changes nothing. No new command and no change in `capabilities/`. `cancel`, the attach command and the log command are called on more occasions.

## Findings
**Correctness:** none. **Architecture:** none.

**F1. Evidence, does not block.** No test holds "not awaited" for the cancel of a rejected first-look attach (2.2, sight 2). With `await` in its place all 20 tests pass, and a cancel that never answered would then keep the failure from the caller. The code at HEAD is right. *Described change:* in P6, make `cancelMock` return a promise that never settles, and keep the assertion that the call rejects with the same error.

**F2. Documentation, does not block, to be fixed before the merge.** With no log read, E1 still exits 0, though its column includes the close line; only the last printed line says the log was not read. Both recorded E1 runs did read their log, so no evidence is affected.
- In `frontends/shell/e2e/README.md`, old: "Exit 0 as the column `--at` names has it, 1 not, 2 VOID"; new: "Exit 0 as the column `--at` names has it (the close line only where the log was read; the last line says when it was not), 1 not, 2 VOID".
- In the head comment of `failed-connection.mjs`, old: "Exit 0 as the column has it, 1 not as it has it"; new: "Exit 0 as the column has it (the close line only where the log was read; the last line says when it was not), 1 not as it has it".
- Checked against `logOk` and the last `console.log` of `main`. Neither is the human's wording.

**F3. Documentation, older than this piece, does not block.** In `viewport_query_resolve` (`kernel/src/skp.rs`) a comment calls the mint's sweep "the only other place a `Pending` ticket's expiry is noticed". `redeem`, `cancel` and `cancel_all_for_dataset` sweep too, and the new doc of `TICKET_TTL` now says so beside it. Old: "`tickets.mint`'s own sweep — the only other place a `Pending` ticket's expiry is noticed."; new: "`tickets.mint`'s own sweep." The form does not order it; a light batch fits.

## To the advisor
Nothing must go: no clause of ADR-019's note is untrue. For their choice only: whether F3 rides here or in a light batch.

## Files read
- **Records:** the form; the six rulings; docs/09; ADR-019; ADR-020, all but the end of its Amendment 1; limitation items 56 and 113; the plan's nodes on this matter.
- **Page:** `adapterWs.ts`, `dataPlaneClient.ts`, `skp/client.ts`, `candidateArmSession.ts`, `tileViewportStreamManager.ts`, `viewportStreamManager.ts`, `tableSource.ts`, `transport.ts`, `diagnostics/log.ts`, each in the parts that bear on this.
- **Kernel, host, data plane, engine:** `skp.rs`, `lib.rs`, `page.rs`, `state.rs`, `commands.rs`, `server.rs`, `adapter_ws.rs`, `stream.rs`, `pool.rs`, the same way.
- **Tests and evidence:** the three test files' diff; the suite whole; the two lead reports; the worker's logs; the session log of E2 at head, as copied by the suite.

My scripts and logs are in D:/wt-data/cp-build-1230/gate/r.

**Final status:** D:/wt/pa-build-1222 at 63967e76ff4e660402d59c1b3f5f244fb45123b2, porcelain empty, 17:47:52 UTC. The floor check ended 0 first and last. Nothing of mine runs.

REPORT PATH: state/consults/gates/2026-12-30-the-page-cancels-a-stream-whose-connection-failed-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
