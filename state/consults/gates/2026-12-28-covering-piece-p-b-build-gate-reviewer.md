VERDICT: PASS WITH NOTES — covering P-B at 82ac49b3f, reviewer: own bounds check FAIL (two ceilings passed as Amendment 4 foresaw, class 8; one line is my own expectation about a merge); strings equal yes; literal whole in one commit yes; §2 built as ordered yes; orders of events that leave the rows unasked or asked twice none; ways to a false complete sentence none; base as §4 says yes; mutations 41 of 41 as named; suites exit 0; untrue clauses 7; stops of the timed runs met Q2 on S; sights clear; gate line G met; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes
Branch and commit: cut/covering-unplaced-rows @ 82ac49b3fd410454d32e8b2d3887a4fb6fc03bcf

Paths without a root are relative to D:/wt/pa-build-1222. My outputs are in D:/wt-data/pb-bgate-1224/r. Text in quotation marks is byte-copied where I say "verbatim"; the rest is paraphrase.

## 1. Bounds
`node s-08-bounds.mjs`, exit 1 (r-08-bounds.log, 7182 bytes, sha256 c618e59d4e7c7b87…). An earlier file, s-06, crashed on a git command and gave no verdict.
- **Product:** 414 added plus removed, 14 files, ceiling 520. Rows 31 of 63, 73 of 88, 303 of 306; two further small files 5 and 2.
- **Tests:** 2,340 lines in 27 files, **over 2,200**. Rows: 1,079 of 730; 206 of 365; 173 of 265; 629 of 515; generators 253 of 110.
- **Documents:** 183 of 183, 7 files. RESULTS.md is 91 of 60 and the walkthrough 28 of 24.
- **Files:** 48, **over 46**. Amendment 4 foresaw 2,320 to 2,430 test lines and 51 files. The closing amendment must record these as class 8; §7 stays unedited.
- **Third failing line, a wrong expectation of mine:** the merge 855c08884 resolved `tileIngest.test.ts` by hand. It kept both halves and added two closing lines and a blank one. Benign.
- **Strings:** S1, S2a, S2b and S3 each stand once in `residencyStatus.ts`, equal byte for byte to their fences.
- **Untouched:** items 31 and 56, `tileResidentSet.ts` and the cascade, `capabilities/`, lockfiles, workflows, all Rust product code. `App.tsx` changed by its one member. `ignore` was added only on the three generators, and no `skip`.
- **What main brought into the range:** 99 files of its own, left out. Seven were changed by both sides: `limits.ts`, `tileIngest.test.ts`, `candidateArmSession.ts`, its `viewShown` test, KNOWN-LIMITATIONS, MANUAL-WALKTHROUGH, `kernel/README.md`.
- **The merges before PBASE:** two after P-A's last gate. 71f3f5b30 moved the literal. In 4667f654b only `SKP-V0.md` needed a hand, and it kept both notes. The earlier two needed nothing, or one block of `engine/README.md`.

## 2. The literal
`skp/0.23`. Main stood at `skp/0.22` at the last main-in, so it is the next free one. All of it moved in one commit, 71f3f5b30: both constants, `commands.rs`, `mod.rs`, `SKP-V0.md`, the twelve request fixtures, the three conformance files with their README, `fixtures.rs`, four shell tests, and the console suite with its README. What stays at older numbers is history, a recorded mutation, or main's own entries for 0.20 to 0.22. **§8 item 8 of P-A's form is kept.**

## 3. Product lines against §2.1 to §2.5
- **Ordered and there:** all.
- **Ordered and missing:** none.
- **There and not ordered,** none harmful:
  - `endRefusedLook` and `lookMintingGeneration`: a look refused at its mint or attach still leaves a rest at which the rows are asked for.
  - `fillProgressOwed`: withdraws the over-budget sentence when the ask starts.
  - the log event `candidate-unplaced-rows-cancel-rejected`.
  - trace and measuring calls.
  - a failed attach cancels its ticket.
- **Nits:** the give-way log says "its ticket was being minted" also when only the attach is pending. `selfCancelledUnplacedStreams` can keep one entry.

