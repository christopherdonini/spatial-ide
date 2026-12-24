VERDICT: PASS WITH NOTES — a failed load says its cause, repair B, form gate, reviewer: blocking 2; corrections 13; facts right 6 of 6 (section 0.1 has six bullets, not seven); orders walked 20, a report for the wrong look or open 0, a failure told nowhere 0; rows of 2.5 right 11 of 15, codes it lacks 0 (one uncoded message is missing); tests that hold 13 of 15, another existing test turned red 0; app readings decidable 5 of 5; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-draft-1.md (sha256 ebafb11aa4293eb7fae8ac923c6e842ca82b147824fc617a4611fefdc2388aa8, 30327 bytes) against repair A's head 35a09b3110089b863a1b62aa9050584bac3eec9f, branch cut/a-failed-first-look. No commit of the form exists yet.

**Every test and mutation outcome below is a PREDICTION from reading. I ran no test, no build and no app.**

REPORT PATH: state/consults/gates/2026-12-24-a-failed-load-says-its-cause-form-gate-reviewer.md

## What blocks

Both are Evidence findings. Both close with a pair and need no redesign.

1. **LB6 names mutations that cannot turn it red (R1).**
   - **Dropping `!wasSelfCancelled` changes nothing.** `cancelUntiledStream` sets `untiledStreamHandle` to null before the cancel, so `wasCurrent` is already false. A self-cancelled tile never reaches the session's callback.
   - **The "ended" half of the guard cannot be reached.** The manager's `endSession` calls `clearAll`, then the owner's `endCandidateSession` cancels the look, all in one turn.
   - **The "stopped" half can be proved in one window only:** between the call of `stop` and the end of its `await manager.stop()`. In the product that window is no longer than a promise turn.
2. **AB4 with the real session is green under its own mutation (R2).** The effect's cleanup stops the first session after the second admission, so nothing reaches the App whichever generation it uses. The scene must call the first open's `onLoadFailed` directly. `App.recover.test.tsx` already wraps the real session module with `importOriginal`.

Both rows are worth their place once corrected.

## 1. Section 0.1

| Bullet | Result |
|---|---|
| The engine decodes row by row; `engine.wkb` ends the stream | right |
| `<code>: <message>` from `terminal_detail_of`; split by `formatTerminalRefusal` | right |
| Both log lines; what is kept after them | right. For a tile, the key also goes into `tilesEndedShort` |
| `stream-terminal` is raised only by the baseline arm | right |
| The Table shows the code and the message | right by its route to `RefusalBlock`; I did not open the block's body |
| A pan asks again with the same tile request | right |

## 2. Orders

"Line" is the status line, which is the same as after repair A in every row.

| Order | Strip | Reports | Line |
|---|---|---|---|
| Look fails before a plan | LF-1 or LF-2 | 1 | no grid: the sentence for a file or a project; grid and no rows: the sentence for this view; rows: part failed |
| Look fails after a plan | same | 1 | what the tiles decide |
| Look fails, tiles whole | same | 1 | can read complete (disclosed in 2.6) |
| Tile, then look, same code | first message | 1 | part failed |
| Look, then tile, same code | first message | 1 | part failed |
| The same two, different codes | first, and "1 more in Problems" | 2 | part failed |
| Two tiles in one tick, same code | first message | 1 | part failed |
| Cancel first, no grid, then the look fails | shown | 1 | filling stopped |
| Cancel first, with a grid | nothing; the look was cancelled | 0 | filling stopped |
| Cancel after the failure | report stands | 1 | filling stopped |
| Apply while a failing look runs | the old look's end is logged as superseded | 0 from it | the new look's |
| An old look's end after the new look's start | nothing | 0 | the new look's |
| A tile of the old look after the reset | nothing; `clearAll` cancelled it | 0 | the new look's |
| Pan between the new look's start and its mint | told as of the new look, whose filter it carries | 1 | the tiles decide |
| Apply the kernel refuses | old report cleared, told again if the recovery's look fails | 1 | the recovery's look decides |
| Session ends before a failure | session block only | 0 | hidden |
| Session ends after a failure | session block; the report stays in Problems | 1 | hidden |
| `stop` | nothing | 0 | the open is gone |
| Second open | the store ends the old conditions and drops a late raise | 0 | the new open's |
| Look refused before its stream | open or Colour-by refill: `viewport-refusal`; Apply or Clear: the Filter section | 0 of this route | unchanged |

