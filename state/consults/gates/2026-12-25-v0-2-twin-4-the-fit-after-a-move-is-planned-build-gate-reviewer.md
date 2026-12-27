VERDICT: PASS WITH NOTES — v0.2 twin 4 at 18036c1ea, reviewer: own bounds check OK; product lines the piece's or the two comments yes; R1 red as named yes; mutations 7 of 7 as named; P8 and P9 can fail yes; R6b as predicted yes; harm main does not have none; untrue clauses: the note 0, the two comments 0, item 64 0, item 68 0; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/v0-2-the-fit-after-a-move-is-planned @ 18036c1ea63847358e701efe11908581c5249877 (whole range from 319db2a22f071ae56935af4712faaacaab6e36de).
Three verdicts (AUTONOMY section 22): Correctness closed. Evidence closed. Documentation: three findings, none blocking, to be fixed before the merge.

## 1. The form's bounds
`node D:/wt-data/twin4-bgate-1224/r/r-06-bounds.mjs`, run once, whole: rc=0. It reads git objects, main's ADR and form, and the piece's patch. Its printed lines, shortened:
- PASS: HEAD is the commit; the merge base is BASE; no merge commit; five files, each in section 7's table.

| File | Added plus removed | At most | |
|---|---|---|---|
| WorkingCanvas.tsx | 10 | 16 | WITHIN |
| WorkingCanvas.wiring.test.tsx | 27 | 35 | WITHIN |
| candidateArmSession.fitAfterMove.test.tsx | 528 | 520 | **OVERRUN by 8** |
| candidateArmSession.ts | 25 | 34 | WITHIN |
| residencyStatus.ts | 2 | 4 | WITHIN |
| Product | 37 | 54 | WITHIN |
| Tests | 555 | 555 | WITHIN |
| In all | 592 | 623 | 604 with the 12 lines of words still to come |

- PASS: no skip, only, todo, fails or ignore added; no conflict marker; no lockfile, workflow, Rust, Cargo, capabilities, driver, log or fixture.
- PASS: the trees of `protocol/` and `kernel/` are equal at BASE and HEAD, so the protocol's literal is too. Also equal: `docs`, `engine`, `renderer`, `governance`, `frontends/shell/src-tauri`, `frontends/shell/e2e`, KNOWN-LIMITATIONS.md, README.md, QUICKSTART.md.
- PASS: every shown string is equal. A literal can change only in a changed code line. There are nine such lines, all listed, and none holds a quote or a backtick.
- PASS: heading 156 bytes and note 1793 bytes, each with the form's sha256. With both appended to the branch's ADR-028, the file is blob a5320370286ed06e389b942ca2472a82769a2b20, which is the a53203702 the form names.
- Last line: BOUNDS OK. The overrun line is printed as OVERRUN and does not count as a failed bound, because section 7 orders it to be recorded, not stopped.

## 2. Every product line
By the same script:
- **Canvas:** its 10 changed lines are the piece's 10, in order.
- **Session:** no line of the piece is missing. Beyond the piece there is one comment, 3 lines removed and 1 added. It equals section 2.1's first proposed text.
- **residencyStatus.ts:** one comment line for one. Up to the changed words it is BASE's; after that it equals section 2.1's second proposed text.
- The nine code lines: the optional field `cameraFitted`, its answer from `renderedByAutoFit`, and the seven lines of the block in `ingestAndMaybeEstablishFrame`.

## 3. What the repair stands on, and harm
**D1 to D16 at HEAD, by symbol. All hold.**
- D1 `pushTileBatch` with `renderedByAutoFit`. D2 `ingestAndMaybeEstablishFrame`, status last. D3 one 120 ms debounce; `handleViewportChange` clears the flag first. D4 one plan per camera change.
- D5 `untiledLookGeneration`: 0 uses on the branch, 11 on main. D6 `shownViewportBbox` answers null without a camera or a size. D7 `nextResidencyStatus` keeps the stopped sentence. D8 `tileIngest.ts` as at BASE. D9 `isTileWhole` with `tilesEndedShort`.
- D10 and D11 `keepCamera`: 0 on the branch, 49 on main; App.tsx as at BASE and calls the plain reset. D12 `shownViewIsPlanned`: 0 and 8. D13 the wiring test took one describe and one import, nothing of main's other tests. D14 engine as at BASE. D15 items 64 and 68 stand as the table says. D16 ADR-028 is blob 945fcbb49.