## 4. The races
**Read, and probed through the real session, manager and canvas.** Two probe files, each copied into the tree untracked, run in its hold, removed by its literal path.
- **First probe:** r-11-probe.log, exit 0, 35 passed. Lines in r-09-probe.txt, 10557 bytes, sha256 b326ab7246c930ba….
- **Second probe:** r-13-probe2.log, exit 0. I added it because the first one's random part seldom reached a running statement (9 ends in 4,200 events). Its line is in r-12-probe2.txt, 439 bytes, sha256 ea13e936959fb02d….

**The matrix.** Five moments (ticket being minted; attach pending; after the first batch; after the last batch; past the share) against five acts. All 25 gave: one cancel of the first statement; no stream started late; a late batch and terminal changed nothing; no false complete sentence; never two asks in one plan.

| Act | Calls in order | Line at that rest | Afterwards |
|---|---|---|---|
| a tile asked for, stream running | plan, cancel of the statement, tile tickets | nothing | asked again once the tiles ended |
| the same, ticket or attach pending | plan, tile tickets; the ticket is cancelled when it arrives | nothing | same |
| Cancel | cancel (on arrival, where pending) | "Filling stopped — …" | asked again after the next plan |
| new filter | same | nothing | asked again with the new filter |
| session's end, or stop | same | nothing | never asked again; the end is told once |

**Single orders:**
- Two camera changes in one tick: one plan, one ask. Two plans one after another: one ask.
- Two tickets out, the older arriving last: only the older is cancelled, the newer keeps its rows.
- Refused at the mint (test S8) or at the attach: the failure sentence, asked again at the next plan.
- Tile refused once: retried, then complete. Refused twice: "some areas were not loaded", and the statement is still asked.
- Look refused at its mint while a plan had ended: no ask during the mint, one after it.

**Random orders:** 150 seeds and 4,200 events, 71 of them ending with no frame; then 200 seeds and 8,000 events, all with a frame, with 182 ends, 41 failures and 14 late ends of the statement. Broken rules: 0 and 0.

**Answer:** I found no order after which nobody asks again, and none that asks twice in one plan. Three waits are by design: after a Cancel until the next plan; while filling is stalled over budget; a row lost in the plan that asked waits for the next plan.

## 5. The complete sentence
**One path:** the last branch of `emitResidencyStatus`, sent only on `settled-complete`, then `residencyStatusText`.
- **Count above zero, or a limit:** `unplacedFacts` travels with the event, and the text takes S1 before the complete branch (M7, M8, M9).
- **Lost row:** `isFillComplete` needs `!unplacedRowLost()` (M19).
- **Outstanding:** `isFillComplete` needs `answered`, and `currentSettledState` is not settled while it runs or is due and unasked (M6).

**§2.6's table:** rows 1 to 8 stand in the code in their order. Row 4 (cut by the budget) comes before row 5. Row 5 reads "a tile or the statement failed"; a failed first load keeps its own sentences.

## 6. Runs
| Hold | Run | Result |
|---|---|---|
| m-01 | typecheck; whole shell suite | exit 0; exit 0, 160 files, 1,999 passed |
| m-02 | 41 mutations | each red as named; after each, diff exit 0 and porcelain 0 |
| m-03 | HEAD's tests on PBASE's 12 product files | 33 red, 359 passed, restored |
| m-04 | `cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures` | exit 0, **0 run, 34 ignored** |
| m-05, m-06 | my probes | exit 0 each |

- **m-04 shows only that the file compiles.** Every test in it is an ignored generator.
- **The base, as §4 says.** S1 to S21, W1, K1b, A1 and LB7 are red at their asks or assertions. Z1, Z2, T1, T2, I1 and G1 are red and I2 passes; the form calls these "absent", so they say nothing. `unplacedRows.ts` does not exist at the base. The two tests of Amendment 6 are red too.
- **Mutations:** r-05-mutations.log, 53296 bytes, sha256 3674b554a9355210…, holds each one's changed lines and messages. 40 of the 41 ran whole here. **M1's half at E3 is the worker's log** (b-73-m1.log in D:/wt-data/pb-build-1222/wb): E3 red, and E4 with it, on a count of 216172782113783808. M17 was applied as §4 words it, all its tests off at once.