**The refused Apply is the order the form does not walk.** `query-issued` goes out before the mint, so the old report falls although the request is then refused. A new look does begin afterwards, under the filter that stays, and it empties the set again. The failure is therefore told again. If that recovery is refused too, the map is empty and `filter-recovery-failed` is in the log, as today. R5 and R11 put this in the form.

## 3. `ownerClear` at `query-issued`

- The session sends the event at one place, `reissueUnrestricted`. It goes out synchronously, after the resets and before the request.
- So it cannot clear a report of the new look.
- The only listener is the App's `onResidencyStatusChange`. The baseline arm sets its own status directly.
- One sentence is not true everywhere. The Table's route and the catch in `reportViewportOutcome` call the App's `endSession` without telling the session. An Apply after that does send the event. This is harmless, since the session-ended block stands. R5 corrects it.

## 4. The condition store

It behaves as 2.4 and 2.6 say.
- **Same code on another route:** a separate condition.
- **Second code at once:** a second row, and the strip counts it.
- **Dismiss:** removes the condition, and nothing brings it back before a new look.
- **No `Raised` line arises,** because the set stops the second raise.
- **Note only:** a raise that the store drops still counts as told in the set.

## 5. Section 2.5

**Form of the text.** Every coded failure reaches the shell as `<code>: <message>`. The split is at the first colon and space, and only when the head is an engine code. A message with colons of its own stays whole. A text without that head shows `stream-failed`.

**The four rows to correct:**
- **`engine.query` (R6):** it also covers a missing column, and an id or geometry column of a type the reader does not take.
- **No code (R7):** the limit is `MAX_CONCURRENT_STREAMS`, which is 4 and not 16. The row also lacks the uncoded end of `discard_queued` in `adapter_ws.rs`.
- **`TransportFailed` (R8):** the data plane also sends it as an end frame.
- **Refused before a stream (R9):** the place depends on what asked for the look.

**The uncoded end** can reach the strip only if the kernel stops a stream at a session's end before the shell knows of that end. That is timing inside one round trip, so it does not block.

## 6. `reportableLoadFailure`

- The list of kinds, the session-ended test and the `engine.cancelled` exclusion are right.
- `shownRefusal` replaces hidden characters. It cuts at 1,024 UTF-16 units and then adds its cut mark. The bound is the same on the strip and in Problems.
- The strip has a fixed maximum height and scrolls.
- The text can hold a path, a part of the query or a value from the file for `engine.query`. The form's posture (a) says so.

## 7. LF-1 and LF-2

| Clause | Result |
|---|---|
| "A load of the map’s data stopped" | true in every order above |
| "because a row it read cannot be loaded" | true for both codes. `engine.wkb` comes only from `binary_value` and `wkb.rs`. `flush` gives the other code only for a single feature over the limit |
| "Trying again does not change that" | true: "that" is the row, and the bytes, the type and the limit are fixed for the open. It stays true where a later look misses the row |
| "A filter that leaves this row out can let the rest load" | true for a null, a cut and an empty geometry, since the filter is in the query and the decode comes after it. For a feature too large it is reading alone, as the form says |
| LF-2, both sentences | true for every other row of 2.5 |

These words are not the human's. They are proposals for the advisor's fence.

The list of placeholder messages is complete for `wkb.rs` and `stream.rs`. It lacks the one in `adapter_ws.rs`, and ADV-2026-12-24-18 item 2 asks for the list. R10 adds it.

## 8. Tests

| Test | Holds |
|---|---|
| LF-U1, LF-U2, LF-U3 | yes |
| LB1 to LB5 | yes |
| LB6 | **no** as written; R1 |
| V1 | yes |
| C-U1, C-U6 | yes, red as changed |
| AB1, AB2, AB3 | yes. AB2 needs a harness that starts tile streams; the tile queries of `App.streamFailure.test.tsx` only reject |
| AB4 | **no** as written; R2 |

- **Other existing tests turned red:** none found. I searched for the five names of the brief.
- **App readings:** E-B1 to E-B5 decide on the two fixtures. The engine's text for `engine.wkb` does begin `wkb: `. E-B2 is predicted to fail with the `ownerClear` taken out.
- **Other app suites:** I found none that opens a file with a broken row. `conditions.mjs` asserts that no strip refusal holds a code, and it runs on a healthy file. In `source-changed.mjs` the ends are session-ended codes, which give no report.

