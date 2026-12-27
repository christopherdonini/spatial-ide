VERDICT: PASS WITH NOTES — a Cancel inside the wait holds at c7ad69ef7, reviewer: own bounds check FAIL (two of its lines, by a fault of my script and not of the range; both bounds shown met another way, check 1); one line of product code yes; tests on the base as named yes; mutations 4 of 4 as named; whole suite exit 0; orders as the table 23 of 24; order 17's second half true yes; orders that fill with no act of the user, or swallow a move 2 (both the same on the base, none new); R2 valid tries 3, a request after one 0; untrue clauses: item 64 0 (one to be narrowed), the note 4; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: `cut/a-cancel-inside-the-wait @ c7ad69ef74df30353077de9fe800177eb17d77eb`, range 57f01c4c4e883b4a7debac10c01b276e309581b8...HEAD.
The session stopped me from outside between 13:32Z and 23:20Z on 2026-12-25. The suite had ended before that. I checked its JSON and log on return: both are whole, so it was not run again.

My folder is D:/wt-data/cancel-bgate-1224/r. "The session file" is frontends/shell/src/residency/candidateArmSession.ts. "The test file" is candidateArmSession.fitAfterMove.test.tsx beside it.

## Check 1. Bounds
`node .../r-04-bounds.mjs`, run once, rc=1 (4504 bytes, sha256 4aeafadf06595aac0d3470c2a02edba930d53a62e916dd37ace675e1cd922478).

Lines that passed:
- The merge base is BASE, and the range has 2 files.
- Session file +4 -3 = 7 (ceiling 28). Test file +102 -4 = 106 (ceiling 200, stop at 280).
- One changed product line is not a comment: `cancelViewportDebounce();`. It stands between `relinquishFill: () => {` and `const summary = manager.relinquishOutstanding();`.
- Without comment lines and without that line, the session file has the same bytes as BASE. No other product file differs, so every string the app shows is equal.
- No skip, todo, fails or only was added. No lockfile, workflow, Cargo.toml, Rust or capabilities file is in the range.

Lines that failed: "existing tests edited" (got none) and "new tests" (got 0).
- Cause: my block reader expected a test to end with `});`, and these end with `}, 120000);`. It found 0 tests at both commits. Its "tests gone or renamed: 0" line is empty for the same reason.
- I did not edit it or run it again.

The same three bounds, shown another way:
- `git diff -U0` of the test file has four hunks: the constants V2 and V3; P8's two comment lines; P8's body; and the new describe at the file's end.
- P8's name is on no removed line. P1 to P7 lie outside every hunk.
- vitest's JSON lists 12 tests: P1 to P8 and H1 to H4. All 1923 tests of the suite ran, with 0 pending and 0 todo.

## Check 2. The line and the comments
The line is the first statement of `relinquishFill`, as section 2.1 says. The helper stops the timer and clears `pendingViewportChange` together. It is synchronous, awaits nothing and sends nothing.

| Comment | Reading |
|---|---|
| `relinquishFill`'s doc: drops a waiting view, a move's or a fit's; the next change or a new look plans | true (H1, H2, H4, P8; H3) |
| same: a move after the call, with no frame, is not planned if its wait ends before the look does | true: `handleViewportChange` plans nothing without a frame, and term (vii) at the look's end reads `relinquishClearPending` |
| same: where the view was already whole, the sentence still says the rest was not loaded, until the next plan | true (order 22). Nit: a new first look ends it too |
| at the fit: a Cancel inside the wait drops it; both terms are then false until the next change or plan | true: the line clears `pendingViewportChange`, and `relinquishFill` sets `hasPlanned` false |
| `pendingViewportChange`'s doc: `relinquishFill` joins the callers | true; the four callers are the four named |

## Check 3. Orders
**1 to 16 and 18 to 23: as the table says,** by reading. Runs or tests also carry 2 (H1, R2), 5 (P8), 6 (H2), 11 (H4) and 14 (H3).

Two notes on wording:
- 16: a Colour by asks for a new first load only while attributes were not held and the column changes (the effect on `colourColumn` in App.tsx). Any other Colour by asks for nothing.
- 15: "larger" means outside the area last asked for (`viewportAfterResize`).