## 7. The tests
- **Do they hold §1's claims by the product's own code?** Yes, through the real session, manager, canvas and decoder.
- **Terminal from bytes (sight 11):** yes. Only the expected values of `wire.test.ts` write the object out. The shared default and the session tests decode ten bytes.
- **Assertions that lost something:** none.
- **LB7** is there and its mutation is red. **S21** goes through Amendment 4's steps, and M40 turns it red ("T is asked for a third time").
- **The statement itself fails:** the line is "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." **Its cause is not told on screen,** only in the session log, as Amendment 3 has it.

**7.1.** I read every one. In `candidateArmSession.test.ts` fourteen tests:
- "keeps every relinquish-cancelled tile incomplete…"
- "plan1 issues A+B…"
- "the reopening case…"
- "relinquished is never settled…"
- "M1: over-budget + no-headroom skip…"
- "cancelPendingViewportChange genuinely clears…"
- "a GENUINE untiled failure…"
- "an orphaned previous-generation…"
- "the zero-row terminal…"
- "a terminal that DID deliver a batch…"
- "U-FL1", "U-FL3", "U-FL5", "U-FL6"

Its "not complete" sibling is "a failed terminal marks nothing…". In `candidateArmSession.refusal.test.ts` two: "SR-A4", "SR-A-control". Each wait is `await flush()`, the same 25 microtask turns in both files. None is a retry, moves a timer or answers the statement. Outside the two tests of 7.2 no assertion changed, went or moved. No set-up was changed to avoid the statement.

**7.2.** "a GENUINE untiled failure…": the first reading is now false because the look is open; the later two stay true after the look's end. "an orphaned previous-generation…": two readings are now false because the third generation's look is open, and an ending was added that reaches true. Each value states what §2.5 makes true, and each test still proves its title. Nothing a user is shown changes, the status line among them: the one product reader is not settled while a look runs. By search, no ADR, form or limitation says the fill reads complete while a look runs.

**7.3.** All three hold: `lookRowsLetGo` is set only under `tileKey === INITIAL_TILE_KEY`; `overBudget` is judged on what the share left; `tileVertexLimit` is given only for `UNPLACED_ROWS_TILE_KEY`.

**7.4.** The piece adds four files: 292 to 296, 1.4 %. Bytes grew about 2.3 %, main's own changes included. **That does not explain a run past the limit.** At the head one whole run of 243.98 s took both tests to about 8 s against 5 s; whole runs of 170.23, 207.10 and (mine) 109.65 s passed both; alone they passed in 3.73 s. That load explains it is my inference. At the base the record has no time for either test.

**7.5.** Each part of the custodian's reading is true. The counter is read only through the test hook in `App.tsx`. **Nothing a user is shown, and no decision of the product, reads it.** The piece does not change how often it happens; it adds only its own balanced pair. The readers are `layout.mjs`, `residency-harness.mjs` and the timing script. Only the timing script's Q5 on P waits for it after an Apply, and it allows for the leftover.

## 8. Clause tables
**J1 to J5:** true. J1: `cancelUnplacedStream` uses the control plane's `cancel` and does not wait. J2: M33, M34 and the matrix. J3: §2.9 and `cancelUnplacedRows`. J4: the function under `onBeforeTileIssue`, the attempt compared before and after the attach. J5: `q3Counts` in the script; no trial counted.

**ADR-028's note:** 3895 bytes, equal byte for byte to the fence, once, last in the file. Every clause true. **The added sentence is still missing; I would write:** "**The latch.** These rows are protected at every plan and take room, but they are left out of the sum of protected vertices by which the note of 2026-12-27 above (a tile cut at the render budget) raises or lowers the over-budget latch at a plan; so they alone never keep it up." Checked by the filter on `residentTileKeys()` in `WorkingCanvas.tsx`, Z2 and M40.

**ADR-034's Note, clause 5:** true (T1, S4, S5; E3 in the app).

**Drafts:**
- **Items 7, 90, 105:** true.
- **The new item 127 says each thing §9 lists.** Two clauses are untrue (N1, N2 below) and one is loose: "Where this request fails, the status bar says…" holds only within the render budget.
- **Walkthrough, Part AQ:** true.
- **`kernel/README.md`, the new paragraph:** true. An older paragraph is now incomplete (N7).
- **README of the suites:** true; its "Q1 to Q5" leaves out Q2b.
- **Doc comments:** true but for N3 and N4.

**ADR-038's status line:** untrue now (N6).

