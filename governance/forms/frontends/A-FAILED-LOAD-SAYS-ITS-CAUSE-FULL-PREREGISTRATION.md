# A failed load says its cause: full preregistration

*Drafted by the architect agent on the custodian's brief, by reading alone; nothing was run. Every outcome is a prediction. Committed before any code; append-only. An amendment made after an outcome was seen says so in its first line.*

**Gates and ruling** (the custodian's lines, filled in before the commit). Both form gates read the draft before this commit: `state/consults/gates/2026-12-24-a-failed-load-says-its-cause-form-gate-reviewer.md` and `state/consults/gates/2026-12-24-a-failed-load-says-its-cause-form-gate-architect.md`, each PASS WITH NOTES. ADV-2026-12-24-53 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-53-a-failed-load-says-its-cause-the-one-ruling-after-both-form-gates.md`) takes all their pairs; at the two places of section 7 that both changed, the reviewer's stand. It answers the six questions of section 12 as both gates do: yes; yes; the engine's text is shown whole and unchanged; the second message for `engine.encoding_mismatch`; yes; no. What it says beside the words below:
- **The two messages** (section 4) are the advisor's words under the delegation. They are listed for the human and stand before their sight at the next sitting. Both build gates sign every clause of both against the built code.
- **Test LB7** (section 11) stands in whichever of this piece and the covering piece's second half lands second, and the covering form takes the same line by an amendment. Whether the covering statement's own failure is told with its cause is not this piece's: the build gates of the later of the two say what the screen shows for that failure, and the advisor rules then.
- **Words that come after the build gates,** each fenced by the advisor from a clause table of each gate: item 113's new paragraph, with the Dismiss case, a report that can stand in Problems alone, and the row number that is not the file's; the clause for item 107; the new Part of the walkthrough; one dated note of `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md`.
- **The placeholder messages** that the piece makes more visible go to the human's sight at a sitting. No mark is taken off a message.
- **The new Part's fixture** lies outside any user's own folders, and a result log that would hold such a path is not committed with it, because the engine's text can hold a file's path.
- **The engine's row number for a null geometry** is a node of its own and no condition of this piece.
- **Order:** after repair A; no code before its merge and the amendment that names the base. Before or after the covering piece's second half is settled when the first of the two is ready.

**Node:** `pan-or-zoom-to-retry-is-said-where-the-same-row-stops-the-request-every-time` (S3, class (b)), lane shell.
**Authority:** ADV-2026-12-24-18 item 2 and item 4; ADV-2026-12-24-14 item 3.
**Route:** full, two form gates and two build gates. The piece adds new user-visible behaviour and is over the short form's size (`governance/AUTONOMY.md` §21a, §21c).
**Base:** main after repair A has merged. An amendment names that commit before code. Everything below was read at repair A's head, 35a09b3110089b863a1b62aa9050584bac3eec9f. "Repair A" is `a-failed-first-look-the-three-untrue-sentences`.
**Platform:** none. Nothing here depends on the operating system.

In this form *the look* is the map's first load: one request, at most 10,000 rows, issued at an open, an Apply, a Clear, a card change and a Colour-by refill. *A tile* is one area's request, with no row limit. *The strip* is the attention strip above the map.

## 0. Disclosure

### 0.1 Known before (read in the code)

- The engine reads rows one by one. A row whose geometry it cannot decode ends the stream at that row, with the code `engine.wkb`. No row is skipped (`engine/src/wkb.rs`, `produce` in `engine/src/stream.rs`).
- The kernel sends the end's cause as text, `<code>: <message>` (`terminal_detail_of`, `kernel/src/skp.rs`). The data plane passes it on unchanged. The shell already has a function that splits it: `formatTerminalRefusal`.
- In the shipped app the session writes this text to the session log for the look (`candidate-untiled-terminal`) and for each tile (`candidate-tile-terminal`). It then keeps only the kind of the end for a tile, and only a true-or-false for the look. The screen gets neither code nor message.
- The strip and the Problems tab already have a place for it: the route `stream-terminal`. Only the baseline arm raises it, and no user reaches that arm in the shipped build.
- The Table already shows a code and a message when its own read fails.
- For a tile, "pan or zoom" does make a new request, but it is the same request. The planner asks again for a tile whose last stream failed.

### 0.2 Prediction, not known

- That the strip can carry the cause with no change to the three status sentences, the engine, the kernel or the wire.
- That one report per code and per look is quiet enough and still tells the user what matters.

### 0.3 What the codes can and cannot tell

Two codes name a fault of one row that comes again whenever that row is read. No other code that reaches the map proves that. `engine.query` covers both a bad row (an id that is null or negative) and a failure of the disk or the database. So this piece gives **two** wordings, not three. To tell more, the engine would need a separate code for a bad identity value and for an overflow in a filter. That is a change to the kernel's code table and is not in this piece.

## 1. Claims

**May be claimed after the piece, in a user's words:**

1. When a load of the map starts and then stops with a failure, the app reports it, with the code and the message that came with it: once for each code until a new first load starts. The report stands above the map, or in Problems alone while an older report or an ended session stands above the map (items 79 and 83 of `KNOWN-LIMITATIONS.md`).
2. When one row that cannot be loaded is the reason, the message says that, says that any load that reads the row stops in the same way, and says what can help.
3. The same report stands in Problems. It goes when you dismiss it, when a new first load starts, or when you open another file.

**May not be claimed:** that the app says which row in the file it is; that a filter will help in a given case; that any other failure will or will not pass; that every failed load is told on the screen (a second one with the same code is not, and a tile refused before its stream starts is not); that every report stands above the map; that a screen reader speaks the message (item 114 of `KNOWN-LIMITATIONS.md` stands); that the app was tried on a feature too large to carry.

## 2. The change

### 2.1 Where the cause is known, where it is lost, what follows

| End of | Known today | Lost at | After |
|---|---|---|---|
| The look | the look's sink `onTerminal` in `issueUntiledQuery`, `residency/candidateArmSession.ts` | the event `candidate-first-look-failed` carries only `frame` | told to the App, then the strip and Problems |
| A tile | the manager's option `onTerminal`, same file | `failedCoveringTerminals` keeps only the kind | the same |
| The Table | `table/tableSource.ts` | not lost, `RefusalBlock` shows it | unchanged |
| A pick | not a load: `canvas/clickPick.ts` reads the batches the map holds and asks the kernel for nothing | nothing to lose | unchanged |
| A tile refused before its stream starts | `logMintRefused`, `streaming/tileViewportStreamManager.ts` | log only (item 56) | unchanged: not a load that started |

### 2.2 The change by symbol

1. **New file `residency/loadFailure.ts`.** Pure.
   - `reportableLoadFailure(terminal)` gives a `FormattedRefusal` or `null`. It gives one only for the kinds `ProducerFailed`, `TransportFailed`, `DecodeFailed` and `SinkPoisoned`, written as a positive list. It gives `null` where `isSessionEndedTerminal` is true, and for the code `engine.cancelled`. The refusal is `shownRefusal(formatTerminalRefusal(detail))`, so hidden characters are replaced and a long text is cut, as for a refused project.
   - `loadFailureLead(code)` gives LF-1 for `engine.wkb` and `engine.feature_too_large`, else LF-2 (§4).
2. **`residency/candidateArmSession.ts`.** `CandidateArmSessionDeps` gains `onLoadFailed?: (refusal: FormattedRefusal) => void`. The session gains one set, `toldLoadFailures`, of codes, and one function that returns at once when the session has stopped, asks `reportableLoadFailure`, and calls the App once per code. It has no test for the session's end: by reading, `endCandidateSession` cancels the look and the manager's own `endSession` cancels every tile, in one turn, so no failure of theirs comes to it afterwards, and a branch no test can reach is not written. It is called:
   - in the look's sink, after the session-ended return and the log line, when `wasCurrent`. A look the app cancelled itself is never current, because `cancelUntiledStream` clears the handle first. It does not read `hasPlanned`, the budget or a standing Cancel, so it speaks in all of the orders that repair A leaves to the log;
   - in the manager's `onTerminal`, after the log line.

   `reissueUnrestricted` clears the set beside its other resets.
3. **`App.tsx`, the tiled arm's construction site.**
   - `onLoadFailed` raises `stream-terminal` with the refusal's code, the view now shown, `generation: admitted.dataset`, and a display of kind `refusal` with `lead: loadFailureLead(code)`. The condition store already drops a raise of another open.
   - `onResidencyStatusChange`, after its guard, sends `ownerClear` for `stream-terminal` when the event is `query-issued`. The session sends that event only in `reissueUnrestricted`, when a new look begins, before its request. So an Apply that the kernel then refuses clears the report too; the look that brings the earlier filter back tells the failure again if it fails again. An Apply after the session's end sends none where the session knows of the end. Where only the App knows it (the Table's route, a refused query), the event is sent and the report goes, while the session-ended block stands.