## 9. Section 7

- The form names five unit-test files, not six. With six product files and three under `e2e/` that makes 14, which is already its stated maximum (R12, R13).
- The unit-test figure is too low. The harness of `App.streamFailure.test.tsx` alone takes about 230 lines. My figures in R12 are estimates, not counts.
- The product sums agree. No file of the change is missing.

## 10. Section 3

The account is right. `isTileWhole` needs the tile complete on the canvas and not in `tilesEndedShort`, and planning skips only tiles that are tracked or whole. The costs named are the real ones.

## 11. The six questions

1. **Yes.** Every clause holds against the code, and LF-1 speaks of the row and not of the next load.
2. **Yes.** The report is a past fact, and a second rule would hide it.
3. **Yes, whole.** The shell must not edit engine text. But `row <n>` beside advice to leave "this row" out invites a filter on the wrong number, so the limit belongs in item 113 when this lands.
4. **Yes, LF-2.** The fault is the column and not a row.
5. **Yes.** Nothing else on the map screen tells it.
6. **No, not here.** It is no load that started, and it is asked for again once.

## 12. Posture

(a) docs/09: changes nothing. (b) The data plane's admission of a consumer, ADR-019 and ADR-020: changes nothing. (c) What the page may call, `capabilities/`: changes nothing.

Section 10's quotes from item 113 and from row T6 stand in their files. Item 31 does say that the row number counts from the start of the chunk.

## The pairs

R3 and R4 go with R1: they take out the two conditions that R1 shows no test can reach. The pairs not marked blocking are Documentation, to be applied before the commit.

