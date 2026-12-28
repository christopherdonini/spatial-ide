VERDICT: PASS WITH NOTES — covering P-B at 82ac49b3f, architect: beyond the approved piece 1; one answer to "is the view complete" yes; the statement runs beside a tile outside §2.9 no; ADR-028's note true no, J1 to J5 true yes; gaps of Decision 4 (b) complete yes; literal whole in one commit yes; untrue clauses 21; sights clear; gate line G not met; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes
Reviewed: cut/covering-unplaced-rows @ 82ac49b3fd410454d32e8b2d3887a4fb6fc03bcf

Paths are relative to the checkout at HEAD. "KL" is KNOWN-LIMITATIONS.md. Text in quotation marks is byte-copied; all else is paraphrase. No product code needs a change. What is open is words, and each correction is given whole.

**1. Beyond the approved piece**
- The product lines follow §2.1 to §2.6. One thing is not ordered: the log line `candidate-unplaced-rows-cancel-rejected` in `cancelUnplacedStream` (candidateArmSession.ts). It states a stream fact only. Harmless.
- §2.7, one by one:
  - `App.tsx`: one member only.
  - Tile manager: the one option `onBeforeTileIssue` and its one call.
  - First look and its limit, the frame, the eviction order, the cascade (`tileResidentSet.ts` is not in the range): unchanged.
  - The Table's statement, exports, bundles: not in the range.
  - Latch: only its sum changed.
  - Words of sentences shown today: unchanged.
  - Commands, `capabilities/`: unchanged.

**2. Who decides that a view is complete**
- `isFillComplete` needs the state `answered` and no lost row, beside the older conditions.
- `currentSettledState` reads not settled while the statement runs or is still to be asked for.
- `hasOutstandingWork` counts a running statement.
- `emitResidencyStatus` is the only sender. `residencyStatusText` replaces the complete sentence when a count or the limit fact stands.
- The canvas marks (`markTileComplete`, `markTilePartial`) and the manager's flags are inputs, not second answers. No reader answers from less than the others.
- These still hold: the sentence for the view shown, the moved-window note (`shownViewIsPlanned`), the failed first load, the failed load's cause (LB7), the Cancel inside the wait. Three sentences of older notes need narrowing (answer 5).

**3. The statement gives way**
- `beginIssue` calls the option before the ticket is asked for: from a plan, from `drainQueueIfRoom`, and after a refusal. The test "the owner is told before each tile's ticket is asked for, from a plan, from the queue and after a refusal" holds it; M33 was seen red.
- `askUnplacedRowsIfDue` returns while any tile is tracked, a look runs or is being minted, or a camera change waits.
- It runs beside a tile only as §2.9 names: for the time of its cancel, or of its ticket still being minted.
- A second owner stays possible: the session can compose it inside the one callback. The road is not closed.

**4. The leases**
- §2.9's sentences on the engine are true against `engine/src/pool.rs` (Stream 4, Admission 4) and the session's calls. The Table, an export and a publish each take a stream lease and can be refused in that time.
- One sentence is not done: "`kernel/README.md` takes the statement into its count of both classes." The README names the statement only in its module list. Words in answer 8.