4. **`conditions/conditions.ts`.** The route `stream-terminal` gains the end `owner-cleared`. `ConditionDisplay` of kind `refusal` gains `lead?: string`.
5. **`conditions/ConditionView.tsx`.** `ShownDisplay` draws `lead`, when present, on its own line before the code and the message.
6. **Comments.** `project/shownText.ts` names its new caller. The comment in the session's tile `onTerminal` that says a failure has no screen of its own is corrected. The comment and mutation note of test C-U6 follow the route.

No new CSS class. The baseline arm's own raise and its text stay as they are.

### 2.3 Why the strip

It is an existing place, it already has Dismiss, and Problems lists what it shows. It is a message of its own with `role="alert"`, so the status bar's element is not made a more reliable live region (ADV-2026-12-24-18 item 8). It also keeps the two voices apart: the lead is the shell's consequence, the message is the engine's fact.

### 2.4 Why once per code and per look

Every pan over a bad row asks again and fails again. If each failure were raised, the strip would count up and could be announced at each pan, and Dismiss would last until the next pan. The strip also takes height from the map, so Dismiss makes the map larger. Once "a larger map asks" has merged, that can itself send a request, and the message could come straight back. With one report per code and look, Dismiss holds. The price is in §2.6.

### 2.5 Every end of a look or a tile