**R1** — section 5, row LB6. BLOCKING (Evidence)
OLD
```
| LB6 | same | none for: an earlier look's late failure, a self-cancelled look or tile, a failure after the session's end, a failure after `stop` | a pin | drop `wasCurrent`; drop `!wasSelfCancelled`; drop the ended-or-stopped return |
```
NEW
```
| LB6 | same | none for: an earlier look's late failure; a look cancelled by the app while its map has a grid; a failure of the look delivered after `stop` is called and before its wait on the manager ends | a pin | drop `wasCurrent` (the first two scenes turn red); drop the stopped return (the third) |
```
**R2** — section 5, row AB4. BLOCKING (Evidence)
OLD
```
| AB4 | same | a failure of the open before, arriving after a new open, shows nothing | a pin | take the generation from the ref of the open now shown |
```
NEW
```
| AB4 | same | the first open's own `onLoadFailed`, kept by a wrapper round the real `startCandidateArmSession`, is called after a second open was admitted: nothing shows. The call is made directly, because the first session has stopped by then and tells nothing itself | a pin | take the generation from the ref of the open now shown |
```
**R3** — section 2.2 item 2, the function's guard. NOT BLOCKING
OLD
```
2. **`residency/candidateArmSession.ts`.** `CandidateArmSessionDeps` gains `onLoadFailed?: (refusal: FormattedRefusal) => void`. The session gains one set, `toldLoadFailures`, of codes, and one function that returns at once when the session has ended or stopped, asks `reportableLoadFailure`, and calls the App once per code. It is called:
```
NEW
```
2. **`residency/candidateArmSession.ts`.** `CandidateArmSessionDeps` gains `onLoadFailed?: (refusal: FormattedRefusal) => void`. The session gains one set, `toldLoadFailures`, of codes, and one function that returns at once when the session has stopped, asks `reportableLoadFailure`, and calls the App once per code. It has no test for the session's end: by reading, `endCandidateSession` cancels the look and the manager's own `endSession` cancels every tile, in one turn, so no failure of theirs comes to it afterwards, and a branch no test can reach is not written. It is called:
```
**R4** — section 2.2 item 2, the look's call. NOT BLOCKING
OLD
```
   - in the look's sink, after the session-ended return and the log line, when `wasCurrent && !wasSelfCancelled`. It does not read `hasPlanned`, the budget or a standing Cancel, so it speaks in all of the orders that repair A leaves to the log;
```
NEW
```
   - in the look's sink, after the session-ended return and the log line, when `wasCurrent`. A look the app cancelled itself is never current, because `cancelUntiledStream` clears the handle first. It does not read `hasPlanned`, the budget or a standing Cancel, so it speaks in all of the orders that repair A leaves to the log;
```
**R5** — section 2.2 item 3, when the event is sent. NOT BLOCKING
OLD
```
   - `onResidencyStatusChange`, after its guard, sends `ownerClear` for `stream-terminal` when the event is `query-issued`. The session sends that event only when a new look begins, before its request. An Apply after the session's end sends none, so nothing is cleared then.
```
NEW
```
   - `onResidencyStatusChange`, after its guard, sends `ownerClear` for `stream-terminal` when the event is `query-issued`. The session sends that event only in `reissueUnrestricted`, when a new look begins, before its request. So an Apply that the kernel then refuses clears the report too; the look that brings the earlier filter back tells the failure again if it fails again. An Apply after the session's end sends none where the session knows of the end. Where only the App knows it (the Table's route, a refused query), the event is sent and the report goes, while the session-ended block stands.
```
**R6** — section 2.5, row `engine.query`. NOT BLOCKING
OLD
```
| `engine.query` | the database at prepare, run or fetch; a null or negative id; an overflow in a filter | cannot be said | the same | LF-2, code, message |
```
NEW
```
| `engine.query` | the database at prepare, run or fetch; a null or negative id; an id or a geometry column of a type the reader does not take; a column missing from the result; an overflow in a filter | cannot be said | the same | LF-2, code, message |
```
**R7** — section 2.5, row "no code". NOT BLOCKING
OLD
```
| no code, `ProducerFailed` | data plane and kernel: 16 streams or whatever limit is declared reached, a ticket that is not known, no thread, a panic, a frame over its limit | the first may pass; the rest cannot be said | the same | LF-2, `stream-failed`, message |
```
NEW
```
| no code, `ProducerFailed` | data plane and kernel: the declared limit of streams at once reached (`MAX_CONCURRENT_STREAMS`, 4), a ticket that is not known, no thread, a panic, a frame over its limit; and a stream the kernel stopped whose source had already ended, so that batches were discarded | the first may pass; the rest cannot be said | the same | LF-2, `stream-failed`, message |
```
**R8** — section 2.5, row `TransportFailed`. NOT BLOCKING
OLD
```
| `TransportFailed` | the socket broke; no end frame came | may pass | the same | LF-2, `stream-failed`, message |
```
NEW
```
| `TransportFailed` | the socket broke and no end frame came; or the data plane's own end frame of that kind (a start it could not read, a receive or a send that failed) | cannot be said; a broken socket may pass | the same | LF-2, `stream-failed`, message |
```
**R9** — section 2.5, last row. NOT BLOCKING
OLD
```
| refused before a stream starts | the kernel, at the query | per code | look: the strip, by code; tile: the log | unchanged |
```
NEW
```
| refused before a stream starts | the kernel, at the query | per code | look at an open or a Colour-by refill: the strip, by code; look at an Apply, a Clear or a card change: the Filter section, by code; tile: the log | unchanged |
```
**R10** — section 4, placeholder list. NOT BLOCKING
OLD
```
- in `engine/src/stream.rs`: `OUT_OF_RANGE_DETAIL`, an overflow while a filter ran.
```
NEW
```
- in `engine/src/stream.rs`: `OUT_OF_RANGE_DETAIL`, an overflow while a filter ran;
- in `protocol/data-plane/src/adapter_ws.rs`, `discard_queued`: the source ended without reporting a failure after its owner cancelled the stream. It has no code. By reading it can reach the strip only when the kernel stops a stream at a session's end before the shell has learned of that end.
```
**R11** — section 5, row AB3. NOT BLOCKING
OLD
```
| AB3 | same | Apply takes the report away before the new outcome; a failure without a code shows LF-2 | red | do not send `ownerClear` |
```
NEW
```
| AB3 | same | Apply takes the report away before the new outcome; an Apply the kernel refuses takes it away too, and the look that brings the earlier filter back, failing again, shows it once; a failure without a code shows LF-2 | red | do not send `ownerClear` |
```
**R12** — section 7, the row of unit tests. NOT BLOCKING
OLD
```
| unit tests, six files | 330 | 450 | 600 |
```
NEW
```
| unit tests, five files | 600 | 800 | 1000 |
```
**R13** — section 7, the count of files. NOT BLOCKING
OLD
```
Lines are insertions plus deletions. Twelve code and test files are expected and fourteen at most; `e2e/README.md` counts too. Documents of §10 are not counted.
```
NEW
```
Lines are insertions plus deletions. Fourteen files are expected (six of the product, five of unit tests, three under `e2e/`) and fifteen at most; `e2e/README.md` counts too. Documents of §10 are not counted.
```

