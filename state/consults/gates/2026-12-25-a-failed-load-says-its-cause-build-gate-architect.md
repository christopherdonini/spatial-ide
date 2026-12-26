VERDICT: PASS WITH NOTES — a failed load says its cause at 0158ad4ac, architect: beyond the approved piece nothing; ends of a look or a tile told as section 2.5 says 15 of 15; orders that bring a dismissed report back or show it for the wrong open 0; untrue clauses: LF-1 0, LF-2 0; the covering half in the base no; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/a-failed-load-says-its-cause @ 0158ad4acb3630fe78bbda0afb99da24b52f401d, against 07860fe936e7cb0fbf2bc6988612a9e394becf56. By reading alone; I ran nothing. In the three verdicts of AUTONOMY §22: Correctness pass, Evidence pass (the runs are the reviewer's to repeat), Documentation six findings, each due before the merge. The one that matters most is D-1: this piece makes a walkthrough row impossible to follow, and the form did not foresee it.

## 1. What the range changes beyond the approved piece

Nothing. The six product files against section 2.2:

| File | As built | Ordered by |
|---|---|---|
| `residency/loadFailure.ts` (new) | `FAILED_KINDS`, a positive list of four; `reportableLoadFailure`; `loadFailureLead` over `ROW_CODES`, two codes; the two sentences | item 1 |
| `residency/candidateArmSession.ts` | `onLoadFailed?`; `toldLoadFailures`; `tellLoadFailure`; two calls (the look's sink, the manager's `onTerminal`), each after its log line; the set cleared in `reissueUnrestricted`; comments | items 2 and 6 |
| `App.tsx` | the raise in `onLoadFailed`; `ownerClear` on `query-issued`, after the open's guard; the import | item 3 |
| `conditions/conditions.ts` | `stream-terminal` gains `owner-cleared`; `lead?` | item 4 |
| `conditions/ConditionView.tsx` | `lead` on its own line before the code; no class | item 5 |
| `project/shownText.ts` | a comment names the new caller | item 6 |

No string changed but the two new ones. No command, field, permission, wire or literal. No change in what is asked for or when: neither call site touches the planner, `isTileWhole` or any request. No engine, kernel or protocol file is in the range. Size: product 95 lines (170 at most), e2e 53 (120), fourteen files (fifteen). Unit tests are 823, over 800; see D-2.

## 2. Sections 2.1 and 2.5 at HEAD

Section 2.1. Look: `onTerminal` in `issueUntiledQuery` calls `tellLoadFailure` when `wasCurrent`. Tile: the manager's `onTerminal` calls it always. Table and pick: untouched. A tile refused before its stream starts: `logMintRefused`, untouched.

| # | End | What the user is told now | As the form says |
|---|---|---|---|
| 1 | `engine.wkb` | LF-1, code, message | yes |
| 2 | `engine.feature_too_large` | LF-1, code, message | yes |
| 3 | `engine.encoding_mismatch` | LF-2, code, message | yes |
| 4 | `engine.query` | LF-2, code, message | yes |
| 5 | `engine.arrow` | LF-2, code, message | yes |
| 6 | `engine.ceiling_exceeded` | LF-2, code, message | yes |
| 7 | `engine.source_changed`, `engine.source_coverage_lost` | no report; the session-ended block | yes |
| 8 | `engine.cancelled` | no report | yes |
| 9 | any other `engine.` code | LF-2, code, message | yes |
| 10 | `ProducerFailed` with no code | LF-2, `stream-failed`, message | yes |
| 11 | `TransportFailed` | the same | yes |
| 12 | `DecodeFailed` | the same | yes |
| 13 | `SinkPoisoned` | the same | yes |
| 14 | `Cancelled` | nothing new | yes |
| 15 | refused before a stream starts | unchanged | yes |

No end is told that should not be, and none is silent that the form says is told. What the form discloses holds: a second failure with a told code, and one raised while the 63 places are full, go to the log. A small fact: the session records a code as told before the App answers, so a report the store could not keep (item 79) is not offered again until a new first load. That agrees with item 79.

## 3. My own search in time

| Crossing | What happens | Bad order |
|---|---|---|
| New look | One synchronous turn: generation raised, tiles cancelled, set cleared, `query-issued`, `ownerClear`, then the request. A late end of the old look fails `wasCurrent`; tiles the app cancelled never reach `onTerminal` | none |
| Apply the kernel refuses | The report goes at the first `query-issued`. The look that restores the earlier filter clears again and tells its own failure if it fails | none |
| Cancel with no tile grid yet | The look keeps running; its failure is told | none |
| Cancel with a grid | `cancelUntiledStream` clears the handle first, so the look is not current; nothing is told | none |
| Dismiss | The condition goes and the set keeps the code. It returns only after `reissueUnrestricted` | none |
| Second open | `admittedDatasetRef` is written first; the App's guard stops an old session's `query-issued`; the store drops a raise of another generation | none |
| The session's end | A session-ended terminal gives `null`; the look and the tiles are cancelled in one turn. The report stays in Problems below the block | none |
| Only the App knows of the end | An Apply sends `query-issued`: the report goes, the block stands. Disclosed in section 2.2 | none |
| A pan between a new look's start and its request | Told as the new look's; true, disclosed in section 2.6 | none |

No order brings a dismissed report back with no new look, shows it for the wrong open, or removes it while it still speaks of the look now shown.

## 4. The seams of section 2.7

| Seam | Consumer as built | Product caller | Proof from the real shape |
|---|---|---|---|
| session to App | an optional callback of `CandidateArmSessionDeps`, as its neighbours are | `App.tsx`, `startCandidateArmSession` deps | AB1 to AB3 run the real session, manager, store and view; their terminals have the kernel's `<code>: <message>` shape (`terminal_detail_of`). E-B1 to E-B5 start from a real file, the real engine and the real wire |
| App to store | `ConditionsEvent`; `ownerClear` acts only where the route declares `owner-cleared` | `App.tsx` | AB3, E-B2 |
| store to view | `ConditionDisplay.lead`, read by `ShownDisplay` | `ConditionView`, in the strip and in `ProblemsTab` | V1, AB1, E-B1 |

No callback, option or exported item lands without a product caller. No interface is imagined.

## 5. The boundaries

- **Is the session ignorant of the strip?** Yes. It hands over a `FormattedRefusal` and imports nothing of `conditions/`. The App picks the route and the lead. Only two comments name the strip.
- **Is `owner-cleared` the right owner's end?** Yes. The route's owner is the stream; the event that ends the report is the session's own `query-issued`, sent when the stream's new life begins. The App only carries it, as it does for `viewport-refusal`.
- **The split** holds. docs/02: this is a client's view state; nothing goes into the kernel, engine or protocol. ADR-010 rule 7 asks that a failure be surfaced; this surfaces it. docs/01 principle 8 is served. The engine's text states the engine's fact and the shell's lead states the consequence, as the round 7 rule on operator-visible text asks.
- **The covering piece's second half:** not in the base. A search of `frontends/shell/src` and `protocol/` for `nplaced|CompletedCounted` gives no match. LB7 is not owed here.

What the covering branch must do when it takes this piece in:

1. In `candidateArmSession.loadFailed.test.ts`, test LB7: a statement that starts and fails makes no call of `onLoadFailed`. Mutation: `tellLoadFailure(terminal);` put into the terminal of `issueUnplacedRows()`.
2. In that sink, no call of `tellLoadFailure`; and beside it a comment: `// The statement's failure is not told through onLoadFailed: it is neither the first look nor a tile (LB7).`
3. In `reissueUnrestricted`, keep `toldLoadFailures.clear();` beside its own resets. In `CandidateArmSessionDeps`, keep `onLoadFailed?` beside `hasUsableCovering?`.
4. Nothing in `loadFailure.ts`: its new kind `CompletedCounted` is not in `FAILED_KINDS`, so it is never read as a failure.

By its form, a failed statement then shows the status bar's failed-load sentence with no cause on the screen; the cause stands in the log line `candidate-unplaced-rows-terminal`. The later build gates report that and the advisor rules.

## 6. The clause tables

### 6.1 LF-1

Neither sentence is the human's; both are the advisor's fences.

| Clause | Verdict | Symbol |
|---|---|---|
| "A load of the map’s data stopped" | true | `tellLoadFailure` runs only from a stream's end of a failed kind |
| "because a row it read cannot be loaded" | true | `push_wkb` or `binary_value` ends `produce` at the row; `flush` gives `FeatureTooLarge` only for a batch of one row |
| "Any load that reads this row stops in the same way" | true | the same bytes, encoding and limit; the decode has no state from other rows |
| "A filter that leaves this row out can let the rest load" | true | the filter is in the query, so such a row never reaches the decode; "can" covers another bad row |

By kind of row:

| Row | Where it stops | Clause 2 | Clause 3 | Clause 4 |
|---|---|---|---|---|
| cut short | `Reader::take` | true | true | true |
| a null geometry | `binary_value` | true | true: an area whose box test skips the row does not read it | true |
| another type | the type test of each builder | true | true for this open; the encoding is fixed at the open | true |
| a mark the engine does not read (SRID, Z, M) | the `EWKB_FLAGS` test | true | true | true |
| also read: no bytes, an unknown byte order, trailing bytes, an unclosed or short ring, a line under two positions, zero rings or parts, a NaN point | the builders | true | true | true |
| too large to carry (`engine.feature_too_large`) | `flush` | true | true, see below | true, by reading alone |

On the too-large feature: its size counts its geometry and the attribute columns the request carries (`attr_row_bytes`). Every load of the map and of the Table in one open carries the same columns (`projectionFor`), so clause 3 holds for them. An export carries other columns (item 59), so one could carry a feature that is too large only by its text. LF-1 says "load", not "export", so it stays true. The paragraph for item 113 must not say that an export stops there too.

The one exception, a file rewritten while a stream reads it, is inside one stream's time and is named in the comment on `tellLoadFailure`. It does not block (AUTONOMY §31).

**I sign LF-1, all four clauses, for `engine.wkb` and for `engine.feature_too_large`, against the code at 0158ad4acb3630fe78bbda0afb99da24b52f401d.**

### 6.2 LF-2

| Clause | Verdict | Symbol |
|---|---|---|
| "A load of the map’s data stopped." | true | as above |
| "The app could not tell whether trying again would help." | true | `loadFailureLead` reads the code alone; nothing in the shell reads the message for an answer |

Row by row: rows 3 to 6 and 9 of the table in answer 2, true (for `engine.encoding_mismatch` a reader of the code can tell, the app cannot, and the sentence speaks of the app); row 10, true (the text may name the limit of streams, the app does not read it); rows 11 to 13, true.

**I sign LF-2, both clauses, for every line of section 2.5 that shows it, against the code at the same commit.**

### 6.3 Item 113, sentence by sentence

| Sentence, by its place and sense (paraphrase) | With this piece |
|---|---|
| title: the status bar does not say why | true |
| paragraph 1, when the first load runs | true |
| paragraph 1, the bar gives no cause and neither the strip nor Problems lists the failure | **untrue** in its second half |
| paragraph 1, only for a changed or unwatched file does the strip speak | **untrue** in "Only" |
| paragraph 1, the cause is written to the session log | true |
| paragraph 1, the Table can show a code and a message | true, no longer the one place |
| bullet 1, reopen the file | true |
| bullet 2, the project sentence | true |
| bullet 3, after a pan the bar speaks of the areas in view | true |
| bullet 3, all areas loaded: the failed first load is told only in the session log | **untrue** |
| bullet 3, the Console shows that a line was written | true |
| bullet 4, Cancel | true of the status bar |
| bullet 5, the app ends the session | true |
| last paragraph, how it was found | true as history |

Three sentences fall. Replacement for paragraph 1 from its second sentence on:

> If it starts and then fails, the status bar in most cases says so, but it gives no cause. The attention strip above the map gives it: a sentence, a code, and the message that came with the failure. Problems lists the same report (item 77). A load of one area of the map that fails is told in the same way.
>
> - *"A load of the map’s data stopped, because a row it read cannot be loaded. Any load that reads this row stops in the same way. A filter that leaves this row out can let the rest load."* This is shown where one row is the cause (items 31 and 107).
> - *"A load of the map’s data stopped. The app could not tell whether trying again would help."* This is shown for every other failure. Where the failure came with no code, the code shown is `stream-failed`.
>
> The app gives one report for each code until a new first load starts. If you dismiss it and then pan to another row that cannot be read, only the status bar's sentence comes back. It advises you to pan or zoom, and that does not help with such a row. While an older report or an ended session stands in the strip, the new report stands in Problems alone (item 83). If the places in Problems are full, it is not kept (item 79). A report goes when you dismiss it, when a new first load starts, also one that is then refused, or when a file or a project is opened. Until then it stays, so it can stand beside *"Showing all features in view"* after a later load has worked. The app does not say where in the file the row is: for a row with no geometry the message gives a number, and that number is not the row's place in the file (item 31). The message can hold the file's path, a part of your filter or a value from the file. When the load fails because the file changed or can no longer be watched, the app ends the session, and the attention strip says that instead (items 23 and 57). The cause is also written to the session log.

Clause check: strip, code, message: `ConditionView`, `ShownDisplay`. An area's load: the manager's `onTerminal`. The two sentences and their classes: `loadFailureLead`. `stream-failed`: `formatTerminalRefusal`. One per code: `toldLoadFailures`. Order in the strip: `ordered`. Not kept: `raise`. The three ends: `CONDITION_ROUTES`, with `ownerClear` sent before the request. The number: `binary_value`, the row inside one chunk. The message's content: `EngineError::Query` holds the database's text whole.

Bullet 3, for *"and a first load that failed is then told only in the session log"*:

> and a first load that failed is then told in the attention strip or in Problems, until its report goes

Bullet 4, one sentence to add at its end:

> If the load then fails, the attention strip says so.

It is true because no grid stands during the first load after an open, so Cancel leaves the look running and current.

### 6.4 Item 107 and the others

**Item 107:** nothing becomes untrue. The clause worth adding, after the sentence that ends "when the same row stops it again.":

> The attention strip or Problems gives the code and the message of such a stop, once for each code until a new first load starts (item 113).

| Item | Still true | Why |
|---|---|---|
| 31 | yes | the engine is untouched; the chunk's row number is as it says |
| 56 | yes | it speaks of refused requests and of the status bar; a refused tile still goes to the log alone |
| 77 | yes | the same route and the same list; the status bar's items are still not listed |
| 79 | yes | the same cap and count |
| 83 | yes | the report is a refusal; the order is unchanged. Its sentence on a save's lines now applies more often, see D-1 |
| 114 | yes | no live region changed but the strip's own; it says to rely on none |

### 6.5 The note owed at ADR-028

The sentence that becomes untrue, in the note on a failed first look, under "What is left" (paraphrase): once a plan has run, or after a Cancel, a failed first look is told only in the session log, and the Console shows no more than that a line was written. The sentence after it, on rows no area request finds, stays true. The note is not edited. A proposal for the advisor, three lines, dated at its commit:

> ## Appended note, 2026-12-25 (the advisor's ruling under the delegation of 2026-11-13): the cause of a failed load is told on the screen
>
> > **Trigger.** The note above says that, once a plan has run or after a Cancel, a failed first look is told only in the session log. The piece of the form `governance/forms/frontends/A-FAILED-LOAD-SAYS-ITS-CAUSE-FULL-PREREGISTRATION.md` changes that. **What changes.** When the stream of a first look or of a tile started and then failed, and the app did not cancel it and the session did not end, the app raises a report in the attention strip and in Problems: a sentence, the code and the message, once for each code until a new first look begins. It does so before a plan, after one, and after a Cancel that left the look running. The report goes when it is dismissed, when a new first look begins, or at the next open. **What does not.** This ADR's persistent status, its sentences and when each shows are unchanged. So are the latch, the protection, the cover, the accounting of the tiles, the requests and the log lines. **What is left.** The cause of a later failure with a code already told, and of a tile refused before its stream starts, is told only in the session log. A report speaks of a load and not of the view shown, so it can stand beside the complete sentence. **Consequences.** ADR-006: a message of the view, nothing to undo; no wire change; no performance claim. **Reopen.** A report that comes back after it was dismissed with no new first look, or one shown for another open, reopens this as a defect.

### 6.6 The walkthrough

Rows on record:

- **T6 (c):** true, and for the first time it can be done. The look asks for no area, so `engine.wkb` comes and `engine.no_covering_bbox` does not come first.
- **L6:** true. Its last bracket already names the file that brings the sentence, so the form's remark on it is settled at HEAD.
- **AF2, AF3:** true. They run the baseline arm, whose raise and text are untouched.
- **AF3a:** true; nothing fails there but the session.
- **AN5:** true; it waits for `engine.source_changed`.
- **AN3: untrue with this piece.** See D-1.

The new Part. "AO" stands for the next free letter at the last main-in.

> ## Part AO — why a load of the map stopped: the report in the attention strip and in Problems, Dismiss, a new first load, and another try over the same row (a-failed-load-says-its-cause)
>
> This Part is the Operator gate of `governance/forms/frontends/A-FAILED-LOAD-SAYS-ITS-CAUSE-FULL-PREREGISTRATION.md` §10, with a blank result log. **No duration appears in the rows or expected outcomes** (`docs/08_Testing.md`; ADR-018). The two sentences of the report are the advisor's, not the human's, and wait for the human's sight. This Part is run on Windows.
>
> **Before AO1:** read the form's section 13, the last amendment first, and record its number below. Make the two files once: `cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures generate_the_broken -- --ignored --nocapture`. They land in `C:\dev\spatial-ide\target\fixtures\manual-walkthrough\`, outside any user's own folders. `broken-first-row.parquet` holds 5,000 points, the first cut short. `broken-last-row.parquet` holds 50,001 points, the last cut short. Do not copy them into a folder of your own: a message in the strip can hold a file's path, and a log that holds such a path is not committed.
>
> | # | Step | Expected outcome |
> |---|---|---|
> | AO1 | Click **Open GeoParquet…** and select `broken-first-row.parquet`. Read the attention strip, then the status bar. Press Ctrl+J and open the **Problems** tab. | **Watch:** nothing is drawn. The strip shows one report: "A load of the map’s data stopped, because a row it read cannot be loaded. Any load that reads this row stops in the same way. A filter that leaves this row out can let the rest load.", then the code `engine.wkb`, then a message that begins `wkb: truncated`, and a **Dismiss** button. The status bar reads "The map couldn’t load data from this file. Reopen the file to try again." Problems lists one row, `Shown above in the attention strip.` **The finding:** no report, or more than one. |
> | AO2 | Click **Dismiss** in the strip. | **Watch:** the report goes from the strip, Problems reads `No problems for the dataset on the map.`, and the status bar's sentence still stands. **The finding:** the report comes back by itself. |
> | AO3 | Open the same file again. | **Watch:** the report of AO1 is there again, with no line that begins `Raised`. |
> | AO4 | Type `id > 0` in the Filter section and press Apply. When the map is still, press Clear. | **Watch:** after Apply the points are drawn and the strip is empty. After Clear the report is there again. |
> | AO5 | Open `broken-last-row.parquet` and wait until the status bar reads "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." Read the strip. Click **Dismiss**. Then pan a little, so that the middle of the points stays in view, and wait until the map is still. | **Watch:** before the pan the strip shows the report of AO1 once. After the pan the status bar's sentence is there again and the strip stays empty. This is the limit KNOWN-LIMITATIONS item 113 gives. **The finding:** the report comes back after the pan. |
>
> ## Result log
>
> Fill in after running Part AO. Put each answer under its line as whole fenced lines.
>
> - **Date run:**
> - **Run by:**
> - **Build/commit:**
> - **Last amendment read (its number):**
> - **AO1 (the report, verbatim; the status bar; the rows Problems listed):**
> - **AO2:**
> - **AO3:**
> - **AO4:**
> - **AO5 (the strip before and after the pan; the status bar after it):**
> - **The two sentences: the wording you want in the place of either, or "keep":**

### 6.7 Anything else that becomes untrue

Searches at HEAD:
- `KNOWN-LIMITATIONS.md` for `session log|attention strip|Problems|failed to load|could not be loaded|no cause|say why|stops the stream`: the three sentences of item 113, no other item.
- `docs/` for `session log|failed to load|say why|gives no cause|attention strip|stream-terminal|failed load` and near forms: the one sentence of ADR-028.
- The walkthrough for `attention strip|more in Problems|No problems for` and for `failed to load|banner|engine\.wkb|couldn.t load`: AN3 alone.
- `QUICKSTART.md`, `README.md` and `e2e/README.md` for the same words: none untrue.

## 7. Section 8, the sights

1. Status sentences: clear; neither `residencyStatus.ts` nor an emit is in the range.
2. LF-1 for two codes only, no reading of prose: clear.
3. No row's place, no promise: clear.
4. Two wordings: clear.
5. Not raised at every failed tile: clear.
6. The status bar's element: clear, untouched.
7. No new button, no change of request: clear.
8. Plain text and bounded: clear; React text through `shownRefusal`.
9. Product callers, and only the look and the tile call: clear.
10. No placeholder mark removed: clear; no engine file is in the range.

## 8. The human's three rules of 2026-12-17

- **An operation says its records beside its button:** not touched. No operation and no button is added.
- **Scrolling never changes a control that is not open:** not touched. A wheel zoom may start a load that fails and so bring a message; no control's value changes.
- **Opening a tool never moves the map:** not touched. The strip takes height when a load reports, not when a tool is opened.

## 9. Posture

Posture (a): changes nothing. No grant, socket or rule of docs/09 is read or altered.
Posture (b): changes nothing. Tickets, tokens and the origin check are not touched. ADR-019 is Proposed and ADR-020 Accepted by their status lines; the shell reads an end frame it already received.
Posture (c): changes nothing. No new command, no new call, no file of `capabilities/`.

What text can now reach the screen: the engine's own message for a failed load of the map. Most are numbers and type names. For `engine.query` it is the database's text, which can hold the file's path, a part of the query with the user's filter, or a value from the file. Before, it stood only in the session log; the Table already shows text of this kind. The person at the window sees it, and anyone given a picture of it. A screen reader may speak it, since the strip's copy is an alert. `shownRefusal` replaces control and direction characters and cuts long text; React draws it as text. It is not sent, not saved in a project, and it leads to no call.

## Findings

None blocks. None is Correctness, Evidence or Architecture. All six are Documentation, and D-1 to D-5 are due before the merge.

- **D-1. Walkthrough row AN3 cannot be followed on this build.** `frontends/shell/MANUAL-WALKTHROUGH.md`, Part AN. AN2 ends with a Clear whose load fails, so the new report stands in the strip. AN3 then waits for the strip to show the saved line. In `CONDITION_ROUTES`, `stream-terminal` has urgency 2 and `save-notice` urgency 3, so the saved line stands in Problems alone (item 83). The operator waits for a line that never comes. Section 10 of the form names only AN5. The suite `failed-first-look.mjs` cannot show this: it saves through its hook. The row is not the human's wording. Replace *"When the strip shows the saved line, which begins `The project was saved.`, open"* with:

  > The strip still shows the report of the failed load, so the saved line is not in it. When the strip shows a button that ends in `more in Problems`, click it, and read in Problems the saved line, which begins `The project was saved.` Then open

  Check: the button is `attentionOthers`; one report alone gives no button, and the save's lines bring it.

- **D-2. An overrun of section 7 is not recorded.** The unit tests are 823 lines; section 7 says at most 800, stop at 1000. The form in main has Amendment 1 only. It needs a class 8 record in the closing amendment, with section 7 unedited (round 25, item 2).

- **D-3. The count of files.** The worker's report says 13; the count list has 14. The closing record and the pull request body must say 14.

- **D-4. A comment cites a rule that does not exist.** `candidateArmSession.ts`, the manager's `onTerminal`: "(ADR-010 rule 8)". ADR-010 has seven rules; the one on failures is rule 7. The base had the same slip, but this range rewrites the line. Whole words: `// which shows it on the strip and in Problems (ADR-010 rule 7).`

- **D-5. A comment is now incomplete.** Same file, the doc comment of `failedCoveringTerminals`: "the look's failure is told by its log line `candidate-untiled-terminal`". Whole words: "the look's failure is told by its log line `candidate-untiled-terminal` and, once for each code, to the App (`tellLoadFailure`)."

- **D-6. Two new tests have no recorded mutation that names them,** by the worker's own `verify-mutation` run (2 of 18): the second V1 test, on a refusal with no lead, and the LF-U1 test of the fenced bytes. The tool is in no workflow I searched. The pull request body says so in one line, or the reviewer observes one mutation for each. The worker's `verify-quotes` pass covered no quote, so it is no evidence.

## What goes to the advisor, in one place

1. Item 113: the replacement of paragraph 1 from its second sentence on, bullet 3's clause, bullet 4's added sentence (6.3).
2. Item 107: the one clause (6.4).
3. The note at ADR-028 (6.5).
4. The new Part (6.6), and AN3's changed step (D-1), which no ruling has named yet.
5. For a later ruling: whether the covering statement's own failure is told with its cause (answer 5).
6. For the record, nothing asked: dismissing any report makes the map larger, and item 110 says what the status bar can then say. This piece makes that a little more frequent.

## Files read

At HEAD, whole: the diff, the counts and the commit list; `loadFailure.ts`, `candidateArmSession.ts`, `conditions.ts`, `ConditionView.tsx`, `shownText.ts`, `formatTerminalRefusal.ts`, `liveTicketSet.ts`, `transport.ts`; `engine/src/wkb.rs`; docs/01, docs/02, docs/09. In part: `App.tsx` (the condition store, the opens, the Apply, the session's construction, the save, the strip); `tileViewportStreamManager.ts` (its second half); `engine/src/stream.rs` (`produce`, `flush`, `classify`, `column_u64`, `binary_value`); `engine/src/error.rs` and `kernel/src/skp.rs` (the messages and codes); the fixture generators; both e2e suites (headers and readings); `KNOWN-LIMITATIONS.md` (31, 56, 57, 67, 68, 77 to 83, 107, 110, 113, 114); the walkthrough (Parts T, AF, AM, AN, row L6); ADR-010 (rule 7), ADR-019 and ADR-020 (status). In main: the form, the ruling, both form gates, the covering form's sections 2.4 and 2.5 and its Amendment 3.

Not read: ADR-028's body above its notes of 2026-12-22, beyond a search; `adapterWs.ts` and the data plane's source beyond their ends by search; the rest of `App.tsx`. Not run: anything.

REPORT PATH: state/consults/gates/2026-12-25-a-failed-load-says-its-cause-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as it arrived, (29461 bytes, sha256 04f191ca75d9ce8032657c6cca9301247e507952bbc9e83da9d72e4c8f29b3e3). Its proposed texts go to the advisor together with the reviewer's.*