"Same" means: does the same request end the same way?

| Code or kind | Raised by | Same | Today on the map screen | After |
|---|---|---|---|---|
| `engine.wkb` | row decode; a null geometry | **always**, when the row is read again | a status sentence, no cause | LF-1, code, message |
| `engine.feature_too_large` | `flush`: one feature over the fixed batch limit | **always**, when the row is read again | the same | LF-1, code, message |
| `engine.encoding_mismatch` | column type or geometry layout against the open's | by reading always, but not because of a row, and a filter does not help | the same | LF-2, code, message |
| `engine.query` | the database at prepare, run or fetch; a null or negative id; an id or a geometry column of a type the reader does not take; a column missing from the result; an overflow in a filter | cannot be said | the same | LF-2, code, message |
| `engine.arrow` | assembling a batch | cannot be said | the same | LF-2, code, message |
| `engine.ceiling_exceeded` | a batch of several rows over the limit (the size estimate was wrong) | cannot be said | the same | LF-2, code, message |
| `engine.source_changed`, `engine.source_coverage_lost` | the source check, the watch | the session ends | the session-ended block | unchanged |
| `engine.cancelled` | a stream the kernel stopped, as when its open ends | not a failure | the status sentence for a failed load, until the session's end is told | no report |
| any other `engine.` code | not found at this place | cannot be said | the same | LF-2, code, message |
| no code, `ProducerFailed` | data plane and kernel: the declared limit of streams at once reached (`MAX_CONCURRENT_STREAMS`, 4), a ticket that is not known, no thread, a panic, a frame over its limit; and a stream the kernel stopped whose source had already ended, so that batches were discarded | the first may pass; the rest cannot be said | the same | LF-2, `stream-failed`, message |
| `TransportFailed` | the socket broke and no end frame came; or the data plane's own end frame of that kind (a start it could not read, a receive or a send that failed) | cannot be said; a broken socket may pass | the same | LF-2, `stream-failed`, message |
| `DecodeFailed` | a malformed frame | cannot be said | the same | LF-2, `stream-failed`, message |
| `SinkPoisoned` | the shell's own handling of a batch threw | cannot be said | the same | LF-2, `stream-failed`, message |
| `Cancelled` | the user or the app | not a failure | its own words | unchanged |
| refused before a stream starts | the kernel, at the query | per code | look at an open or a Colour-by refill: the strip, by code; look at an Apply, a Clear or a card change: the Filter section, by code; tile: the log | unchanged |

**What "always" rests on.** For a tile the request is fixed by area, level and filter and has no row limit, so it reads the same rows. For the look, a file of at most 10,000 rows is read whole when there is no filter. For a larger file the look has a limit and no order, so nobody can promise that it reads the row again. LF-1 therefore speaks of the row, not of the next load.

### 2.6 What stays, disclosed

- Only the first message of each code is shown per look. A second bad row, or a second failure without a code, is in the session log alone. A user who dismissed the first report and then pans to another bad row sees only the status sentence, which advises a retry. That user is not told the cause, that it is another row, or that a retry does not help. If the first report still stands, its message is about the first row.
- A report of a failure that has since passed stays until it is dismissed or a new look starts. It can stand beside *"Showing all features in view."* LF-2 is wholly in the past tense for that reason. LF-1 speaks of a row, and stays true.
- A look that fails after every area in view has loaded is told too. The map is whole there. With `engine.wkb` the file holds a row that would also stop an export of the whole dataset. With another code nothing is known of an export.
- After the app has ended the session, the report stays in Problems below the session-ended block, as a viewport refusal does today.
- The strip takes height from the map, as it does for every other report.
- A null geometry's message says `row <n>`. That number counts inside a chunk of the result, not in the file (item 31). See question 3.
- Not covered, timing inside one request round trip: a pan between a new look's start and its request, whose tile fails first, is told as of the new look. That is true, since the tile belongs to it.