**5. ADR-028, J1 to J5, ADR-034**
- The note at HEAD follows the fence of ADV-2026-12-23-35 item 4. Trigger, Holding, The share, What it costs a tile, Completeness, Consequences and Reopen: true.
- **A cut by the render budget:** true but for its last sentence, "In a view whose own tiles fill the budget it is cut again." When the latch is up at rest it is not asked for at all. Words: "Where the tiles of the view and the first look leave less room than these rows need up to their share, it is cut again after each such plan."
- **Earlier sentences now misleading, no note naming them.** Add: "**What it narrows.** In the note of 2026-12-24 on a failed first look: the failure sentence no longer needs a tile of that plan that failed; it also stands when this statement failed or was refused. In the same note, rows that no request for an area finds can still be missing under the complete sentence where a stored box is in order but does not enclose its row, or where a row is left out without a count; no longer where the box is missing, not finite or out of order. The note of 2026-12-25 on the cause of a failed load does not cover this statement: its cause is written to the session log alone. In the note of 2026-12-27 on a tile cut at the render budget, the reopen condition on a budget sentence at rest over a view that is whole is not met by this statement's own cut."
- **J1 to J5: each true at HEAD.**
  - J1: the cancel goes by the control plane and is not waited for.
  - J2: no tile is asked for before the giving way; a ticket given up starts no stream.
  - J3: one stream lease, none asked for beside a tile, which can outlast the cancel.
  - J4: the fifth caller of `cancelUnplacedRows`, sends no status, the attempt compared before and after the attach.
  - J5: the counting of Q3, kept by the script.
- **ADR-034, Note clause 5:** kept. No line claims every row with a count above zero or at the limit (test T1; S4, S5; E3).
- **Decision 4 (b)** is not kept in its letter in: the four endings, the known count hidden by a later Cancel, and the rows past the row limit. §5's list is complete. Rows left out uncounted (NULL, too short, empty point) are the Note's clause 3, not this exception.

**6. ADR-038's status line**
Untrue: "No reader of code 6 exists in the shell yet". Words from there to the end of that passage, true once this merges:
"The shell reads code 6 (`frontends/shell/src/streaming/wire.ts`) and asks for the statement since the piece `covering-shell-half-the-file-statements-rows-held-across-views-and-the-count-shown`. A tile asked for beside one running statement gave its first batch later, by more than the declared comparison allows, on two files of three (`kernel/RESULTS.md`). Whether a client lets the statement run beside tiles is the client's to settle and is not decided here; the shell asks only when no tile is tracked, and a plan that asks for a tile cancels the statement first."