## 9. The list for the human
With <n> the number of features. S2 stands for "1 row could not be read and is not drawn." or "<n> rows could not be read and are not drawn."; S3 for "More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them." S2, S3, or S2 then S3 can follow each line below.

**A new fact beside a sentence they have sat:**
1. "Filling has finished for this view. <n> features loaded, including any outside the view. <n> rows could not be read and are not drawn."
2. "Filling has finished for this view — some areas were not loaded; pan or zoom to load them. <n> rows could not be read and are not drawn."
3. "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry. <n> rows could not be read and are not drawn."
4. "Showing <n> features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. <n> rows could not be read and are not drawn."
5. The same with " Filling is paused until the next pan or zoom." before the fact.
6. The same with " Filling has finished for this view — the render budget is full; pan or zoom to see other areas." before the fact.

**A stopped fill after a Cancel of the statement alone:** "Filling stopped — showing <n> features already loaded; the rest of this view was not loaded." Every tile of the view was loaded.

**The four endings in which the count is lost:**
1. **Cut by the render budget:** "Showing <n> features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling has finished for this view — the render budget is full; pan or zoom to see other areas."
2. **Cancel:** the stopped-fill sentence above.
3. **Failure:** "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
4. **A plan that asks for a tile:** no sentence on loading until the statement asked again has ended.

**A known count that a later Cancel hides,** as my probe saw it: line 1 with 3 rows, then the stopped-fill sentence, then line 1 again at the next rest, with no new ask.

**Not refused and not counted:** rows past the 100,000-row limit are never read.

**Items 31 and 56, verbatim spans the piece bears on:**
- 31: "Nothing is skipped and no row is counted as unread: the stream ends at that row." Not so for this statement, which counts and goes on. Also "that stream does not stop for it, and the row is not drawn".
- 56: "While the map fills it can use three tile streams at once, and beside them the untiled first look". The statement is a further stream; right after a plan stops it, its connection can still be out.

## 10. The timed runs' record
- **Figures:** every cell's p50, p95, longest trial and load agrees with the testers' reports, and each stop is told.
- **Stops:** Q2 on S **MET**, 161.0 ms against 150. Not met: Q1 on S and P; Q2 on P, 62.9 ms; Q2b on P, 579.1 ms against 600; Q4; Q5 on S. No verdict: Q3 with a statement, and Q5 on P.
- **Refusals for want of a connection:** none.
- **Gain:** none is told, so sight 10 is clear. No "no cost found" is said.
- **P-A's lease sentence** stands beside both figures in `kernel/RESULTS.md`.
- **Not in the results file:** the nine interrupt lines of the first series' Q4 cell on P; the asks that did not pass before cells 03, 09 and 15; the hold's overrun; how P2, P3 and P6 came out. Documentation.
- **§9 asks for "no stop met"** before the draft is left. That is not literally so; the closing amendment must cite ADV-2026-12-28-06.

## 11. Product callers and seams
| What | Caller |
|---|---|
| unplaced entry, member sent as true | `issueUnplacedRows` (`candidateArmSession.ts`), through `viewportQuery` (`client.ts`) |
| counted terminal | `decode` (`wire.ts`), read in the statement's `onTerminal` |
| `hasUsableCovering` | `App.tsx`, from `describe.covering_bbox`; read by `newUnplacedRows` |
| `onBeforeTileIssue` | set by the session; called at the head of `beginIssue` (`tileViewportStreamManager.ts`) |

**Seams on MAINBASE...HEAD:** request member, refusal codes and fixtures agree on both sides. Bytes: `completed_counted_payload` writes the ten bytes `wire.ts` reads, and E3 proves it end to end from a real frame. New `pub` items all have product callers: `open_unplaced_rows_stream`, `stream_unplaced_rows_with_cancel`, `wrap_unplaced_rows_for_data_plane`, `unplaced_rows_outcome`, `Completion`.

## 12. Sights 1 to 14
1 clear. 2 clear. 3 clear (matrix, M33 to M35). 4 clear (Z1, S14). 5 clear. 6 clear. 7 clear. 8 clear. 9 clear. 10 clear. 11 clear. 12 clear. 13 open by its nature: §9's last list is not yet met. 14 clear.

**GATE LINE G: met.** The unplaced rows are left out of the sum that the over-budget latch compares, they are still protected at every plan, and they still take room.