### 2.7 Seams

| Seam | Consumer's actual interface, read | Product caller | Proof from the real shape |
|---|---|---|---|
| session to App, `onLoadFailed` | the optional callbacks of `CandidateArmSessionDeps` | `App.tsx` | AB1, AB3; E-B1 |
| App to store, `raise` and `ownerClear` | `ConditionsEvent`; `ownerClear` is ignored unless the route declares it | `App.tsx` | AB1, AB3 |
| store to view, `lead` | `ConditionDisplay`, read by `ShownDisplay` | `ConditionView` in strip and Problems | V1, AB1 |

### 2.8 Declared unchanged

The three status sentences, the sentence for a project, every other status text, and when each shows. The log lines. The baseline arm. Which tiles are asked for and when. The Table, Colour by, export. The engine, the kernel, the wire, commands, `capabilities/`. Walkthrough row T6.

## 3. Left open: should the app stop asking for an area the same row stops each time?

Not in the change. No ruling is asked here.

**What the code allows.** The planner's accessor `isTileResident` is `isTileWhole`, which is false for a tile whose stream failed, so the tile is asked for again. The session could keep a second set, of tiles ended by one of the two "always" codes, and the accessor could answer "do not ask" for them while `isTileWhole` still says "not whole". The set would be emptied by a new look. About 15 product lines and 80 test lines.

**What it costs.** It takes back a part of the ruled piece that asks again for a failed tile. It makes *"pan or zoom to retry"* untrue there; the sentence that holds it was approved at string sight 24 (b), and a change to it would be the human's. It makes a sentence of item 107 untrue, and one of ADR-028's note of 2026-12-22, that a failed tile "is asked for again as any incomplete tile is", so a new appended note would be owed. If such a tile's drawn rows are let go for room, they would not come back until a new look. What it saves is one request per pan over the row. After this piece a user who has read the report already knows that a load which reads the row stops in the same way.

## 4. Words

The two messages are **the advisor's fences** of ADV-2026-12-24-53 item 2: LF-1 is 184 bytes, sha256 2086e0790fea1c2611b29d10348e2cd4372595a8dd70aa84a3c7ac8a026a2723; LF-2 is 91 bytes, sha256 9296763c7a2b94ca5efd9dcada8e7d3c1c3e7396a3bfdf7a00ec14b2672d439b. None of the words is the human's.

**LF-1**, for `engine.wkb` and `engine.feature_too_large`:

> A load of the map’s data stopped, because a row it read cannot be loaded. Any load that reads this row stops in the same way. A filter that leaves this row out can let the rest load.

| Clause | Code |
|---|---|
| A load of the map's data stopped | the callback fires only at a stream's failed end |
| because a row it read cannot be loaded | the decode ends the stream at the row; `flush` ends it for one feature over the limit |
| Any load that reads this row stops in the same way | the row is the same bytes under the same declared type and the same limit, so a load that reads it stops as this one did; a load that does not read it can work, and the status bar advises such a try. If the check sees that the file changed, the session ends. Not covered, named in the source comment: a file rewritten while the stream reads it can end that stream with `engine.wkb`, and the session's end is told after it |
| A filter that leaves this row out can let the rest load | the filter is in the query, so such a row never reaches the decode. For cut and empty rows item 107 cites a run of the engine. For a too-large feature this is reading alone. "Can", since another row may stop it |

**LF-2**, for everything else:

> A load of the map’s data stopped. The app could not tell whether trying again would help.

| Clause | Code |
|---|---|
| A load of the map's data stopped | as above |
| The app could not tell whether trying again would help | §2.5: when the load stopped, the shell had a code and a text, and neither said so. Past tense, because the report can stand after a later load has worked (§2.6) |

Below either: the code, then the message as sent, through `shownRefusal`.

**Existing strings, not changed, now seen beside these:**

| String | Whose | Recorded |
|---|---|---|
| *"The map couldn’t load data from this file. Reopen the file to try again."* | the human's | ADV-2026-12-06-14 item 4 |
| *"The map couldn’t load data for this view. Pan or zoom to try again."* | the human's | the same |
| the sentence of a failed load in a project | first half the human's, second the advisor's, approved by the human | ADV-2026-12-24-31 |
| *"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."* | ruled 2026-09-06, holds the human's phrase | string sight 24 (b) |
| `Dismiss`; the label `stream-failed` | the project's | `ConditionView.tsx`; `formatTerminalRefusal.ts` |
| S-1, S-3, S-4, S-5, S-10 of the strip and Problems | the advisor's | ADV-2026-11-23-30 item 1 |

