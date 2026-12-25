# A failed load says its cause: full preregistration

**Status: a draft by an architect, by reading alone. Nothing was run. No code before both form gates pass and the advisor has ruled.**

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

1. When a load of the map stops with a failure, a message above the map says so, with the code and the message that came with it.
2. When one row that cannot be loaded is the reason, the message says that, says that trying again does not change it, and says what can help.
3. The same report stands in Problems. It goes when you dismiss it, when a new first load starts, or when you open another file.

**May not be claimed:** that the app says which row in the file it is; that a filter will help in a given case; that any other failure will or will not pass; that every failed load is told more than once; that a screen reader speaks the message (item 114 of `KNOWN-LIMITATIONS.md` stands); that the app was tried on a feature too large to carry.

## 2. The change

### 2.1 Where the cause is known, where it is lost, what follows

| End of | Known today | Lost at | After |
|---|---|---|---|
| The look | the look's sink `onTerminal` in `issueUntiledQuery`, `residency/candidateArmSession.ts` | the event `candidate-first-look-failed` carries only `frame` | told to the App, then the strip and Problems |
| A tile | the manager's option `onTerminal`, same file | `failedCoveringTerminals` keeps only the kind | the same |
| The Table | `table/tableSource.ts` | not lost, `RefusalBlock` shows it | unchanged |
| A pick | not named by the architect's paper as a load that fails | not established | unchanged |
| A tile refused before its stream starts | `logMintRefused`, `streaming/tileViewportStreamManager.ts` | log only (item 56) | unchanged: not a load that started |

### 2.2 The change by symbol

1. **New file `residency/loadFailure.ts`.** Pure.
   - `reportableLoadFailure(terminal)` gives a `FormattedRefusal` or `null`. It gives one only for the kinds `ProducerFailed`, `TransportFailed`, `DecodeFailed` and `SinkPoisoned`, written as a positive list. It gives `null` where `isSessionEndedTerminal` is true, and for the code `engine.cancelled`. The refusal is `shownRefusal(formatTerminalRefusal(detail))`, so hidden characters are replaced and a long text is cut, as for a refused project.
   - `loadFailureLead(code)` gives LF-1 for `engine.wkb` and `engine.feature_too_large`, else LF-2 (§4).
2. **`residency/candidateArmSession.ts`.** `CandidateArmSessionDeps` gains `onLoadFailed?: (refusal: FormattedRefusal) => void`. The session gains one set, `toldLoadFailures`, of codes, and one function that returns at once when the session has ended or stopped, asks `reportableLoadFailure`, and calls the App once per code. It is called:
   - in the look's sink, after the session-ended return and the log line, when `wasCurrent && !wasSelfCancelled`. It does not read `hasPlanned`, the budget or a standing Cancel, so it speaks in all of the orders that repair A leaves to the log;
   - in the manager's `onTerminal`, after the log line.

   `reissueUnrestricted` clears the set beside its other resets.
3. **`App.tsx`, the tiled arm's construction site.**
   - `onLoadFailed` raises `stream-terminal` with the refusal's code, the view now shown, `generation: admitted.dataset`, and a display of kind `refusal` with `lead: loadFailureLead(code)`. The condition store already drops a raise of another open.
   - `onResidencyStatusChange`, after its guard, sends `ownerClear` for `stream-terminal` when the event is `query-issued`. The session sends that event only when a new look begins, before its request. An Apply after the session's end sends none, so nothing is cleared then.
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
| `engine.query` | the database at prepare, run or fetch; a null or negative id; an overflow in a filter | cannot be said | the same | LF-2, code, message |
| `engine.arrow` | assembling a batch | cannot be said | the same | LF-2, code, message |
| `engine.ceiling_exceeded` | a batch of several rows over the limit (the size estimate was wrong) | cannot be said | the same | LF-2, code, message |
| `engine.source_changed`, `engine.source_coverage_lost` | the source check, the watch | the session ends | the session-ended block | unchanged |
| `engine.cancelled` | a stream the kernel stopped, as when its open ends | not a failure | the status sentence for a failed load, until the session's end is told | no report |
| any other `engine.` code | not found at this place | cannot be said | the same | LF-2, code, message |
| no code, `ProducerFailed` | data plane and kernel: 16 streams or whatever limit is declared reached, a ticket that is not known, no thread, a panic, a frame over its limit | the first may pass; the rest cannot be said | the same | LF-2, `stream-failed`, message |
| `TransportFailed` | the socket broke; no end frame came | may pass | the same | LF-2, `stream-failed`, message |
| `DecodeFailed` | a malformed frame | cannot be said | the same | LF-2, `stream-failed`, message |
| `SinkPoisoned` | the shell's own handling of a batch threw | cannot be said | the same | LF-2, `stream-failed`, message |
| `Cancelled` | the user or the app | not a failure | its own words | unchanged |
| refused before a stream starts | the kernel, at the query | per code | look: the strip, by code; tile: the log | unchanged |

**What "always" rests on.** For a tile the request is fixed by area, level and filter and has no row limit, so it reads the same rows. For the look, a file of at most 10,000 rows is read whole when there is no filter. For a larger file the look has a limit and no order, so nobody can promise that it reads the row again. LF-1 therefore speaks of the row, not of the next load.