**What else became untrue.** Search: `git grep -n -i` at HEAD over docs, engine, kernel, protocol, the shell's src and e2e, and KNOWN-LIMITATIONS.md, for "nothing in the shell", "no reader of code 6", "asks for the rows yet", "sends .false.", "shell sends", "3 + 1", "three tile", "four connections". Found: N3, N4, N6, N7.

## 13. The three rules
- **Say what an operation will use, beside its button:** no button or operation changes.
- **Scrolling changes no closed control:** a pan changes only the status line.
- **Opening a tool never moves the map:** no tool is opened, and the late rows never start the fit (Z1, M21; E5 in the testers' run).

## 14. Posture
Posture (a): changes nothing in docs/09.
Posture (b): changes nothing in how the data plane admits a consumer; tickets, origin, token and subprotocol are as they were.
Posture (c): changes the page's calls by one member, which the page now also sends as true; its commands and `capabilities/` change nothing.
- No command is added or removed.
- No file under `capabilities/` is changed.
- The member reaches only rows of a file already open, under the same filter checks.
- Nothing changes in who may connect to the data channel or how a consumer is admitted.

## Check 8, second page
**8.1.** The piece has no part in the failed first connection, nor in the producer that stays active after it: with no plan, `askUnplacedRowsIfDue` returns at once. When the statement's own connection fails, the state is `failed`, the failure sentence shows and the session sends no cancel (my probe: 0). Its producer can then keep its connection until the sweep or the close. The repair's form covers it: its table names `issueUnplacedRows`.

**8.2.** It does so. The script lists the log folder by name, takes only a session log stamped not before its own launch, copies it when exactly one fits, and opens no other file there.

**8.3.** Yes. A reading stands before each cell, the conditions stand above the table, and each agrees with the tester's report.

**8.4.** The stop stands with its figures and nothing is softened. No threshold, percentile rule or trial was changed after the figures. The two further readings are said to decide nothing and stand beside the first ones. The base's spread is said, 3304.6 to 4088.3 ms over four cells, and is true of the figures.

**8.5.** Each claim that rests on the giving way, and what carries it:

| Claim | Carried by |
|---|---|
| C15, F6, J2, §2.5 "cancelled first, asked again after" | S18 (M33, M34, M36, M38, M39), G1 (M33), my matrix |
| §2.5, a plan with no tile leaves it running | S19 (M35) |
| C16, a refused tile then reads as not loaded | S20 (M37) |
| §2.9 and §5, the lease still out for the time of the cancel | the code's order and P-A's timed cells; not seen in the app |
| §5, past the share a plan loses the count | S18, my matrix |
| P5, the time a tile gains or loses | none: undecided |
| P6 on S, no refusal | Q5 on S; there nothing gave way |
| §5, an Apply refused at that moment | none in the app |
| §8 sight 3 | S18, S19, my matrix |
| §9, `onBeforeTileIssue` has a caller | the code, G1 |
| ADR-028 note, "What it costs a tile" | S18, S19 |
| Item 127, a pan stops it | S18 |
| Item 127, all four connections held | the code; no run |
| Walkthrough | no row claims it |

In the app, giving way was seen once in three opens, in the third probe that Amendment 7 cites, and in no counted trial.

**8.6.** Z18 to Z22 are kept by the script (`q2b`, `placeReading`, `q2Counts`, `q3Counts`, `q5Counts`, `limitLine`, `stalledQueue`, `inFlightFloor`) and by the results file. Amendment 7 stands in MAIN's copy of the form only; HEAD's ends at Amendment 6 and gets it at the next main-in. The one sentence made untrue is N5, in the results file and in the script.

**8.7.** Each sentence of AQ3 is true. AQ1, AQ2, AQ4 and AQ5 are true against E1 to E5. For the rest see check 8.

**8.8.**

| Clause | Result |
|---|---|
| two million features drawn | true |
| "the most the app draws at once" | not said there; it is the ceiling in `limits.ts` |
| "of a file of ten million rows" | not said there |
| about a quarter of a second; median 226 to 241 ms; 95th percentile 500 to 538 ms | true (225.7, 241.0; 499.5, 537.5) |
| on Windows | not said in those words |
| while the view moved and data was still being asked for | not said in those words; "not taken at rest" is |
| a worst case | true |
| target one display interval, about 17 ms | true (16.9) |
| as many vertices, some nineteen thousand features | true (1,999,925; 19,097) |
| "drew a frame in 17 ms" | true of the median, 16.6 ms; its 95th percentile, 22.1 ms, is not told |
| cause not established | true |

## Findings
None blocks: the code is closed on Correctness and Evidence, and N1 to N7 are words, none of them the human's. All must be fixed before the merge, with no re-gate. N1 and N2 are drafts the advisor has still to rule; **merged as they stand they would be untrue claims of a limit.**
- **N1 (Documentation), item 127.** OLD "until you let it rest, and the request starts from its beginning each time." NEW "until you let it rest: until the request has ended, each pan or zoom that loads an area stops it, and it then starts again from its beginning." Why: an answered statement is not asked again (S2, S18).
- **N2 (Documentation), item 127.** OLD "beyond those its first load holds." NEW "beyond those already on the map when they arrive." Why: a row held under any key costs nothing against the share (I2). A row with a largest value that is not a number can come with an area.
- **N3 (Documentation), `skp/types.ts`,** doc of `unplaced_rows`. OLD "nothing in the shell sends `true` yet." NEW "`issueUnplacedRows` (`residency/candidateArmSession.ts`) is the one caller that sends `true`."
- **N4 (Documentation), `e2e/console.mjs`,** in `stepHexlim`. OLD "the shell's client sends `false`." NEW "`true` only in the session's own request for the unplaced rows."
- **N5 (Documentation), RESULTS.md and the script's Q4 line.** The reason given is shown for BA only: on P the statement waits while filling is stalled. NEW "Q4's frame times were not taken at rest: the view moves and is filled while they are taken, and on BA the statement is also asked again after each plan. They stand as a worst case."
- **N6 (Architecture; red-line text), ADR-038's status line and its copy in `docs/README.md`.** A line that would be true, in place of the two sentences from "No reader of code 6": "The shell reads code 6 (`wire.ts`) and asks for the statement from `candidateArmSession.ts`, once a plan's tiles have ended. A tile asked for beside one running statement gave its first batch later, by more than the declared comparison allows, on two files of three (`kernel/RESULTS.md`); the shell therefore cancels the statement before it asks for a tile." I decide nothing of it.
- **N7 (Documentation), `kernel/README.md`, "3 + 1 = 4 … cannot collide".** The doc in `engine/src/pool.rs` and the KNOWN-LIMITATIONS sentence on the map's own load say the same. The statement's filter check is a fifth: given up while it is minted, it can still be running beside three tiles and an Apply's look. That needs timing inside one request round trip, so it does not block. Add to the README: "The shell's request for the unplaced rows is asked only when none of these runs, but its own check can still be running for one round trip after it was given up; a fifth check can then be refused by name."
- **N8 (Documentation):** class 8 in the closing amendment (check 1), and the items check 10 lists as missing.

## To the advisor, in one place
1. The added sentence for ADR-028's note (check 8).
2. ADR-038's line and its index row (N6).
3. The words of item 127 (N1, N2, and the loose clause on a failure within the budget).
4. §9's "no stop met" against the stop on Q2 S (check 10).
5. In the frame-time words (8.8), four clauses are not said in the testers' reports.
6. `verify-mutation` exits 1 with 11 misses, by stage B's report all of them P-A's Rust tests. I did not run it.

## Files read, state, departures
**Read:** the form, its amendments and P-A's form; the rulings named; ADR-019, 020, 028, 034, 038 and docs/09; every product and test diff of the range; the reports in a/. Of `a/seams.txt` and `a/branch-against-main-at-pbase.txt` I read only the first 9,000 bytes each, and the rest from git.
**CI:** I rest on none. The list in a/ is for the parent commit, where the macOS L1 job was cancelled.
**Floors:** six holds, four "above floor" lines each, none under, each released.
**Final tree:** HEAD 82ac49b3f, porcelain 0 lines, `diff --exit-code HEAD` 0. Nothing of mine still runs.
**Departures:**
- s-06 used `git merge-tree --write-tree`, which writes unreferenced objects into the store: not read-only. Not used again.
- s-10 compared the wrong ADR note; s-11 replaced it.
- My probes shorten the 250 ms pacing to 5 ms.

REPORT PATH: state/consults/gates/2026-12-28-covering-piece-p-b-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