LF-1 does not contradict the first two. They advise a new try, and one that does not read the row does load; LF-1 says what becomes of a load that reads it. No status sentence needs new words for this design, so there is no question to the human.

**Placeholder messages the piece makes more visible, for the human's sight at a sitting.** Each carries the mark `[P6 placeholder]` in the code and would show with it:

- in `engine/src/wkb.rs`: a geometry type the open's encoding does not read (polygon, multipolygon, point, linestring, multilinestring); SRID, Z or M flags (all but the plain polygon's); a MultiPolygon or MultiLineString with zero parts; a part with such flags, or of another type; a part with zero rings; a line with fewer than two positions; trailing bytes after a geometry, a point or a linestring;
- in `engine/src/stream.rs`: `OUT_OF_RANGE_DETAIL`, an overflow while a filter ran;
- in `protocol/data-plane/src/adapter_ws.rs`, `discard_queued`: the source ended without reporting a failure after its owner cancelled the stream. It has no code. By reading it can reach the strip only when the kernel stops a stream at a session's end before the shell has learned of that end.

Messages without the mark also become visible, such as `empty geometry`, `truncated: wanted <n> bytes at <n>` and `row <n> has a null geometry`.

## 5. Tests

**Fixtures.** Both exist: `broken-first-row.parquet` (5,000 points, row 0 cut short) and `broken-last-row.parquet` (50,001 points, last row cut short). No new fixture. No file with a too-large feature is made; that code is proved in unit tests alone.

Names are planned. "Red" is the predicted state on the base.

| Test | Where | Proves | Base | Mutation that turns it red |
|---|---|---|---|---|
| LF-U1 | `residency/loadFailure.test.ts`, new | LF-1 for exactly the two codes, LF-2 for every other code of §2.5 | red | add `engine.query` to the first class |
| LF-U2 | same | no refusal for `Completed`, `Cancelled`, `engine.cancelled`, both session-ended codes, and a kind outside the list | red | write the test of kinds as "not Completed" |
| LF-U3 | same | a hidden character is replaced and a long message is cut; a text with no code keeps `stream-failed` | red | drop `shownRefusal` |
| LB1 | `candidateArmSession.loadFailed.test.ts`, new, real session and manager | the look fails before any plan: one call, with code and message | red | drop the call in the look's sink |
| LB2 | same | the look fails after a plan, and over budget: one call each; the status events are those of the base | red | put the call behind `!hasPlanned` |
| LB3 | same | Cancel before the first row, then the look fails: one call; the Cancel's sentence is sent as on the base | red | put the call behind `!relinquishedReEmitted` |
| LB4 | same | a tile fails: one call; a second tile with the same code: none; with another code: a second call | red | drop the set of told codes |
| LB5 | same | after a new look the same code is told again | red | do not clear the set in `reissueUnrestricted` |
| LB6 | same | none for: an earlier look's late failure; a look cancelled by the app while its map has a grid; a failure of the look delivered after `stop` is called and before its wait on the manager ends | a pin | drop `wasCurrent` (the first two scenes turn red); drop the stopped return (the third) |
| V1 | `conditions/ConditionView.test.tsx` | the lead, then the code, then the message, in strip and Problems; without a lead the element is as before | red | draw the lead after the message |
| C-U1, C-U6 | `conditions/conditions.test.ts`, changed | the route's ends; `ownerClear` ends this route's conditions for its view and open and no other route's | red as changed | remove `owner-cleared` from the route |
| AB1 | `App.loadFailed.test.tsx`, new, real session and store | a look fails with `engine.wkb`: the strip shows LF-1, code and message; the status line is byte for byte today's; Problems lists one row | red | pass LF-2 for every code |
| AB2 | same | Dismiss, then another tile fails with that code: the strip stays empty | red | raise without the session's set |
| AB3 | same | Apply takes the report away before the new outcome; an Apply the kernel refuses takes it away too, and the look that brings the earlier filter back, failing again, shows it once; a failure without a code shows LF-2 | red | do not send `ownerClear` |
| AB4 | same | the first open's own `onLoadFailed`, kept by a wrapper round the real `startCandidateArmSession`, is called after a second open was admitted: nothing shows. The call is made directly, because the first session has stopped by then and tells nothing itself | a pin | take the generation from the ref of the open now shown |

LB6 and AB4 are green on the base because nothing is told there. Their worth is shown by their mutations alone, and the report says so. Existing test C-A5 (the baseline text) must stay green unedited.