### 2.6 What stays, disclosed

- Only the first message of each code is shown per look. A second bad row, or a second failure without a code, is in the session log alone.
- A report of a failure that has since passed stays until it is dismissed or a new look starts. It can stand beside *"Showing all features in view."* Its words are in the past tense for that reason.
- A look that fails after every area in view has loaded is told too. The map is whole there, but the file holds a row that will also stop an export of the whole dataset.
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

**What it costs.** It takes back a part of the ruled piece that asks again for a failed tile. It makes *"pan or zoom to retry"* untrue there, and that phrase is the human's. It makes a sentence of item 107 untrue. If such a tile's drawn rows are let go for room, they would not come back until a new look. What it saves is one request per pan over the row. After this piece the user already knows that trying again does not help.

## 4. Words

All new words are **proposals for the advisor's fence**. None is the human's.

**LF-1**, for `engine.wkb` and `engine.feature_too_large`:

> A load of the map’s data stopped, because a row it read cannot be loaded. Trying again does not change that. A filter that leaves this row out can let the rest load.

| Clause | Code |
|---|---|
| A load of the map's data stopped | the callback fires only at a stream's failed end |
| because a row it read cannot be loaded | the decode ends the stream at the row; `flush` ends it for one feature over the limit |
| Trying again does not change that | same bytes, same declared type, fixed limit. If the file changes, the session ends |
| A filter that leaves this row out can let the rest load | the filter is in the query, so such a row never reaches the decode. For cut and empty rows item 107 cites a run of the engine. For a too-large feature this is reading alone. "Can", since another row may stop it |

**LF-2**, for everything else:

> A load of the map’s data stopped. The app cannot tell whether trying again will help.

| Clause | Code |
|---|---|
| A load of the map's data stopped | as above |
| The app cannot tell | §2.5: the shell has a code and a text, and neither says so |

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

LF-1 does not contradict the first two. They say how to try again, and LF-1 says what a new try will not change. No status sentence needs new words for this design, so there is no question to the human.

**Placeholder messages the piece makes more visible, for the human's sight at a sitting.** Each carries the mark `[P6 placeholder]` in the code and would show with it:

- in `engine/src/wkb.rs`: a geometry type the open's encoding does not read (polygon, multipolygon, point, linestring, multilinestring); SRID, Z or M flags (all but the plain polygon's); a MultiPolygon or MultiLineString with zero parts; a part with such flags, or of another type; a part with zero rings; a line with fewer than two positions; trailing bytes after a geometry, a point or a linestring;
- in `engine/src/stream.rs`: `OUT_OF_RANGE_DETAIL`, an overflow while a filter ran.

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
| LB6 | same | none for: an earlier look's late failure, a self-cancelled look or tile, a failure after the session's end, a failure after `stop` | a pin | drop `wasCurrent`; drop `!wasSelfCancelled`; drop the ended-or-stopped return |
| V1 | `conditions/ConditionView.test.tsx` | the lead, then the code, then the message, in strip and Problems; without a lead the element is as before | red | draw the lead after the message |
| C-U1, C-U6 | `conditions/conditions.test.ts`, changed | the route's ends; `ownerClear` ends this route's conditions for its view and open and no other route's | red as changed | remove `owner-cleared` from the route |
| AB1 | `App.loadFailed.test.tsx`, new, real session and store | a look fails with `engine.wkb`: the strip shows LF-1, code and message; the status line is byte for byte today's; Problems lists one row | red | pass LF-2 for every code |
| AB2 | same | Dismiss, then another tile fails with that code: the strip stays empty | red | raise without the session's set |
| AB3 | same | Apply takes the report away before the new outcome; a failure without a code shows LF-2 | red | do not send `ownerClear` |
| AB4 | same | a failure of the open before, arriving after a new open, shows nothing | a pin | take the generation from the ref of the open now shown |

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
| unit tests, six files | 330 | 450 | 600 |
| `e2e/failed-first-look.mjs`, `e2e/broken-row.mjs`, `e2e/README.md` | 80 | 120 | 170 |

Lines are insertions plus deletions. Twelve code and test files are expected and fourteen at most; `e2e/README.md` counts too. Documents of §10 are not counted.

## 8. Block on sight

1. Any of the status sentences changed, or shown at another time.
2. LF-1 shown for a code outside the two, or a test on the message's prose to choose the words.
3. Words that name a row's place in the file, or promise that a filter or a new try will help.
4. A third wording, or a new class of failure.
5. A report raised at every failed tile.
6. The status bar's element given a live role.
7. A try-again button, or a change in what is asked for.
8. An engine text rendered as anything but plain text, or shown without the bound.
9. `onLoadFailed` or `lead` without its product caller.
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

The title stays true: the status bar still does not say why. The item needs a new paragraph on what the strip says, and §2.6's limits in a user's words: one report per code, and a row number that is not the file's. The advisor words it.