**The check:** `node D:/wt-data/firstlook-b-1224/r/check.mjs` over the form and `D:/wt-data/firstlook-b-1224/r/pairs.md`. It ran twice, exit 0 the first time. Between the runs I reworded one phrase inside R3's NEW block. The script itself was not changed. On the second run I printed only the last two lines, which were the same as in the first run. The first run's output:

```
form sha256 ebafb11aa4293eb7fae8ac923c6e842ca82b147824fc617a4611fefdc2388aa8 30327
R1 hits=1 OK
R2 hits=1 OK
R3 hits=1 OK
R4 hits=1 OK
R5 hits=1 OK
R6 hits=1 OK
R7 hits=1 OK
R8 hits=1 OK
R9 hits=1 OK
R10 hits=1 OK
R11 hits=1 OK
R12 hits=1 OK
R13 hits=1 OK
pairs 13 of 13 heads, blocking 2, failed 0: PASS
```

## For the advisor, in one place

1. **The words LF-1 and LF-2.** They are true clause by clause, by my reading.
2. **`row <n>` beside LF-1.** Item 31 says already that the number is not the file's. Should item 113 say it too when this lands? I say yes.
3. **A refused Apply takes the report away for a moment,** and the recovery's look brings it back if it fails again. I hold that right, since that look is a new one.
4. **One more placeholder message for the human's sight,** the one in `adapter_ws.rs` (R10).
5. **The unit-test ceiling** rises from 450 to 800 lines by my estimate.

## Files read

- The form and after-the-form.md, whole.
- At repair A's head, under D:/wt/firstlook-a-1224, in parts unless said:
  - **Shell source:** candidateArmSession.ts, tileViewportStreamManager.ts, conditions.ts, ConditionView.tsx, conditionsConstants.ts, formatTerminalRefusal.ts, transport.ts, adapterWs.ts, liveTicketSet.ts, shownText.ts, formatRefusal.ts, App.tsx, styles.css.
  - **Shell tests:** App.streamFailure.test.tsx, conditions.test.ts, ConditionView.test.tsx.
  - **App suites:** failed-first-look.mjs and broken-row.mjs whole; the others by search.
  - **Walkthrough:** rows L6, T6, AF2, AF3.
  - **Kernel, engine, data plane:** skp.rs, lib.rs, stream.rs, wkb.rs, error.rs, server.rs, pump.rs, adapter_ws.rs.
- On main: ADV-2026-12-24-18, -14, -31 and -32, and the architect's paper.
- KNOWN-LIMITATIONS.md of the named folder: items 31, 56, 77, 107, 113 and 114.
- Both build gates of repair A, in part.

## Not read

- Repair A's form.
- `docs/PREREGISTRATION-TEMPLATE.md` beyond its headings, and AUTONOMY 21a and 21c beyond a search's lines.
- `docs/01` and `docs/09` beyond a search, so posture (a) rests on the change having no grant, socket or rule.
- `tableSource.ts` and the body of `RefusalBlock`.
- `FilterPanel.tsx` beyond a search: whether Apply is disabled after a session's end is not settled.
- `QUICKSTART.md` beyond one search, which found nothing.
- The rest of repair A's two build gates.

## Departures

- Several prints ran past about 200 lines, and two past what the tool shows. I reran those two in cut parts and opened no saved copy.
- My reading was interrupted once by a compaction of my context. Topics 1 to 4 rest partly on my notes from before it.
- I wrote two files, both in D:/wt-data/firstlook-b-1224/r. No repository or checkout was changed.

No call was refused.

---

*Filed by the custodian as it arrived, (21726 bytes, sha256 d4062e6b815aa3fc51cfdbc2ed8f9b11c684b09ae1c8cec9e5f6410f56e4336d). The custodian's script finds each of the thirteen pairs once in the draft; two places are changed by both gates. The draft is not committed as a form.*