**In the app.** Two suites get readings, and no new suite is made.

- `e2e/failed-first-look.mjs`, option `--strip none|shown`. E-B1: after the open the strip shows LF-1, `engine.wkb` and a message that begins `wkb: `. E-B2: after Apply `id > 0` the strip is empty. E-B3: after Clear it shows again. The suite's own steps E1 to E5 must read as they do after repair A.
- `e2e/broken-row.mjs`, same option. E-B4: after the first failed tile the strip shows LF-1 once. E-B5: after the drag and the second failure there is still one report and no `Raised` line.

Each runs on the base with `none` and on the head with `shown`. At the head, the App's `ownerClear` is taken out once, and E-B2 must fail.

## 6. Predictions, and what would make them false

1. No existing test but C-U1 and C-U6 changes. *False if* another goes red.
2. The sequence of status events is the same as on the base in LB1 to LB6 and in both suites. *False if* any sentence differs.
3. The strip shows at most one report per code between two looks.
4. The message on the strip equals the text of the session log's line for the same stream after its code, but for replaced characters and a cut.
5. Row T6 (c) of the walkthrough reads true for the first time (§10).

**Stops the piece, back to the gates:** a need to change a status sentence; a need to change engine, kernel or wire; a report that comes back after Dismiss with no new look; a condition raised for the wrong open; a failure path that reaches neither call site; repair A's merged code differing from §2.1 or §2.2 at a named symbol.

## 7. Runs, limits, ceilings

| Run | Limit |
|---|---|
| the shell's type check and full unit suite, once at the head | 20 minutes, log at most 5 MB |
| each mutation, the one file it names | 3 minutes |
| each app suite, four starts in all, plus one with the mutation | 15 minutes a start, log at most 10 MB |

No timed series. No figure is claimed (`docs/08`).

| File | Expected | At most | Stop |
|---|---|---|---|
| `residency/loadFailure.ts` | 60 | 80 | 110 |
| `residency/candidateArmSession.ts` | 28 | 40 | 60 |
| `App.tsx` | 18 | 28 | 40 |
| `conditions/conditions.ts`, `conditions/ConditionView.tsx`, `project/shownText.ts` | 14 | 22 | 35 |
| product, together | 120 | 170 | 230 |
| unit tests, five files | 600 | 800 | 1000 |
| `e2e/failed-first-look.mjs`, `e2e/broken-row.mjs`, `e2e/README.md` | 80 | 120 | 170 |

Lines are insertions plus deletions. Fourteen files are expected (six of the product, five of unit tests, three under `e2e/`) and fifteen at most; `e2e/README.md` counts too. Documents of §10 are not counted.

## 8. Block on sight

1. Any of the status sentences changed, or shown at another time.
2. LF-1 shown for a code outside the two, or a test on the message's prose to choose the words.
3. Words that name a row's place in the file, or promise that a filter or a new try will help.
4. A third wording, or a new class of failure.
5. A report raised at every failed tile.
6. The status bar's element given a live role.
7. A try-again button, or a change in what is asked for.
8. An engine text rendered as anything but plain text, or shown without the bound.
9. `onLoadFailed` or `lead` without its product caller, or `onLoadFailed` called for anything but the look or a tile.
10. A placeholder mark removed from a message to make it look settled.

## 9. Gates and posture

**`docs/01`.** Principle 8 asks for no black boxes; today the cause is in a log only. The piece answers that. Principle 7 is not touched. ADR-006: a view-state message, nothing to undo. ADR-010 asks that a failure be surfaced; this surfaces it.

**(a) `docs/09`: changes nothing.** No grant, no socket, no rule. What the text can hold: numbers and type names (`engine.wkb`); a feature's id (`engine.feature_too_large`); column names and types; and for `engine.query` the database's own message, which can hold **the file's path, a part of the query with the user's filter, or a value from the file**. An overflow's operands are already withheld by the engine. It is shown to the person at this window only. It is not sent, not saved in a project, not put in a bundle. The session log already holds it, and the Table already shows such text. React draws it as text, never as markup. It is bounded and hidden characters are replaced, which matters because it can come from an untrusted file.

**(b) The data plane's admission of a consumer (ADR-019, ADR-020): changes nothing.** Tickets, tokens and the origin check are not read or written. The shell reads an end frame it already receives.

**(c) The page's calls and `capabilities/`: changes nothing.** No new command, no new permission. `capabilities/default.json` stays.

**The human's three rules of 2026-12-17** (byte-copied from the directive of that date named "design direction for Map Studio"):