**Item 107:** nothing becomes untrue. One clause is worth adding: the strip now gives the code and the message for the map as well.
**Item 31:** true. **Item 56:** true; it speaks of refused requests and of the status bar. **Item 77:** true, the same kinds of report. **Item 114:** true and needed.

**The walkthrough** (`frontends/shell/MANUAL-WALKTHROUGH.md`). **Row T6 (c)** opens a file whose first row stops the look and says *"Record the code shown and the message verbatim."* Today neither is shown on the map. After this piece both are: the look asks for no area, so `engine.wkb` comes and `engine.no_covering_bbox` does not come first. Repair B makes the row true, and the row is not edited. **Row L6**, last bracket, says that the failure sentence cannot be reached on demand. That is already untrue on the base, because `broken-last-row.parquet` reaches it. It is a finding for the custodian, not this piece's change. **Rows AF2 and AF3** (baseline arm) stay true. One new Part, the next free one at the last main-in: open the broken file, read the strip, dismiss, open again.

**ADR-028.** No ruling of it changes. Repair A's appended note may say that a failed look is told in the log only. If the merged note says so, one dated sentence is appended, worded by the advisor. If not, no note is owed.

**`e2e/README.md`:** the entries of both suites. **`QUICKSTART.md`:** not read; the worker searches it for a sentence on failed loads.

## 11. Who shares its files

| Piece | Shared | Clash |
|---|---|---|
| Repair A | the session, `App.tsx`, its suite, item 113 | first; this piece builds on it |
| The covering fix's second half | the session (about 170 lines by its form), `App.tsx` (one member) | near in the session: options, sink, resets. Its own statement's failure is not a look or a tile and must not call `onLoadFailed` |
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

## 13. Amendments: none

---

**Files read** (in whole or in part). In `D:/wt/firstlook-a-1224`: `frontends/shell/src/` `App.tsx`, `styles.css`, `residency/candidateArmSession.ts`, `residency/residencyStatus.ts`, `streaming/` (`tileViewportStreamManager.ts`, `adapterWs.ts`, `wire.ts`, `transport.ts`, `liveTicketSet.ts`, `formatTerminalRefusal.ts`), `conditions/` (`conditions.ts`, `ConditionView.tsx`, `ProblemsTab.tsx`, `conditionsConstants.ts`, `conditions.test.ts`), `admission/formatRefusal.ts`, `project/shownText.ts`, `table/` (by search), `console/surfaceRegistry.ts` (by search), `App.streamFailure.test.tsx` and `App.conditions.test.tsx` (by search); `src-tauri/capabilities/default.json`; `e2e/failed-first-look.mjs`, `e2e/broken-row.mjs`, `e2e/README.md` (by search); `kernel/src/lib.rs`, `kernel/src/skp.rs`; `engine/src/stream.rs`, `wkb.rs`, `error.rs`; `protocol/data-plane/src/server.rs`, `pump.rs`, `adapter_ws.rs`; the end of ADR-028; walkthrough rows L6, AL1 and AF0 to AF6. In `D:/wt/read-main-58883263`: the architect's paper, repair A's form, the template, `docs/01`, `docs/09`, `governance/AUTONOMY.md` §21, the node, ADV-2026-12-24-14, -18, -31, -32, -33 and -35 (the last by search), walkthrough row T6, the forms of the covering half, several features, the larger map (draft) and the click piece (by search), the directive of 2026-12-17 (by search). In `D:/wt/klthree-1224/KNOWN-LIMITATIONS.md`: items 31, 56, 77, 107, 113, 114. Repair A's two build gates.

**Not read:** ADR-019 and ADR-020 in full; my answer (b) rests on the code and on `docs/09`'s account of them. ADR-010 in full; what I say of it rests on the code's own comments. `QUICKSTART.md`. The ledger. Any test file whole beyond those named.

**What I could not settle**

- Whether repair A's merged note on ADR-028 will say "in the log only", so whether one more dated sentence is owed.
- Whether any other app suite meets a failed load and so would now see a strip. The worker should search the suites' fixtures before the build.
- Whether a user can find the bad row well enough to filter it out. For `engine.wkb` the app names no id. LF-1's advice is true but may be hard to follow, and only a change in the engine would mend that.
- Whether an `engine.cancelled` end can reach the shell just before the session's end is told. I leave it untold by design; I did not prove that it happens.
- The filter's help for a feature too large to carry rests on reading alone.
- `isTileWhole` and the planner were read for §3; its line counts there are estimates.

**Size I estimate:** about 120 product lines, 330 unit-test lines and 80 lines in the app suites, in about twelve code and test files plus documents. The paper estimated 30 product lines and 140 test lines. The difference is the two wordings, the once-per-code rule and the lead's own line.

REPORT PATH: state/drafts/2026-12-24-a-failed-load-says-its-cause-the-form-an-architects-draft.md

No call was refused.

---

*Filed by the custodian as it arrived, (33265 bytes, sha256 2ba6743dbd25e4d79fa40bfca298a3806101284a7c5c7bd791fe351f6f7d3743). A draft made by reading alone, for the piece ADV-2026-12-24-18 item 2 orders after repair A stands. Both form gates read it apart from each other; no code before the advisor has ruled.*