**7. The wire**
- Both sides agree on ten bytes: code 6, the count as a big-endian u64, a flag of 0 or 1 (`completed_counted_payload` in data-plane `wire.rs`; `decode` in the shell's `wire.ts`). Any other length or flag is a decode failure. E3 reads a real frame.
- Request member: `unplaced_rows`, sent true only by `issueUnplacedRows`.
- Refusals: `engine.no_covering_bbox` gives `unavailable`; `engine.connections_exhausted` and any other gives `failed`; `skp.unplaced_rows_with_bbox` cannot arise, since the box is null.
- Literal: `skp/0.23` in `SKP_VERSION`, in the shell's types, in every fixture and test; main at a88f3613 has `skp/0.22`, so it is the next free number.
- It moved with its fixtures inside the one merge commit 71f3f5b30, by the worker's report of 2026-12-26 (145 changed lines in 28 files, each printed). I read the state at HEAD and that report, not the commit.
- **§8 item 8 of P-A's form, "The literal changed without every fixture in the same commit.": kept.**

**8. THE CLAUSE TABLES** (21 untrue; none is the human's wording. The advisor rules KL and the note. For the rest the worker applies these words with no re-gate and the PR body lists them.)

*KL 7:* true, but "and says which of the two (item 127)": both can stand. → "and says which of the two, or both (item 127)." (1)

*KL 90:*
- "the map also asks once, without an area, for the features": it asks again after a Cancel, a failure, a cut or giving way. → "the map also makes a request of its own, without an area, for the features" (2)
- "Nothing says that a feature was left out:" (unedited) → "On `main`, the status line says so where features with a missing or damaged stored box could not be read or were more than the map loads (item 127); otherwise nothing says that a feature was left out:" (3)
- Limits of item 127, and the export of the Current view: true.
- Not untrue but no longer whole: the sentence on the "up to 10,000 rows" should add "or by the request item 127 describes".

*KL 105, last sentence:* true (same filter path).

*KL 127:*

| Clause | Result |
|---|---|
| Title | true |
| "once the areas in view have loaded, the map asks once for the features" | untrue (areas may have failed; asked again) → "once loading the areas in view has ended, the map asks, in a request of its own, for the features" (4) |
| 100,000 read; 1,000,000 vertices | true |
| "beyond those its first load holds" | untrue (a tile may hold them too) → "beyond those the map already holds" (5) |
| Past a limit; narrower filter; not counted past the first limit | true |
| Never let go; stays cut; same first rows | true |
| When the count is not shown | true |
| "After a Cancel of later work a count already shown is not shown again until the map next comes to rest." | untrue: the map rests after the Cancel and shows none → "After a Cancel of later work, a count already shown is not shown again until you pan or zoom and the map has come to rest." (6) |
| "A map that you keep moving shows no count … and the request starts from its beginning each time." | untrue: a move that asks for no tile leaves it running, and once answered the count can stand → "Until this request has ended, a map that you keep moving shows no count and no sentence that all features are shown; each pan or zoom that loads an area stops the request, and it then starts from its beginning." (7) |
| Waits while filling is paused | true |
| Left out without a count | true |
| Sentences for rows outside the view; Cancel alone; failure; lost row; Zoom to layer | true |
| "all four of the map's connections" | untrue: the file's, shared with the Table and exports → "all four connections that the file has for loading" (8) |
| "Shown by tests and by the app on small files on Windows" | too wide: row limit, share, refusal and Cancel of the statement have no suite → "Shown by tests, and in part by the app on small files, on Windows" (9) |

It says each thing §9 lists.

*KL 107 (no draft exists):* its title's rule, that a row that cannot be read stops the load, is no longer true of this request. Add: "On `main`, the map's request of item 127 does not stop at such a row: it counts it, or leaves it out without a count, and goes on."

*KL 31 (the human's).* The piece bears on:
- its title, and the sentence that the stream stops at that row with `engine.wkb`;
- the empty point and the short geometry, each said to stop the stream by name;
- "Nothing is skipped and no row is counted as unread: the stream ends at that row.";
- the sentence on a null geometry.

None of these holds for the new request: it counts the row, or leaves it out uncounted, and goes on. For every other stream they stay true.

*KL 56 (the human's, with the advisor's clauses).* The piece bears on:
- the count of the map's streams, "so up to four": it does not name the new request;
- "For the first look, the code is shown by name. For a tile of the map it is not shown": nothing is said of the new request, whose code goes to the session log alone while the bar says that part of the view failed to load;
- who can be refused: also the Table, an export or an Apply, while a stopped request still holds its connection.

The rest stays true.

*Walkthrough:* AQ1, AQ2, AQ4, AQ5 true. AQ3: see 8.7. (10)

*kernel/README.md:* the module list is true. "The same shape, for the admission class":
- "chosen so that the shell's three concurrent … cannot collide at this class." → "chosen so that the shell's three concurrent tile-keyed `viewport_query` admissions plus one more viewport query, the first look or the request for the unplaced rows, `3 + 1 = 4`, fit at this class. A request given up while its ticket was still being minted can hold its lease a moment longer, beside three tiles and a new first look: in that moment this class can refuse." (11)
- "the **composition** claim that follows — that in the shipped shell this class therefore never refuses, so a per-tile filter admission is never lost to a lease — is stated only here." → "the **composition** claim that follows — that outside such a moment the map's own requests do not exhaust this class — is stated only here." (12)
- Add for streams: "The request for the unplaced rows holds one of the four stream leases and is asked for only when no tile is tracked. After a plan has cancelled it, it can hold that lease beside the plan's three tiles until its producer has seen the cancel."
- This case needs timing inside a round trip, so it does not block.

*README of the suites:* true, its list of what it does not prove included.

*Doc comments, untrue at HEAD:*
- `standingWithinBudgetComplete`: add "or `candidate-over-budget` for a cut of the unplaced rows alone, with the latch down"; and "(over-budget" becomes "(over-budget with the latch up". (13)
- `candidate-over-budget`, `settled` (residencyStatus.ts): "always paired with `overBudget === true`" → "paired with `overBudget === true`, or with a cut of the unplaced rows by the render budget while the latch is down". (14)
- `hasCoveringFailure`: "`true` iff a covering-tile stream has terminated" → "`true` iff the request for the unplaced rows failed or was refused, or a covering-tile stream has terminated"; "recorded by `manager`'s own `onTerminal` callback alone" is true of the set and stays. (15)
- `hasOutstandingWork`: add "or the request for the unplaced rows is running, its ticket's minting included". (16)
- `notifySessionEnded`: "`public` with one product caller, named: `candidateArmSession.ts`'s untiled `onTerminal`." → "`public` with one product caller, `candidateArmSession.ts`, in its untiled `onTerminal` and in the refusal and the terminal of `issueUnplacedRows`." (17)
- The `onSessionEnded` comment: "the three places" → "the places", and add "and the refusal or the terminal of the request for the unplaced rows". "all three" → "all of them". (18)
- `UNPLACED_ROWS_TILE_KEY`: "asks for them once, after a plan's tiles." → "asks for them after a plan's tiles, at most once a plan." (19)
- `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`: add "A fourth cause: the file has no box column that can be asked for the unplaced rows, or a row of them was lost." (20)

The 21st is the clause of ADR-028's note (answer 5).

**9. The list for the human.** `<n>` is the features held, `<u>` the count; for one row the count sentence reads "1 row could not be read and is not drawn."

COUNT = `<u> rows could not be read and are not drawn.` LIMIT = `More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.`

Each line ends with COUNT, or LIMIT, or COUNT then LIMIT:
1. `Filling has finished for this view. <n> features loaded, including any outside the view. <u> rows could not be read and are not drawn.`
2. `Showing <n> features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. <u> rows could not be read and are not drawn.`
3. `Showing <n> features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom. <u> rows could not be read and are not drawn.`
4. `Showing <n> features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling has finished for this view — the render budget is full; pan or zoom to see other areas. <u> rows could not be read and are not drawn.`
5. `Filling has finished for this view, but part of this view failed to load; pan or zoom to retry. <u> rows could not be read and are not drawn.`
6. `Filling has finished for this view — some areas were not loaded; pan or zoom to load them. <u> rows could not be read and are not drawn.`

After a Cancel of the statement alone (every tile was loaded): `Filling stopped — showing <n> features already loaded; the rest of this view was not loaded.`

The four endings with the count lost:
- Cut by the render budget: line 4 without COUNT or LIMIT.
- Cancel: the "Filling stopped" line.
- Failure: line 5 without COUNT or LIMIT.
- A plan that asks for a tile: no new sentence; the standing one is withdrawn until the request has ended again.

A count already known, then a later Cancel: the "Filling stopped" line, without the count, until the next plan has come to rest.

Also in that draft: rows past the row limit are neither refused nor counted; items 31 and 56; the question of ADV-2026-12-24-54; the stop met (8.4) as an item of its own.

**10. The statement's failure, the tests, the counter**
- Screen: line 5 without facts. The cause is not told on the strip or in Problems; it is in the session log only (`candidate-unplaced-rows-refused`, `-terminal`).
- LB7 is there: "LB7: a statement that starts and fails makes no call of onLoadFailed", its mutation recorded red.
- **The two tests past their limit:** the piece adds 4 source files to somewhat over 200, about two parts in a hundred by the figure of ADV-2026-12-27-46. An amount of that size does not by itself explain a run past 5,000 ms. The record has no times of the whole runs at the base and at the head, so from the record **I cannot say**. One whole run had both past the limit, both passed alone, and the later whole runs were green (1,995 and 1,999 tests).
- **The counter:** each part of the custodian's reading is true, and the lines stand the same at PBASE. Nothing a user is shown and no decision of the product reads it; its readers are the instrument, the test hook and three scripts. This piece does not change how often it happens.
- Scripts that wait for zero: `layout.mjs`, `residency-harness.mjs`, `unplaced-rows-timing.mjs`. A search for an Apply or a filter hook in the first two finds none. The third applies a filter in Q5 and leaves the counter out there. So none waits for it to be zero after an Apply.
- The tester's stuck reading at the base (10 in flight or queued) had no Apply. Its cause is not known.

**11. What a user can still take wrongly**
- "features loaded" now includes rows far from the view.
- "pan or zoom to retry" suggests that a retry helps; with a NULL id it fails each time.
- "a narrower filter may load them" is no promise where the filter still passes a limit.
- Squares can appear well after the areas, with no word that they were late.

**The gap I would not accept for long:** the statement's failure tells no cause on the strip, while each plan reads the file again. It does not hold up this merge. It should have a node: tell the cause the way a tile's is told, and stop asking again after a failure that cannot change.

**12. What else became untrue**
ADR-038's status line; the ADR-028 sentences of answer 5; KL 90's unedited sentence and KL 107; `kernel/README.md`; the comments of answer 8. `SKP-V0.md`'s changed line is true. No untrue plan node found, by search only.

**13. §8 and gate line G**
- Sights 1 to 12 and 14: clear, each.
- On 7: two values changed by Amendment 6, stronger and not weaker.
- On 8: the status strings equal their fence; items 31 and 56 untouched.
- Sight 13: clear while the pull request stays draft; §9's last list is not yet met.
- **GATE LINE G: not met, in one part.**
  - Met: the rows are left out of the sum where it is built (`protectedVertices` over the resident keys without `UNPLACED_ROWS_TILE_KEY`) and where it is traced or described (`WorkingCanvas.tsx`, `limits.ts`, `renderTrace.ts`). They stay protected and take room. S21 holds it; M40 was seen red ("T is asked for a third time: expected 2 to be 3").
  - Not met: ADR-028's note does not name the note of the repair and does not say it. By ADV-2026-12-27-10 item 6 that sentence waited for these gates.
- **The sentence:** "**The latch.** The note of 2026-12-27 whose heading begins \"a tile cut at the render budget sets the latch at a plan only while the tiles that plan protects hold the declared part of the budget\" compares a sum of what the plan protects. These rows are left out of that sum: they are protected and take room, but their vertices never keep the over-budget latch up, and they are never let go to make room for a cut tile."

**14. The pieces beside it**
- **Larger map:** a change of size must count as a camera change (ADV-2026-12-24-35 item 6), or its tiles start without the attempt being renewed; KL 127's "pan or zoom" then needs its words too.
- **Geometry with no shape:** KL 127's "left out without a count", KL 31 and ADR-034's Note clause 3 change together.
- **Several features under the pointer:** rows under the reserved key are picked too; a loop over grid cells alone would miss them.
- **Types and units:** its literal becomes `skp/0.24` after this merge; two equal lines would merge cleanly and be wrong.
- **The page cancels a stream:** it edits `startStream` and the look beside `issueUnplacedRows`; the table's row for this request must match the code after the merge.

**Pull request 511's term:** behind the look's key, true (`lookRowsLetGo` only for `INITIAL_TILE_KEY`). `overBudget` still means a row not held was cut for the render budget, true (`ingestTileBatch` judges what is offered after the share; `overTileLimit` is separate). The first look never gets a share, true (`tileVertexLimit` is passed only for `UNPLACED_ROWS_TILE_KEY`).

**The waits. I read every one: 18 waits in 17 tests of two files**, that is the sixteen and one "not complete" sibling.
- `candidateArmSession.refusal.test.ts`: SR-A4; SR-A-control.
- `candidateArmSession.test.ts` (titles shortened): keeps every relinquish-cancelled tile incomplete; plan1 issues A+B; the reopening case; relinquished is never settled; M1 over-budget with no headroom; cancelPendingViewportChange; a GENUINE untiled failure (two waits); an orphaned previous-generation; the zero-row terminal; a terminal that DID deliver a batch; a failed terminal marks nothing; U-FL2 (g); U-FL3; U-FL5; U-FL6.
- Each is the same helper `flush`, one fixed flush of work already pending. None is a retry, moves a timer further or answers the statement; the shared default answers it, from its ten bytes through the real decoder.
- No assertion changed, went or moved, but for the two tests below. No set-up was changed to avoid the statement.

**Amendment 6, by name**
- "a GENUINE untiled failure": the first reading goes from true to false, because the statement is still owed and §2.5 makes the fill not complete until it is answered. The others stay true behind waits. It still proves that a failed look alone does not keep a view from completing.
- "an orphaned previous-generation": two readings go from true to false, because a look runs and the statement has not been answered; a third, true, is added after both end. It still proves that the late terminal changes nothing.
- Nothing a user is shown changes, the status line among them: `currentSettledState` was already not settled while a look ran.
- No ADR, form or limitation I read says that the fill reads complete while a look runs.
- The added third reading was not itself seen red under its mutation, which stopped at the log check before it.

**15. The three rules**
- Operations name their records: no operation and no button is touched.
- Scrolling changes no closed control: only the status text changes, from work a pan already starts.
- Opening a tool moves no map: no tool opens, and late rows never start the automatic fit.

**16. Posture**
Posture (a): changes nothing. No network, grant, credential, file write or predicate rule of docs/09 is touched.
Posture (b): changes nothing. The request redeems the same single-use ticket on the same socket, with the same token and origin; the range touches no admission code.
Posture (c): changes. One member of a request that the page already makes is now also sent as true. No command, no capability.

The four terms of ADV-2026-12-22-13:
- No command is added or removed: holds.
- No file under `capabilities/` is changed: holds.
- The member reaches only rows of a file already open, under the same filter checks: holds.
- Nothing changes in who may connect to the data channel or how a consumer is admitted: holds.

## CHECK 8

**8.1** The piece has no part in the failed first connection, nor in the producer left active after it: the statement is asked for only once the look has ended. It adds one more stream of the same kind. When its own connection fails, the sink's terminal sets `failed` and sends no cancel, so its producer can stay active, as any stream's can. The repair form covers it: its §2.1 cancels at the one place in `startStream`, and its §2.3 table has a row for `issueUnplacedRows`.

**8.3** Yes. `frontends/shell/RESULTS.md` gives a load reading for each cell and its conditions. Each of the 16 agrees with the tester's report (6.9 to 8.1, none above 25). The asks that did not pass before cells 3, 9 and 15 are only in the report. A small gap; no figure rests on them.

**8.4** The stop stands as met: 3465.6 against 3304.6 ms, 161.0 over a limit of 150. The figures are given and nothing is softened. I found no threshold, percentile rule or trial changed after them. "The script's p95 of 20 is the longest trial" is disclosed; on the 19th value the stop is met too (183.5 ms), which stands in the tester's report alone. The further readings stand beside, not in place: "They decide nothing and replace nothing: that stop stands". That the base alone moved by more than the stop is said and true (3304.6 to 4088.3 ms over four cells). It shows spread and does not clear the head; the file does not claim that it does.

**8.5** No run of the app and no suite shows the giving way. Each claim that rests on it, and what carries it:
- §2.5 and §8 item 3, the cancel comes first: the test "a plan that asks for a tile cancels the running statement first, and the statement is asked again once the tiles have ended"; M33, M34, M36, M38, M39 red.
- §2.5, a plan without a tile leaves it alone: its own test, M35 red.
- §2.9, a tile refused after it: "a tile refused for want of a connection after the statement gave way reads as areas not loaded and is asked for again at the next plan", M37 red.
- §2.9, §5 and KL 127, the lease held after the cancel and who can be refused then: the reading of the code, and P-A's engine figures for the lease alone. No run.
- §5 and KL 127, the count lost and the start from the beginning: the first test above, and the code.
- ADR-028's note, "What it costs a tile": the same tests.
- §9: no claim of its own beyond the caller of the option, which is `candidateArmSession.ts`.
- The walkthrough: claims none.
- P5: undecided, and said so.

**8.6** Z18 to Z22 are each kept by the script (place, rest, the counting of Q2, the limit line without a p50 or p95, the end at a third failed first) and by the results file. I found no sentence at HEAD that Amendment 7 made untrue. One line of the form is unmet by the runs, not by the amendment: §9's "both timed series are recorded, with no stop met". The closing amendment must say so (ADV-2026-12-28-06 item 3).

**8.7** Row AQ3:
- The step, and "each square under the pointer reads its id, before and after": true.
- "a gap in the block": untrue as a finding. The squares are 8 m wide at 10 m spacing, so gaps are ordinary. → "**The finding:** a square missing from the block's rows, or squares gone after you come back."
- The drafted sentences: answer 8.

## FINDINGS (none blocks)
- **F1, Correctness (words):** ADR-028's note: the latch sentence, one untrue clause, "What it narrows". Before the merge; the advisor rules.
- **F2, Correctness (words):** ADR-038's status line. Before the merge; the advisor rules.
- **F3, Correctness (words):** KL 7, 90, 107, 127. Drafts the advisor rules before the merge request; words given.
- **F4, Correctness (words):** `kernel/README.md` claims that the class never refuses; §2.9's order is not done. Words given.
- **F5, Documentation:** eight doc comments. Words given.
- **F6, Documentation:** AQ3.
- **F7, Documentation:** `RESULTS.md` cites ADV-2026-12-28-09, which is not on main at a88f3613. It must be there before the merge.
- **F8, Evidence (declared):** the giving way has no run; units and code carry it.
- **F9, Architecture:** the failure without a cause, read again at each plan (answer 11). A node, not this piece.
- **F10, Documentation:** the closing amendment owes the stop met, the overruns of §7 as class 8, the load condition, the 44 trials with P5 undecided, and the product callers by line.

**TO THE ADVISOR:** F1 (three texts), F2, F3; the sentence of gate line G; the two tests past their limit, where the record cannot say; F9's node. **To the human, in the one draft:** answer 9; items 31 and 56; Decision 4 (b); the geometry with no shape; the stop met.

**CI:** by a/ci-parent.txt, the runs exist at 4a6ce6875 and ended in success, but one macOS job ended cancelled. I did not see the rows of HEAD. A macOS run is owed at the head that merges.

**READ**
- Whole: `candidateArmSession.ts`, `unplacedRows.ts`, `residencyStatus.ts`, ADR-038, docs/09; the form's §2.6 to §2.11, §5, §7 to §9 and Amendments 3 to 7; check-8b, numstat, log, ci-parent, the suites' report; the changed sections of RESULTS and the README of the suites; both scripts.
- In part: the tile manager; diff.txt (product, scripts, S18 to S21); ADR-028's notes of 2026-12-24 to 2026-12-27 and this one; ADR-034 Decision 4 and its Note; KL 7, 31, 56, 90, 105, 107, 127; `kernel/README.md`; P-A's form; the repair form; the timed report; the rulings cited here.
- **Not read:** the form's Amendments 1 and 2; ADR-019 and ADR-020 beyond headings and single lines; ADR-010; most bodies of S1 to S17 (titles and recorded mutations only); the generators' code; the rulings ADV-2026-12-22-21, -35, -40, -42 and ADV-2026-12-24-32, -51, -53; branch-against-main-at-pbase.txt beyond its file list.
- I ran nothing. Every "seen red" is from the record.

REPORT PATH: state/consults/gates/2026-12-28-covering-piece-p-b-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