- "An operation says which records it will use, and how many when that is known, beside its button." **Not touched:** no operation and no button is added.
- "Scrolling never changes a control that is not open." **Not touched:** nothing reads the wheel. A scroll on the map may start a request that fails, and then a message shows; no control's value changes.
- "Opening a tool never moves the map." **Not touched:** no tool is opened. The strip does take height from the map when a report comes, as it does today for others. The report comes from a load, not from opening a tool.

**Gates.** Two form gates, the advisor's ruling, then code, then two build gates.

## 10. Documents

Numbers are written as "the next free one at the last main-in". The sentences are those on main at that time, after repair A's own changes.

**`KNOWN-LIMITATIONS.md`, item 113** (its text as pull request 483 brings it). These become untrue:

- *"If it starts and then fails, the status bar in most cases says so, but it gives no cause, and neither the attention strip nor Problems (item 77) lists the failure."* The half on the strip and Problems falls.
- the next sentence, which says that only a session's end makes the strip speak;
- *"The Table tab can show a code and a message, if its own reading fails too (item 107)."* It stays true but is no longer the only place;
- any point that repair A's merge adds saying that only the session log tells of the failed load.

The title stays true: the status bar still does not say why. The item needs a new paragraph on what the strip says, and §2.6's limits in a user's words: one report per code until a new first load starts; that after Dismiss a pan to another such row brings back only the status sentence, which advises a retry that does not help; that the report can stand in Problems alone (item 83, which stays true); and a row number that is not the file's. The advisor words it.

**Item 107:** nothing becomes untrue. One clause is worth adding: the strip now gives the code and the message for the map as well.
**Item 31:** true. **Item 56:** true; it speaks of refused requests and of the status bar. **Item 77:** true, the same kinds of report. **Item 114:** true and needed.

**The walkthrough** (`frontends/shell/MANUAL-WALKTHROUGH.md`). **Row T6 (c)** opens a file whose first row stops the look and says *"Record the code shown and the message verbatim."* Today neither is shown on the map. After this piece both are: the look asks for no area, so `engine.wkb` comes and `engine.no_covering_bbox` does not come first. Repair B makes the row true, and the row is not edited. **Row L6**, last bracket, says that the failure sentence cannot be reached on demand. That is already untrue on the base, because `broken-last-row.parquet` reaches it. It is a finding for the custodian, not this piece's change. **Rows AF2 and AF3** (baseline arm) stay true. **The Part repair A brings:** a step that waits for the attention strip after the file is touched must wait for the block with `engine.source_changed`, because from this piece on the strip already shows LF-1 there. One new Part, the next free one at the last main-in: open the broken file, read the strip, dismiss, open again.

**ADR-028.** No ruling of it changes. The note ruled for repair A (ADV-2026-12-24-51 item 2) says that, once a plan has run or after a Cancel, a failed look is told only in the session log. So one dated note is owed, appended to `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` and worded by the advisor after the build gates.

**`e2e/README.md`:** the entries of both suites. **`QUICKSTART.md`:** not read; the worker searches it for a sentence on failed loads.

## 11. Who shares its files

| Piece | Shared | Clash |
|---|---|---|
| Repair A | the session, `App.tsx`, its suite, item 113 | first; this piece builds on it |
| The covering fix's second half | the session (about 170 lines by its form), `App.tsx` (one member) | near in the session: options, sink, resets. Its own statement's failure is not a look or a tile and must not call `onLoadFailed`. Its sink is written on the pattern of `issueUntiledQuery`, so a copy would carry the call. The later of the two pieces therefore adds test LB7 (`candidateArmSession.loadFailed.test.ts`): a statement that starts and fails makes no call of `onLoadFailed`. Mutation: put the call in the statement's sink. Gap, disclosed: such a failure then shows the failed-load sentence with no cause on the screen; whether to tell it is the advisor's to decide |
| A larger map asks | the session, `App.tsx` (comments), the canvas | small; §2.4 matters to it |
| Several features | `App.tsx`, the map slot | none in meaning |
| The click piece | `App.tsx`, the layout call and the status bar | none in meaning |

**Order that costs least:** repair A, the covering half, then this piece. The covering form is second already and holds the large change, while this piece adds to three small places. It may stand before or after the larger map. The click piece and several features can merge at any time. If the covering half waits long, this piece may go first, and the covering piece then takes in three small edits.

## 12. Questions for the gates and the advisor