**Harm main does not have: none found.** Each case by reading, with its run where one exists:
- **Fit, plan, fit:** no loop. The fit is one-shot (`hasAutoFitRef`), re-armed only by `resetFitForNewGeneration`. P1 and P9 assert no second fit and exactly one plan.
- **A plan with no move and no fit:** none. P7 and M4 hold this.
- **A request without end:** none. At most one plan more per fit that replaced a move; R6b's drags end at rest.
- **A wait never answered:** the wait ends in a plan, or without a tile frame it only clears the flag and the look's clean end plans. `cancelViewportDebounce` is called only where a new look or a stop follows in the same turn.
- **A complete sentence between the fit and the plan:** none. The block sets `pendingViewportChange` before the same batch's `emitResidencyStatus`, and `settledState` then answers not-settled.

| Order walked | Ends with |
|---|---|
| The look ends after its batch, before the wait ends (P1, P3) | planned at the wait's end |
| A move after the fit | the last box wins |
| V's tiles end before the fit | complete, and true of V; cleared by the fit |
| A failed tile of the fitted view (twin 2) | asked for again once by that plan |
| Cancel inside the wait (P8) | the stopped sentence, then the plan |
| Cancel before the fit, nothing waiting | not planned; the stopped sentence stays |
| Cancel before the fit, a move waiting (P4's kind) | the block still acts |
| A second Apply inside the wait | wait cancelled, new look |
| The earlier look ends in the moment before the new stream (P9) | old view planned, then the fitted one |
| The earlier look's batch comes in that moment | planned by the block, or by a look's end |
| Item 97's pause | the plan can ask for nothing; the line is the over-budget one or "some areas were not loaded", never complete |
| A canvas of no size | no box, no plan; the note names it |

The differences that remain from main (items 68, 97, 98 and the refill after Colour by) were on the branch before, and the form names them.

## 4. The tests
Against main's text at 6aa0b8edf, by script and by a whole diff:
- **P1 to P8:** without the OBSERVED lines and P9, one line differs in the whole file: the header, which section 4.1 orders. The OBSERVED lines differ as section 4.1 orders. All 11 name 6c7b8243d880f4986e697010407346bdbd729521, a commit of the range. P6's OBSERVED message is the test's first failing assertion; main's was its second. My M4 run printed both.
- **U1:** two lines of main (the `keepCamera` reset and its message) give way to three (plain reset, `applyView`, its message), as section 4.2 orders. The third step proves its name: the plain reset arms the fit, `applyView` marks it done, so the batch reads false.
- **P9** sets up what it says. Seven set-up assertions check that the second look is held, that A's end brought exactly one plan and that it asked for V, that V's tiles are held, that B's batch fitted, and that no plan ran inside the wait. They pass on BASE and under M3, where the test then fails at its claim. **It can fail:** red in R1, M1, M3, M6, M7 and M8.
- **P8 can fail,** and at its own claim. Under M8 it printed: "from the press on, no event brought the complete sentence while a tile of the shown view was not whole: expected [ 'candidate-within-budget' ] to deeply equal []".

## 5. My runs (each hold: floor held, released)

| Run | UTC, 2026-12-26 | Exit | Result |
|---|---|---|---|
| R1, BASE's two product files | 00:31:07 to 00:31:28 | rc=0 (vitest 1) | red set P1,P2,P3,P4,P5,P8,P9,U1; expected the same; P6 and P7 green; 8 failed, 20 passed |
| R2, HEAD, four files | 00:31:41 to 00:32:18 | rc=0 | 4 files, 51 tests passed |
| Mutations | 00:32:54 to 00:34:38 | rc=0 | below |

R1's two files were compared with BASE before the run (diff rc=0) and restored after it: porcelain empty, diff against HEAD rc=0.

Each mutation: anchor count 1, the new file and the wiring test whole (28 tests), restored, porcelain empty, `diff --exit-code HEAD` rc=0.

| | Changed line, after | Red, as printed | Table |
|---|---|---|---|
| M1 | `if (false && (hasPlanned \|\| pendingViewportChange)) {` | P1,P2,P3,P4,P5,P8,P9 | same |
| M2 | `if (outcome.cameraFitted === true && hasPlanned) {` | P2,P5 | same |
| M3 | `if (outcome.cameraFitted === true && pendingViewportChange) {` | P1,P3,P4,P8,P9 | same |
| M4 | `if (outcome.cameraFitted === true) {` | P6 | same |
| M6 | `pendingViewportChange = true;` removed in the block | P1,P3,P4,P9 | same |
| M7 | `cameraFitted: true,` | U1 and P1 to P9 | same |
| M8 | `debounced.call(outcome.fitAnchor ?? box);` | P1,P2,P3,P4,P5,P8,P9 | same |

For M1 to M4 the line before was `if (outcome.cameraFitted === true && (hasPlanned || pendingViewportChange)) {`; for M7 `cameraFitted: renderedByAutoFit,`; for M8 `debounced.call(box);`. No red beyond the table, and no predicted red stayed green. I did not run twin 1's and twin 2's files under the mutations; the worker did, and names 21 more reds there under M4, which the form allows.

## 6. The suites at HEAD
One hold, `r-05-suites.sh`, rc=0:
- `npx vitest run`: rc=0, 00:34:52 to 00:36:04, 127 files, 1613 tests passed, none skipped.
- `npx tsc --noEmit`: rc=0, no output.
- **No notices test timed out.** The slowest was noticeDeterminism.test.ts at 24,763 ms of its 30,000.

From the worker's logs:
- **M5** (w-12-M5.log): `debounced.call(box);` removed; red P1,P2,P3,P4,P5,P8,P9, as the table.
- **`npm run verify`** at 18036c1ea: exit 0 (w-22-run.log, w-23-verify.log).
- **R5:** cites, quotes, test-claims and mutation each end in their PASS line; the mutation check names P8 and P9 among 10 tests.
- **The known time-outs did occur once,** in the worker's first whole-suite run at 27658cb65 (w-17-vitest.log, exit 1, 2 of 1613). They were duckdbAmalgamation.test.ts and noticeByteIdentity.test.ts, "Test timed out in 30000ms", no assertion failed. The worker's report says so, with 39,904 and 34,864 ms. A finding under the ruling, not a stop.
- The same report's type-check error at the test file's line 502 was corrected in 18036c1ea; tsc is clean at HEAD.

## 7. The runs in the app
Read from the logs' own lines and the tester's table script, which I read whole.
- **R6a (BASE):** 12 of 12 with the fault. The drags ended with the complete sentence over 11,601 to 12,595 cells not drawn, the wheels over 6,686 to 14,571. Three waiting (g09, g13, g16), nine planned.
- **R6b (HEAD):** 24 of 24 with 25,600 drawn, 0 not drawn and the complete sentence, before the small drag. Start 1: waiting g09, g10, g13; nine planned. Start 2: waiting g04; eleven planned. In all 20 planned, 4 waiting, 0 neither. Both cases occur. A waiting request came 129 to 160 ms after the first batch, about one wait.
- **The Clears:** over-budget sentence, no complete one, in all six. Cells not drawn: c1 22,080 in each run; c2 15,128 in R6a and 19,180 twice in R6b. In R6a the fit came before c2's drag began (110 ms against 166); in R6b it came during the drag. By reading, that is why the views differ. No prediction rests on it.
- **No attempt left out:** control and 14 attempts in each of the three starts, as the form lists.
- **The page was the checkout's:** the dev server ran in the twin's `frontends/shell`. Asked for the two files during each run, it answered with `cameraFitted` 0 in both at R6a and 1 in both at each start of R6b.
- **R7:** selection 18 PASS, 0 FAIL, rc=0. Regression: the first start has a whole log and no exit code; the second counts, rc=0, no FAIL line. open-fills-fit-view 4/4 PASS, rc=0; its measure build was compiled from the twin's checkout (t-05-build-measure.log).

**Did the window stay to the end** (the addition from ADV-2026-12-25-21 item 3)

| Run | Stayed | Log line |
|---|---|---|
| R6a | yes | t-10-r6a-driver.log, last of 30 ALIVE lines: c2, end, process=yes, page=yes, 12:17:26Z; none of the 30 says no. Then the driver's own STOP and rc=0 |
| R6b, start 1 | yes | t-12-r6b1-driver.log, the same: c2, end, 12:50:22Z; 30 of 30 |
| R6b, start 2 | yes | t-14-r6b2-driver.log, the same: c2, end, 13:23:46Z; 30 of 30 |
| selection | yes, to its last check | t-06-selection.log: E-DBLCLICK PASS, which acts on the map, then 18 PASS, 0 FAIL. The log has no line on the window itself; the app's leftovers were ended afterwards (m-05-kills.txt) |
| regression, start 1 | yes | t-16-regression.log: "This run launched the app; it stays RUNNING on CDP port 9223 for further interactive use."; t-17-close.log then ends process 73268, which the tester names as the app |
| regression, start 2 | yes | t-18-regression-2.log, the same sentence, rc=0; t-19-close2.log then ends its processes |
| open-fills-fit-view | yes, to its last check | t-20-open-fills.log: check (d) PASS, read from a picture of the page, then 4/4 PASS, rc=0. No line on the window itself |

Step 6a is ruled and I do not judge it.

## 8. The clause tables

**ADR-028's note, against the branch's code** (clauses in paraphrase)

| Clause | | Shown by |
|---|---|---|
| Reopen condition (2) met in a run of the app | true | main's report, a pointer to main; R6a shows the same here |
| The named piece is the answer | true | the product lines are that piece's |
| A fit that replaces a planned or waiting view: the fitted view goes into the ordinary wait and is planned at its end | true | the block; P1 (planned), P2 and P5 (waiting); R6b |
| A later move or a new look takes its place | true | `onViewportChanged` restarts the wait; `reissueUnrestricted` cancels it |
| No tile frame at the wait's end: the look's clean end plans the shown view, as before, unless a Cancel came first | true | `handleViewportChange` returns when not planned; the look's terminal and its guards |
| No completeness claim while it waits | true | `settledState`; M6 red |
| Latch, protection, cover and fit unchanged | true | none is in the diff |
| The fit still replaces the move | true | no camera write in the diff |
| A window enlarged after a fit can show area not asked for until the next move | true | `lastQueriedRef` cleared by the fit; twin 5's |
| A Cancel in the wait does not stop the plan if a frame exists, as after a move | true | `relinquishFill` leaves the debounce alone; P8 |
| A map of no size: not planned | true | `shownViewportBbox` null |
| Class 1; no wire change; no performance claim | true | bounds check |
| A later comparison of arms declares it | true | Amendment 3 stands on the branch |
| The reopen sentence | true | holds as a condition; item 97's pause never ends in the complete sentence |

**I sign the note for this branch: 0 clauses untrue.**

**Section 2.1's two comments**

| Clause | | Shown by |
|---|---|---|
| The earlier look's plan sets `hasPlanned` | true | `handleViewportChange` |
| The new look's own terminal plans nothing | true | its guard reads `!hasPlanned` |
| The fitted view is asked for by the block, in its turn | true | P9; M3 red |
| Unless a Cancel came first | true | `relinquishFill` sets `hasPlanned` false |
| No complete sentence (the first clause) between that fit and that plan | true | P9's row-3 assertion; M6 red |

Item 97's pause and a canvas of no size are not in these two comments. In both the line does not break them.

**Section 2.4, item 64's comment.** The bracket on main is 219 bytes with the form's sha256.

| Clause | | Shown by |
|---|---|---|
| A Cancel while a view waits leaves that wait running | true | `relinquishFill` |
| The view may be a move's or the fitted one that replaced it | true | `onViewportChanged`; the block |
| That view is planned when the wait ends | true | P8 |
| If a tile frame then exists | true | `handleViewportChange` |

Its closing timing case stays true. No shown word changes.

**Section 2.4, item 68**

| Part | Clause | | Shown by |
|---|---|---|---|
| Title | such a change can leave part of the new view unfilled | true | the grid set from part of the data (`establishFrameFromExtent`) |
| Title | the line then does not say that all is shown | true | the cover is not whole; the item's own second half |
| Paragraph | the earlier load's end can ask for the view shown at that instant, under the new filter | true | the look's terminal; `currentFilter`; P9 step 3 |
| Paragraph | when the new data makes the map fit itself, it asks for that view with no pan or zoom | true | the block; P9 |
| Paragraph | "This effect of the grid was met once" | true | the item's record |
| Comment, as described | the next plan is the block's; two cases left out: a Cancel before that fit, and item 97's pause | true | both need the moment before the stream (AUTONOMY section 31), so they belong in the comment |

The form describes the comment but gives no words, so those words cannot be said true or untrue yet. Words that would be true, for the advisor:
> For this twin the title is replaced, and so are the paragraph's sentences from "When the previous load completes inside that moment" to "it has not been seen in the running app." (section 2.4 of the twin's form; test P9 in candidateArmSession.fitAfterMove.test.tsx). The next plan after the earlier look's is no longer the one at a camera change: the block in ingestAndMaybeEstablishFrame asks for the shown view when the new look's data fits the map. Two cases need the same moment and are not in the item (governance/AUTONOMY.md section 31): a Cancel pressed before that fit, after which the fitted view waits for the next pan or zoom and the line says that filling stopped; and item 97's pause, in which that plan can ask for nothing and the line does not say that all features are shown.