**Order 17: its second half is TRUE.**
- `reissueUnrestricted` raises `untiledLookGeneration` before it awaits. `untiledStreamHandle` still holds the earlier look until `issueUntiledQuery` assigns the new one.
- So the press's `cancelUntiledStream` stops the earlier look, not the new one.
- `cancelViewportDebounce` drops a waiting move. On the base that move was planned.
- The press leaves `hasPlanned` false, `pendingViewportChange` false and `relinquishClearPending` true. The new look's fit therefore starts nothing.
- At the new look's end `lastEmittedRelinquishedUntiled` is false, so no fresh count is sent. Term (vii) refuses the plan. `nextResidencyStatus` refuses within-budget and over-budget events over the stopped sentence.
- "Stopped", with the press's count, stands until the next act.
- One exception to name: if that new look fails with no row, `candidate-first-look-failed` replaces the sentence.
- It needs a press inside one request round trip (AUTONOMY section 31), so it does not block.

**Order 24: not as the table says.** "the failure is not told; as today" is out of date. Since pull request 489, which is in BASE, `tellLoadFailure` reports it on the attention strip or in Problems. The clause holds of the status line alone. (Finding D1.)

**My own orders**

| Order | Result |
|---|---|
| the wait ends in the turn of the press | separate tasks: order 2 or 4 |
| the fit's rows come in that turn | with a frame, the handle is already null and `onBatch` drops them; without one, order 6 or 7 |
| two moves around one press | H3: one plan, of the later box |
| Apply pressed after a Cancel, then refused by the kernel | the user's own act; `applyFilter` asks again for the filter in force |
| **Apply on its way, then the press, then the kernel refuses that Apply** | the recovery in `applyFilter` calls `reissueUnrestricted`, which clears the stopped sentence and fills the view. **No act follows the Cancel.** Same on the base, inside one round trip, and not in the table (finding D2) |
| a saved view applied after a press | cannot happen in one session: `applyView`'s two callers run only when an open or reopen starts one |
| the covering request (`cancelUnplacedRows`) | not in BASE |
| the piece that landed before (failed-load reports) | adds no request; `styles.css` gives the status bar a fixed height, so a change of sentence resizes nothing |

**The three questions**
- *Filling with no act after a Cancel:* one order, the refused Apply above.
- *A later move swallowed:* one order, order 8 (first open, no frame). It is unchanged, disclosed, and has a node of its own.
- *Complete with rows missing:* none. `isFillComplete` reads `hasPlanned` first, and it is false until a plan runs.

## Check 4. My runs
Each ran in its own hold, with floors clear. The failing sets were compared by r-09-compare.mjs (rc=0). After every run the porcelain was empty and `diff --exit-code HEAD` gave 0.

| Run | Changed line | Failed | As the form |
|---|---|---|---|
| base session (cmp: same as BASE), rc=1 | whole file | H1 H2 H4 P8 | yes |
| HEAD, rc=0 | none | none, 12 passed | yes |
| MA | `cancelViewportDebounce();` deleted | H1 H2 H4 P8 | yes |
| MB | replaced by `debounced.cancel();` | H2 | yes |
| MC | `if (relinquishClearPending) return;` added first in `onViewportChanged` | H3 P8, and P4 at its set-up line | yes |
| MD | replaced by `pendingViewportChange = false;` | H1 H2 H4 P8 | yes |
| ME, mine | `if (manager.gridFrame !== null) cancelViewportDebounce();` | H2 | as I predicted |

- Every failure except P4's is by an assertion that is not a set-up line. H1 on the base gave a plan, three tile queries and an empty status line after the press.
- ME shows that H2 alone guards the frameless case.