1. **Are LF-1 and LF-2 the words?** My answer: yes. LF-1 must stay about the row, not about "every load", because a large file's first load may miss the row.
2. **One report per code and look, kept even when the view later reads complete?** My answer: yes. Taking an `LF-2` report away at the complete sentence would hide that a load failed, and would cost a second rule.
3. **The null geometry's `row <n>` is not the file's row. Show it as it is?** My answer: yes, whole and unchanged, as the Table does today, with the limit said in item 113 and the engine's number mended in a piece of its own. If a gate finds it misleads too much beside LF-1, that engine piece should land first. The shell must not edit the engine's text.
4. **`engine.encoding_mismatch` comes again by reading, but gets LF-2?** My answer: yes. LF-1's clause on a row and its advice on a filter would be untrue for it, and a third wording for a code seen in no run is not worth it.
5. **Should a look's failure be told where every area in view was loaded?** My answer: yes. It is the only sign on the map screen that the file holds such a row before an export stops on it.
6. **Should a tile refused before its stream starts be told too?** My answer: no, not here. It is asked for again once, it is often a full pool that passes, and item 56 describes it.

## 13. Amendments

*Opens empty; append-only.*

### Amendment 1, 2026-12-24 (before any code; it names the base, as this form's head orders)

1. **The base** is main at `b847a1832b437dbdf5ae276483052c6df84df8ce`, the merge of repair A, pull request 485 (`state/consults/merge-checks/PR-485-5bbe124e3e96.md`). The branch is cut at the commit of main that holds this amendment; between the two stand records alone.
2. **The ground is as this form read it.** From `35a09b3110089b863a1b62aa9050584bac3eec9f`, where it was read, to the base three files change under the shell's source, its suites and its package file: `src/residency/candidateArmSession.ts` in three lines of comment, `src/residency/residencyStatus.test.ts` in the indent of four lines of comment, and `src/notices/duckdbAmalgamation.test.ts`, which this piece does not touch (pull request 486). No line of product code differs. The words of item 113, of the walkthrough's Part AN and of ADR-028's note on repair A came in with the same merge.

### Amendment 2, 2026-12-25 (the closing amendment; pull request 489 at `3aedffd7b0a49ddc498d8dd0362a08196d8a66dd`)

References and hashes only.

- **Class 8: `budget overrun, §7 not edited`.** The unit tests' row of section 7: at most 800 lines, final 825 at `3aedffd7b`, under the stop of 1,000. The count is added plus removed over the five test files, by `git diff --numstat 73832f48f...3aedffd7b`. The reason: seventeen orders of events and fifteen mutations are written down in the tests; two of the lines are the comments of ADV-2026-12-25-04 item 6. The product is 97 lines of at most 170, the app suites with their README 53 of at most 120, in the fourteen files that section 7 expects; three documents of section 10 stand beside them.
- **The words:** ADV-2026-12-25-04 (`state/directives/2026-12-25-advisor-ruling-adv-2026-12-25-04-a-failed-load-says-its-cause-the-words-after-both-build-gates.md`), set into the files by `019b1d8d8`; ADV-2026-12-25-07 (`state/directives/2026-12-25-advisor-ruling-adv-2026-12-25-07-a-failed-load-says-its-cause-the-clause-on-a-replaced-first-load.md`), the clause on a first load that a newer one replaced, in item 113 and in the note at ADR-028, set in by `3aedffd7b`, words of two documents only. By that ruling no second narrow read follows.
- **The gates:** both build gates PASS WITH NOTES at `0158ad4ac` (`state/consults/gates/2026-12-25-a-failed-load-says-its-cause-build-gate-architect.md`, `state/consults/gates/2026-12-25-a-failed-load-says-its-cause-build-gate-reviewer.md`); the narrow read of the reviewer at `019b1d8d8` PASS WITH NOTES (`state/consults/gates/2026-12-25-a-failed-load-says-its-cause-words-narrow-read-reviewer.md`), its one untrue clause corrected as ADV-2026-12-25-07 rules.
- **Main** is taken in at `73832f48f` before the words; the shell's whole suite ran again at `019b1d8d8`: 1919 tests passed, none failed (`state/consults/gates/2026-12-25-a-failed-load-says-its-cause-words-worker-report.md`).
- **For the human's sight at the next sitting:** the two sentences of section 4, with the two messages that the walkthrough's Part AP can show.
- **Owed elsewhere:** test LB7 with its mutation, in the piece that holds the file statement's rows across views, by ADV-2026-12-25-04 item 8.
- **The checks at the head.** All 10 jobs at `3aedffd7b` are green. The runs: DCO sign-off 51741500436; Exposure scan 51741500544; Governance CI — plan, queue, site 51741495273; Governance CI — plan, queue, site 51741500509; Ported notices 51741495242; Ported notices 51741500440; Product CI — shell 51741500668. The workspace's Rust jobs do not run at that commit, which changes two documents only; at the commit before it, `019b1d8d8`, all 16 jobs are green, the 4 of the Rust workspace among them, macOS with them (run 51729918057).