The old comment's own clause that the next plan is `handleViewportChange` at a camera change must go or be marked as before this twin. Its record of the first probe may stay as history.

**Anything else on the branch.** Items 7, 39, 42, 51, 61, 67, 97, 98, 101, 102 and 107 read true with this twin. Walkthrough rows L1, L5, M14, M15, Y3 and AB4a too. By search, QUICKSTART, README and the e2e README do not speak of this case.
- **Row AC12** says the map shows at most the first 10,000 rows until a pan or zoom. By reading, that was already not so on BASE, because the first look's end asks for tiles. Not this twin's doing; for the advisor.

## 9. The amendments, the sights, the body
**Amendment 1,** row by row, right and whole:
- (1) base 319db2a22, and it is the range's merge base.
- (2) blobs 33d0a0743, 8ad7abdc2 and 945fcbb49 are right.
- (3) and (4) the five facts and D1 to D6 read true at the symbols named.
- (5) R6's files: I did not hash them again; it stands on the custodian's check.

**Section 8, sights 1 to 15:**
- 1 clear (no line of another piece). 2 clear. 3 clear. 4 clear. 5 clear. 6 clear. 7 clear (no camera write; `fitToExtent`, `lastQueriedRef` and the look's guards untouched; P7 holds the no-plan case). 8 clear.
- 9 clear. 10 clear. 11 clear. 12 clear (no such words are in the range yet). 13 clear (nothing in the diff). 14 clear. 15 clear (no such words in the range).

**The pull request's body (section 9 item 6):** true and complete but for one clause (finding 2). It should also name the class 8 overrun and the two time-outs of the worker's first run.

## 10. The human's three rules of 2026-12-17
- An operation says beside its button what records it takes: **kept.** No operation, count or button changes.
- Scrolling never changes a control that is not open: **kept.** No control is touched.
- Opening a tool never moves the map: **kept.** The block reads the camera through `shownViewportBbox` and never writes it.

## 11. Posture
Posture (a): changes nothing. No listener, permission, file access or trust boundary of docs/09 is touched; the change decides only when the page asks for a view it already shows.
Posture (b): changes nothing. The same request goes through the same admission and limits (ADR-019, ADR-020), at most one plan more per fit that replaced a move.
Posture (c): changes nothing. No call, command or `capabilities/` entry is added, removed or changed.

## Findings
None blocks. Correctness: none. Evidence: none. Architecture: none.
1. **Documentation. The new test file is 528 lines against at most 520.** Proof: the OVERRUN line above. Record it as class 8 in the closing amendment; section 7 is not edited. The tests' sum (555) and the whole (592) stay within.
2. **Documentation. Section 9 item 6, on a second Cancel.** Pressed while the wait still runs, a second Cancel leaves the wait running too (`relinquishFill`). Words that are true: "a Cancel pressed in the short wait after such a fit does not stop the filling; a Cancel pressed once that filling has begun does". Not the human's wording.
3. **Documentation. Item 68's comment has no words yet.** Mine are in check 8, for the ruling.

Two notes, no action: the worker's report calls P9 under M5 and M6 beyond the table, while the form's table lists it there. The test header names two forms that stand on main and not on the branch.

## To the advisor, in one place
- The note: signed, 0 clauses untrue. The two comments: 0 untrue. Item 64's bracket: 0 untrue. Item 68's title and paragraph: 0 untrue; its comment's words are proposed above.
- The class 8 overrun of 8 lines, and the body's sentence on a second Cancel.
- The two notices time-outs of the worker's first run; none in mine.
- Walkthrough row AC12, by reading not true since the first look's end asks for tiles; not this twin's.
- For selection and open-fills-fit-view the window is proved by the last check that used it, not by a line on the window.

## Scripts
To keep the report's length they stay in D:/wt-data/twin4-bgate-1224/r:

| Script | Bytes | sha256 |
|---|---|---|
| r-01-judge.mjs | 1817 | 4ed75869ec2b5970cc953f2fc0863143d79e20187d670a1284230c0d2bcff075 |
| r-02-R1.sh | 1229 | ada4a60d823b5afa0be76b93c29731d16e69cf4be3231434aba712947ef408a9 |
| r-03-R2.sh | 761 | d517edd4a3d2803a536220db6e4641488f91214a72ce09ea3173109d6cfb5726 |
| r-04-mut.sh | 2597 | 6c703112d3f70cca548c95831f01218abd4e7d4744689002e3007f44ceeabfec |
| r-05-suites.sh | 613 | dc308cb36e24b276c6719f15ae5b47a4230eee18db424602d1c0ed8deb39d26a |
| r-06-bounds.mjs | 9456 | a2394663def02cff28cd640c8937e5fe67fb83da23b6e6bc092cefc78b4494d1 |

Logs beside them: r-02-R1.log, r-03-R2.log, r-04-mut.log, r-05-suites.log, r-05-vitest.txt, r-05-tsc.txt, r-06-bounds.log, m-01 to m-04. r-10-adr-as-it-would-be.md is the ADR with the note appended, made only to take its blob.

## Files read
- **Whole:** the twin's form, the piece's form, diff.txt, the rulings ADV-2026-12-24-21, -34 and -47, both form gates, the worker's and the tester's reports, residencyStatus.ts, the new test file's differences, U1.
- **In part:** candidateArmSession.ts (its main body), WorkingCanvas.tsx, tileViewportStreamManager.ts, App.tsx, KNOWN-LIMITATIONS.md (the items named), ADR-028 (its end), MANUAL-WALKTHROUGH.md (the rows named), piece-472.diff, the worker's logs, and the tester's logs, tables, drivers and run scripts.

## Floor and final state
- Start: /c above floor, /d above floor, rc=0. Each of the four holds: both above floor. End: /c above floor, /d above floor, rc=0.
- Final tree: HEAD 18036c1ea63847358e701efe11908581c5249877, porcelain empty, `diff --exit-code HEAD` rc=0. Nothing of mine still runs. No log over 20 MB.

REPORT PATH: state/consults/gates/2026-12-25-v0-2-twin-4-the-fit-after-a-move-is-planned-build-gate-reviewer.md

No call was refused. (One listing did not run because a coordinator message came first; I made it again after reading the message.)

---

**Filed by the custodian as the reviewer gave it, unchanged. The session was stopped from outside between 13:32Z and 23:20Z on 2026-12-25; this gate began after it.**