**The lead (the worker's two mutations made by mistake in `reissueUnrestricted`), by reading**
- *Would another test fail there?* I found none. I searched the residency and App tests for a move followed by a new look with no wait between (r-06-lead.awk). Every hit was a pair of helper definitions or crossed from one test into the next. The test on `cancelPendingViewportChange` covers the helper through another caller.
- *Could a user meet it?* Hardly after Apply or Clear, because `applyFilter` calls `cancelPendingDebounce` first.
- Colour by does not call it. With attributes not held, a new column chosen within the 120 ms wait after a move would show it. With `debounced.cancel()` alone the flag stays set, term (viii) refuses the plan at the look's end, and the view stays unfilled until the next move. With the flag alone, the old timer still plans.
- The shipped code is right there. The gap is one of tests and older than this piece. A test for it belongs to a later piece (finding E2).

## Check 5. Whole suite
`npx vitest run`, rc=0: 155 files, 1923 passed, 0 failed. `npx tsc --noEmit`, rc=0. The noticeDeterminism test passed in 29002 ms. I added `--silent` to the script before its first run, to bound the log.

## Check 6. The app runs
`node .../r-08-r2.mjs` on w-08-r2a.log, rc=0, every line OK: starts 3, valid 3, valid with a request after the press 0.

| Try | click after the last view-state line | stopped seen after the click | view-state lines / size changes / area requests in 3 s | after a notch 3.6 to 3.7 s later |
|---|---|---|---|---|
| s01 | 46.0 ms | +102.4 ms | 0 / 0 / 0 | 3 requests, first +164.4 ms, sentence gone |
| s02 | 41.9 ms | +144.4 ms | 0 / 0 / 0 | 9, first +182.7 ms, gone |
| s03 | 41.0 ms | +107.3 ms | 0 / 0 / 0 | 16, first +182.9 ms, gone |

- No try was void. The button stood at each click, and no other text came in the 3 s.
- **R1 on the base, from its filed report (not from its log):** 2 valid of 2, clicks at 41.7 and 43.2 ms. The first area request came 145.8 and 158.6 ms after the view-state line, with 15 requests in 3 s each, and the sentence went.
- **R3 on the worker's log:** 11 of 11 PASS, rc=0.
- **What R2 shows:** at the head, after a move, a press inside the wait is followed by no area request for 3 s, and the next notch fills. At each press nothing was in flight and 111 were queued.
- **What R2 does not show:** the automatic fit, a first open, a tile stopped after it had brought rows, or that a hand can meet the window (the page made the click).
- The six pictures have one hash. They agree with a map that did not change, and prove no more.
- The driver ran at c7837dc46. HEAD differs from it only in comments of the test file.

## Check 7. Clause tables

### Item 64, source comment (the advisor's wording, not the human's)
The old words stand in MAIN once, byte for byte (r-11-quotes.mjs). They are untrue at HEAD.

| Proposed clause | Reading |
|---|---|
| a view that waits to be planned when Cancel is pressed is dropped with its wait | true (H1, H2, P8) |
| a move made after the press is not planned either, if its wait ends before the first look does | true in the item's setting, a first open. Read alone it is too wide: with a frame the move is planned (H3). Narrow it |

**My words:** "(a view that waits to be planned when Cancel is pressed is dropped with its wait; a move made after the press, while no tile frame exists, is not planned either, if its wait ends before the first look does)"

**To add at the end of that comment, for AUTONOMY section 31:** "Not covered (AUTONOMY section 31), timing inside one request round trip: a Cancel pressed while an Apply is on its way does not stop the load that Apply asks for; and if the kernel then refuses that Apply, the app asks again for the filter in force and fills the view."
- First clause: order 17. Second clause: `applyFilter`'s recovery, then `reissueUnrestricted`, which sets `relinquishClearPending` false.

### The ADR-028 note (the architect's wording, not the human's)
The sentence of the note of 2026-12-23 stands once, byte for byte, and is no longer true at HEAD.

| Sentence of the architect's note (paraphrase) | Reading |
|---|---|
| Trigger: one case was left; the piece answers it | true (base run red, HEAD green) |
| A Cancel drops the waiting view; a later fit starts no plan unless a later move was planned or waits | true (H1, H2, P8; the two terms at the fit) |
| The stopped sentence stands until a later change is planned or a new look begins | **untrue as whole**: the end of the session clears it too (order 20) |
| A later change of the view and a new look still are planned | **untrue as whole**: not a move while no frame exists (order 8, which the note itself names), nor a change of size after a fit |
| Only the plan of a view reported before the Cancel is dropped | **untrue**: a fitted view is never reported (its box is `shownViewportBbox`), and its plan is dropped (P8) |
| It does not say that such a plan fills its view | true (order 11) |
| What does not change | true: no such line is in the diff |
| A move with no frame is not planned if its wait ends before the look does | true |
| A move made after that look has ended is planned | **untrue** where the look brought no row with a geometry: `establishFrameFromExtent` returns on a null extent, so no frame ever exists. Ordinary use reaches it with a file whose first row cannot be read |
| A stopped tile with rows sets the latch at a later plan that covers it | true (`markTilePartial`, `isTileCutShort`, `anyPartialInView`), except a tile whose latest stream had failed, which is not marked (`tilesEndedShort`) |
| Some tiles are asked for, the others stay queued; the line gives the budget as the reason, also within it | true; with three tiles or fewer none need stay queued. R1's report shows 3 requests, then 120 queued and 0 in flight |
| It stood before; not repaired; the run shows it; the node holds it | true |
| View already whole | true; a new first look ends it too |
| Consequences; Reopen | true; no test, run or order at HEAD meets the reopen condition |

**The whole note, as I would write it:**

## Appended note, 2026-12-25 (the advisor's ruling under the delegation of 2026-11-13): a Cancel also drops the view that waits to be planned

> **Trigger.** The note of 2026-12-23 on the automatic fit left one case: a Cancel pressed while a view waited to be planned did not stop that plan, and filling started again by itself. The piece `a-cancel-inside-the-wait-after-a-move-or-a-fit-does-not-hold` is the answer. **What changes.** A Cancel now also drops the view that waits to be planned, a move's or a fitted view's, and a fit that comes after the Cancel starts no plan unless a later move was planned or waits. The stopped sentence then stands until a later change of the view is planned, a new first look begins or the session ends. Amendment 2 (a) says that future planning is unaffected. This note reads that as follows: the plans of later changes of the view and of new first looks keep the rules they had, and only the plan of a view that was waiting when Cancel was pressed is dropped. It does not say that every later change is planned, or that a later plan fills its view; the cases where that is not so stand below. **What does not.** What a Cancel stops otherwise, the first look of an open that it does not stop, the latch, the protection, the cover, the fit and the sentences are unchanged. **What is left.** A move made after the Cancel, while no tile frame exists, is not planned if its wait ends before the first look does; once a tile frame exists, a later move is planned. After a Cancel stopped a tile that had delivered rows and whose latest stream had not failed, a later plan whose view covers that tile, before it has been loaded whole, sets the over-budget latch, because the latch counts a tile stopped before its end. The first of that plan's tiles are asked for; any others stay queued and are not asked for while the latch stands, and the status line gives the render budget as the reason, also where the view lies within it. This stood before this change, which does not repair it. The run in `state/consults/2026-12-24-a-cancel-just-after-a-move-run-r1-and-the-over-budget-line-after-a-cancel-third-start-tester-report.md` shows the outcome; the cause is read from the code; the node `over-budget-sentence-stays-up-through-a-fill` holds it. Where the view shown was already whole, the stopped sentence still says that the rest was not loaded, until the next plan or a new first look. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** A tile request after a Cancel, with no later change of the view and no new first look before it, reopens this as a defect.

Each changed clause is checked in the table above. An ADR amendment is a red-line text, so these words are a proposal for the advisor and are not to be applied by a worker unasked. Named, not in the words: order 17's look that fails with no row.

### Texts that should stay true
- **Item 39:** true. **Item 68**, text and comment: true; its Cancel clause is order 17. **Item 110:** true; its Cancel order has the press before the move. **Item 113:** true.
- **L2, L4, AF4:** true. **L3:** true, but "Filling resumes" can stop after the first tiles when the press stopped a tile with rows (order 11). As before; the node holds it.

### What a Cancel means for the user (form, section 1; not a string of the app)

| Clause | Reading |
|---|---|
| Cancel stops filling the map for the view on the screen | true where a frame exists; on a first open the running load goes on, as its own sentence says |
| starts again when you move or zoom | true, with the exception it names; order 11 can stop it early |
| when you make the map larger after a move or a zoom | true, when the map then shows ground beyond the area last asked for |
| when you apply or clear a filter | true |
| **colour by another column** | **untrue in most cases**: only while the status bar says that attributes were not held |
| open a file | true |
| the exception on a first open | true |

True words for the fifth: "colour by another column while the status bar says that attributes were not held". The row "Apply, Clear, a card change, Colour by" of section 1's second table has the same width.

### Any other text made untrue
None found. The search (r-07-search.sh) took every span with cancel, relinquish or "filling stopped" near wait, pan, zoom, move, fit, plan, resum or next, without export and publish. It covered KNOWN-LIMITATIONS.md, the walkthrough, README.md, the e2e README, docs 00 to 14 and every ADR. 71 lines, read. In the source comments, none was made untrue either.

## Check 8. Sights and claims
Sights 1 to 6, 8 and 9: clear.
- 9: R1's report was committed as 750fc688f, an ancestor of HEAD, before c7837dc46.
- 7: clear for the range, which holds no ADR line. It must be read again on the fenced note.

| Claim | May it be said |
|---|---|
| C1 | yes, with order 17 excepted as written, and the refused Apply (D2) beside it |
| C2 | yes, read as "a stopped sentence stands": at a first look's end "stopped, load runs" becomes "stopped" with no act, by design |
| C3 | yes (H3) |
| C4 | yes (H2) |

## Check 9. The human's three rules
- Opening a tool never moves the map: not touched. The line writes no camera.
- Scrolling never changes a control that is not open: not touched. No control or scroll handler is in the diff.
- An operation says which records it will use, and how many: not touched. Cancel takes no records, and its sentence still gives the count kept.

## Check 10. Posture
Posture (a): docs/09 — changes nothing.
Posture (b): the data plane's admission of a consumer, ADR-019 and ADR-020 — changes nothing. No new ticket, origin or stream; fewer requests are made.
Posture (c): the page's calls, its commands and capabilities/ — changes nothing. default.json is untouched and no command is added.

## Findings
None blocks.
- **D1, Documentation.** The form's order 24 says the failure is not told. Untrue since pull request 489, except of the status line. Correct it in the closing amendment.
- **D2, Documentation.** The refused-Apply order is not in the form. Record it by the words above, or in the closing amendment. It is the same on the base and needs a press inside one round trip.
- **D3, Documentation, must be done before the merge.** Item 64's old clause and the sentence in ADR-028 are untrue at HEAD until the fenced words land in this pull request. The note as drafted has four clauses to change.
- **D4, Documentation.** The form's "colour by another column" is too wide. Carry the true words wherever that sentence is used again.
- **D5, Documentation, in the worker's report only.** Its first line gives the session file 113 changed lines. The session has 7, the test file 106, and 113 is their sum.
- **E1, Evidence, does not block.** H4 does not assert the set-up the form names, that no plan ran before the press. Its red on the base and under MA still shows that the wait was open. Optional: assert `rig.plans()` against `plansAtFit` before the press.
- **E2, Evidence, does not block, older than this piece.** No test guards `reissueUnrestricted`'s drop of a waiting move (check 4, the lead).

## To the advisor, in one place
1. The words of item 64's comment and of the ADR-028 note, from the tables above.
2. D1, D2 and D4, for the closing amendment.
3. Whether E2 becomes a node.

## Departures of mine
- In several read-only calls I used `cd` into folders under D:/wt and D:/wt-data, against the brief. No write came of it.
- The bounds script's two failed lines, as told in check 1.

## Files read
- **Checkout:** the session file; the test file; tileViewportStreamManager.ts, residencyStatus.ts, App.tsx, WorkingCanvas.tsx, viewportBbox.ts, tileResidentSet.ts, styles.css and candidateArmSession.test.ts, in parts.
- **MAIN:** the form; ruling ADV-2026-12-24-67; both form gates; R1's report; the architect's read; the report on what brings the view back; ADR-028; KNOWN-LIMITATIONS.md; the walkthrough; PLAN.yaml, one node; default.json; docs/01, docs/09, ADR-020 and the other searched texts by their hits.
- **Worker:** the report, the diff, w-08-r2a.log, w-09-r3.log, drive-r2.mjs, the run scripts, the mutation diffs and one picture.

## Floors and tree
- Start, every hold and end: "/c above floor", "/d above floor", rc 0.
- Final: porcelain empty, HEAD c7ad69ef74df30353077de9fe800177eb17d77eb, `diff --exit-code HEAD` 0. No hold of mine stands and nothing of mine runs.

REPORT PATH: state/consults/gates/2026-12-25-a-cancel-just-after-a-move-holds-build-gate-reviewer.md

No call was refused.

---

**Filed by the custodian as the gate gave it, unchanged. The session that ran it stopped from outside and was resumed; the report says what was checked on return.**
