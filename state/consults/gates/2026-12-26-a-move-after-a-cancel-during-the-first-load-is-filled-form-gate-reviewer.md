VERDICT: PASS WITH NOTES — a move after a Cancel during the first load is filled, form gate, reviewer: blocking 9 (all nine closed by the pairs R1, R3, R5, R18 to R23); corrections 24; facts right 10 of 10; orders right 23 of 24, an order missing 5, falsely complete 0; tests that hold 7 of 7; mutations red as named 6 of 6; status sentences whose showing changes 10, of them the human's or approved by the human 10, untrue where newly shown 0, differences from section 2.5 4; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form.md against bc11dfd9c62dd7eab3c5211b8327e80c3175b089 and main at 190e72e11678a451d8f509ee60548b51155b8af1

Every outcome below is a PREDICTION from reading. Nothing was built or run. Form hash and size, and both commits, matched.

## What blocks
No design fault. The eight lines are right, and so is their guard.
- **Correctness (words of claims):** C1 (R1), C5 (R3) and row 17 (R5) say more than the code would do.
- **Evidence:** a head start in which the fault is not repaired is void by the form, so it can never be counted (R20). The base rule can give a false stop (R19). One stop is not decidable from what the driver prints (R18, R21). The stop at a ninth changed line fires on the form's own change (R22, R23).

None of these sentences is the human's.

## Answers

**1. Section 0.** Ten of ten right.

Search for fact 5: `grep -rnE "lastEmittedRelinquishedUntiled|relinquishClearPending"` over `frontends` and `renderer` (ts, tsx, mjs; no node_modules, no dist).
- `lastEmittedRelinquishedUntiled`: set in `emitResidencyRelinquished` (true if a look holds a handle). Read and cleared in the look's `onTerminal`. Cleared in the plan part of `handleViewportChange` and in `reissueUnrestricted`.
- `relinquishClearPending`: set in `relinquishFill` alone. Read in term (vii). Read and cleared in the plan part of `handleViewportChange`. Cleared in `reissueUnrestricted`.
- All other hits are comments or recorded mutations in tests.

Limits of "exactly" in fact 5, both harmless:
- It stays true after `stop` or a session end, where `onCameraChange` never answers `no-frame`.
- With no frame, between an Apply and its ticket, a press reads the earlier look's handle. A later move clears both flags and the new look's end plans.

**2. Section 2.1**
- Clean end: the existing block plans the shown box.
- Failure before rows: the failed-load sentence. Failure after rows: the frame is made and the part-failed sentence comes.
- `emitResidencyRelinquished` sets the flag afresh at a second press. `reissueUnrestricted` clears both flags anyway.
- `cancelPendingViewportChange` drops the wait, so the new block does not run.
- `stopped` and `session-ended` are answered before `no-frame` and return as today; `planned` is untouched. The baseline arm does not use this session.
- The event fires only while "Tile filling stopped …" stands, so it cannot empty a failed-load sentence.
- One gap: if the first load is already over the render budget, the line is empty until its next batch or its end (R10).

**3. The orders.** 23 of 24 hold. Row 17 is right only for a failure before rows: a look that fails after rows makes the frame, and the move is then planned, today as after (R5).

Missing, none blocking: rows 25 to 28 of R6, and the Apply case under answer 1. On your list:
- Press before a handle: no button is drawn on an open.
- Press, move, press in one wait: row 8, holds.
- Fit after the wait: row 1.
- Two looks, one relinquished: the reissue clears both flags, and an earlier look's end is not read as current.
- A project opened with a filter: as an open.

**After the piece, no order found says that every feature is shown while something of the view is missing, asks for a view the user did not show, or starts filling after a last press with no later change of the view.**

**4. Section 4.1.** All seven can be built with the three additions of section 3.
- Red on the base for the reason given: N1, N2, N4, N5. Green: N3, N6, E2.
- NA: N1, N2, N4, N5. NB: N3 (and H2). NC: N1, N2, N4; N5 stays green, since the failed event is not held back by the stopped sentence. ND: N6. NE1 and NE2: E2, each at the line named.
- E2: I found no other test for that call in `reissueUnrestricted`. The test on `cancelPendingViewportChange` guards the other caller.
- Missing: order 3, which C1 itself names, and order 16, a sentence shown newly (R14 to R17).

**5. Section 4.2.** I listed every `relinquishFill` and press in the session's test files, and `filter-cancel` in all shell tests. No existing test presses with no frame and then moves, so none should turn red. Nearest: both "U-FL2 (a)" cases, the two frameless-bootstrap tests, the orphan test S-C, LB3 and H1 to H4. In each, no move's wait ends between the press and the look's end.

**6. Section 5**
- The two valid-start rules do not let in the same kind of start. At the head, "Filling stopped …" makes a start void, and that is exactly what the unrepaired fault shows.
- **What tells the two apart is the gap** from the last move to that sentence. Under the wait: the look ended inside it. Clearly over: the fault, a stop.
- A timer can fire late, so between 120 and 250 ms neither can be said: void, at both ends.
- A fit that replaces a waiting move starts the wait again, so the gap must count from it.
- The fit's `view-state` line can be told from the wheel's: target 0, 0 and a new origin.

**7. Comments and notes.** Section 2.2 items 1 to 5 are true; one more comment is due (R4). All 23 passages I compared stand once each in ADR-028, `KNOWN-LIMITATIONS.md`, the walkthrough or the code. Further passages: the note of 2026-12-24 (R12) and the wider reach of item 113's comment (R13). Walkthrough L2 to L4 stay true. Of items 7, 56, 68, 107 and 110 I read the headings only.

**8. Section 7.** Eight lines come and one goes: nine by "added plus removed", not eight. The test estimate holds, also with N7 and N8 (about 35 lines more).

**9. Section 9.** Right. The second piece changes only the loop over the tiles stopped in flight, and with no frame there are none.

**10. Posture**
- (a) docs/09: changes nothing.
- (b) ADR-019 and ADR-020: changes nothing; each tile request still mints its own ticket.
- (c) `capabilities/default.json`: changes nothing.

## The two columns
"Press-move" is a move after the last press whose wait ended while the first look ran. H: the human's words; A: approved by the human.

| Sentence | No longer shown | Newly or sooner; true? |
|---|---|---|
| "Showing all features in view. N features loaded, including any outside the view." (A, the advisor's words) | – | orders 1, 2, 4, 5, 9, 13, 19, 20, 22, 23, 28; true |
| "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." (A) | – | the same, where the cover was cut; true |
| "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." (A, with the human's phrase) | – | order 16, or a tile of the new plan fails; true |
| "The map couldn’t load data from this file. Reopen the file to try again." (H) | – | order 15; true |
| "The map couldn’t load data from this file. To try again, open another file or project, then open this project again." (first H, second the advisor's) | – | order 15 in a project; true |
| "Showing N features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." (A, the advisor's words) | – | order 24, also while the first look runs; at rest over the budget; true |
| that, then " Filling is paused until the next pan or zoom." (A) | – | as above, tiles waiting; true |
| that, then " Filling has finished for this view — the render budget is full; pan or zoom to see other areas." (H) | – | as above, none waiting; true |
| "Filling stopped — showing N features already loaded; the rest of this view was not loaded." (A) | from the look's end, after a press-move | nowhere |
| "Tile filling stopped — showing N features already loaded; this view's first data load is still running and Cancel does not stop it." (H, own trim) | from the end of that wait | nowhere |
| empty line | – | from that wait's end to rest, or to a budget or failed-load sentence |
| "The map couldn’t load data for this view. Pan or zoom to try again." (H); the budget line with a total (never reached); the baseline arm's ceiling line | no change | no change |

**Differences from section 2.5:** (1) orders 13 and 19 are missing at the complete sentence (R8); (2) the budget sentence comes during the first load too (R9); (3) the empty line also ends at a budget or failed-load sentence (R7); (4) the dev-only ceiling line is not listed. No difference in who worded what.

## The pairs
Script output: "pairs parsed 24 of 24; blocking 9 (R1 R3 R5 R18 R19 R20 R21 R22 R23); form lines named 24; faults 0; bytes 14788" and "PASS".

R1 | BLOCKING | section 1, C1
OLD
```
- **C1.** After a press with no frame, a later move makes the view shown at the look's clean end be asked for, once, with no further act. *False if* no plan or two plans follow that end (order 3: one, at the wait's end).
```
NEW
```
- **C1.** After a press with no frame, a later move makes the view shown at the look's clean end be asked for, once, with no further act, where that look leaves a tile frame and the map has a size. *False if*, there, no plan or two plans follow that end (order 3: one, of the moved view, at the wait's end).
```
R2 | NOT BLOCKING | section 1, C4 (a complete sentence can stand for one wait after any move, a gap already declared)
OLD
```
- **C4.** No complete sentence stands over a view that was not filled. *False if* one comes while a tile of the shown view is not whole.
```
NEW
```
- **C4.** No complete sentence comes over a view that was not filled. *False if* one comes while a tile of the shown view is not whole.
```
R3 | BLOCKING | section 1, C5
OLD
```
- **C5.** From the end of the move's wait no stopped sentence stands, until a new press. *False if* one does.
```
NEW
```
- **C5.** Where the move's wait ends while the first load still runs, no stopped sentence stands from then on, until a new press. *False if* one does. Where the wait ends after that load has ended, the piece changes nothing.
```
R4 | NOT BLOCKING | section 2.2, item 3
OLD
```
3. The docs of `relinquishClearPending` and `lastEmittedRelinquishedUntiled`: each gains this second place where it is cleared, with no plan.
```
NEW
```
3. The docs of `relinquishClearPending` and `lastEmittedRelinquishedUntiled`: each gains this second place where it is cleared, with no plan. The same for the comment above `relinquishClearPending = true` in `relinquishFill`, which names only the next fresh plan.
```
R5 | BLOCKING | section 2.4, row 17
OLD
```
| 17 | press, the look fails, a move | nothing | "Filling stopped …"; as today | yes |
```
NEW
```
| 17 | press, the look fails before any row, a move | nothing; no frame | "Filling stopped …"; as today | yes |
| 17a | press, the look fails after rows, a move | the moved view, at once: a frame exists; as today | "Filling stopped …" up to then, then fill's own | yes |
```
R6 | NOT BLOCKING | section 2.4, after row 24
OLD
```
| 24 | press, move, the look goes over the render budget | as in an open with no press | the budget sentence, which the stopped one hides today | yes |
```
NEW
```
| 24 | press, move, the look goes over the render budget | as in an open with no press | the budget sentence, which the stopped one hides today | yes |
| 25 | press, move, the look fails before any row, the wait still open | nothing; no frame; as today | "Filling stopped …" | yes |
| 26 | press, move, the look fails after rows, the wait still open | the moved view, at the wait's end; as today | "Filling stopped …" up to then, then fill's own | yes |
| 27 | press, move, the look ends clean with no geometry, the wait still open | nothing; no frame; as today | "Filling stopped …" | yes |
| 28 | press, a move away and a move back to the view at the press | that view, once: a move is a later change of the view, wherever it ends | fill's own | yes |
```
R7 | NOT BLOCKING | section 2.5, the empty line
OLD
```
| the empty line | — | nowhere | from the end of that wait until the fill rests; in order 18, and where the map has no size, until a later act |
```
NEW
```
| the empty line | — | nowhere | from the end of that wait until the fill rests or a sentence on the budget or on a failed load comes; in order 18, and where the map has no size, until a later act |
```
R8 | NOT BLOCKING | section 2.5, the complete sentence
OLD
```
| "Showing all features in view. N features loaded, including any outside the view." | the advisor's, in the human's approved ADV-2026-12-06-14 | nowhere | when the view has filled: orders 1, 2, 4, 5, 9, 20, 22, 23 |
```
NEW
```
| "Showing all features in view. N features loaded, including any outside the view." | the advisor's, in the human's approved ADV-2026-12-06-14 | nowhere | when the view has filled: orders 1, 2, 4, 5, 9, 13, 19 where the larger map is reported, 20, 22, 23, 28 |
```
R9 | NOT BLOCKING | section 2.5, the budget sentence
OLD
```
| "Showing N features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." | the advisor's, in the same approved message | nowhere | order 24, and at rest where the filled view is over the budget |
```
NEW
```
| "Showing N features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." | the advisor's, in the same approved message | nowhere | order 24: from the first load's next batch over the budget after that wait, or at its end; and at rest where the filled view is over the budget |
```
R10 | NOT BLOCKING | section 2.6
OLD
```
- The case of §2.2 item 5.
```
NEW
```
- The case of §2.2 item 5.
- Where the first load was over the render budget before the move's wait ends, the line is empty from that end until the load's next batch or its end, and does not say that parts are not drawn. The new block sends no status of its own.
```
R11 | NOT BLOCKING | section 2.8, the count
OLD
```
It supersedes two passages by name:
```
NEW
```
It supersedes three passages by name:
```
R12 | NOT BLOCKING | section 2.8, a further passage of ADR-028
OLD
```
- **The note of 2026-12-23** on the automatic fit: "Where no tile frame exists when the wait ends, the clean end of the first look plans the shown view, as before, unless a Cancel came first." It now needs a Cancel after the last change of the view.
```
NEW
```
- **The note of 2026-12-23** on the automatic fit: "Where no tile frame exists when the wait ends, the clean end of the first look plans the shown view, as before, unless a Cancel came first." It now needs a Cancel after the last change of the view.
- **The note of 2026-12-24** on a failed first look, in "What is left": "Once a plan has run, or after a Cancel, a failed first look is told only in the session log". The note of 2026-12-25 already changed it for the strip and Problems. After a Cancel and a move whose wait is over, the status line tells the failure too (orders 15 and 16).
```
R13 | NOT BLOCKING | section 2.8, item 113's comment
OLD
```
- Its source comment says that a pan or zoom during the first load after an open "does not change what the status bar says of that load". After a Cancel it now does.
```
NEW
```
- Its source comment says that a pan or zoom during the first load after an open, or during a later one while the map has loaded nothing since the open, "does not change what the status bar says of that load". After a Cancel it now does, in both. Its clause on the Cancel case after an Apply or a Clear needs the same limit as the bullet: no move after the press.
```
R14 | NOT BLOCKING | section 4.1, two tests
OLD
```
| `a waiting move, E2: a new first load with the view kept drops it, and the load's end plans the shown view` | `settled(null, false)`; `moveTo(W)`; in the same turn `reissue(null, false, { keepCamera: true })`; `afterWait`; `lookBatch`; `lookEnd`; drain as N1 | no plan while the look runs; one plan from its end on, of the shown box; `expectFilled` | green | NE1, NE2 |
```
NEW
```
| `move after a Cancel, N7: a first load that ends inside the move's wait leaves the plan to the wait's end` | open; `lookBatch`; press; `moveTo(W)`; in the same turn `lookEnd`; then drain as N1 | right after `lookEnd` "Filling stopped …" and no plan; then one plan, of the moved box; `expectFilled` | green | NF |
| `move after a Cancel, N8: a first load that fails after rows is told as partly failed` | open; `lookBatch`; press; `moveTo(W)`; `afterWait`; `lookFail` | "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."; no plan | red | NA, NC |
| `a waiting move, E2: a new first load with the view kept drops it, and the load's end plans the shown view` | `settled(null, false)`; `moveTo(W)`; in the same turn `reissue(null, false, { keepCamera: true })`; `afterWait`; `lookBatch`; `lookEnd`; drain as N1 | no plan while the look runs; one plan from its end on, of the shown box; `expectFilled` | green | NE1, NE2 |
```
R15 | NOT BLOCKING, with R14 | section 4.1, below the table
OLD
```
N3, N6 and E2 are green on the base by reading: N3 and N6 guard against doing too much, and E2 guards a line that no test guards today. The other four are shown red on the base before the product lines are written.
```
NEW
```
N3, N6, N7 and E2 are green on the base by reading: N3 and N6 guard against doing too much, N7 guards order 3, and E2 guards a line that no test guards today. The other five are shown red on the base before the product lines are written.
```
R16 | NOT BLOCKING, with R14 | section 4.3, the mutation of N7
OLD
```
- **ND:** in the new condition, `relinquishClearPending` in place of `lastEmittedRelinquishedUntiled`.
```
NEW
```
- **ND:** in the new condition, `relinquishClearPending` in place of `lastEmittedRelinquishedUntiled`.
- **NF:** in `handleViewportChange`, after `if (stopped) return;`, add `if (relinquishClearPending) return;`. Red in N7 at the plan after the wait. N1, N2, N4, N5 and N8 go red too, and so may tests of the first Cancel piece.
```
R17 | NOT BLOCKING, with R14 | section 5, Tests
OLD
```
**Tests.** On the base: the new tests, four red and three green as §4.1 says. At the head: all green; then the mutations; then the shell's whole verify.
```
NEW
```
**Tests.** On the base: the new tests, five red and four green as §4.1 says (so in step 5 of §9 too). At the head: all green; then the mutations; then the shell's whole verify.
```
R18 | BLOCKING, with R21 | section 5, the driver
OLD
```
**App, one run at the base and one at the head,** two valid starts each. A start is a page reload and a fresh open. The driver starts from the one of the run of record on a Cancel after a move; its new hash is recorded. As soon as `button.filter-cancel` stands, it clicks it by the real mouse and then turns the wheel one notch over the map. It stamps with the page's clock each text of `.residency-status`, each `view-state` line and each `viewport_query` that has an area. It prints whether the map's fit came before the press or after the move. No other act follows until rest.
```
NEW
```
**App, one run at the base and one at the head,** two valid starts each. A start is a page reload and a fresh open. The driver starts from the one of the run of record on a Cancel after a move; its new hash is recorded. As soon as `button.filter-cancel` stands, it clicks it by the real mouse and then turns the wheel one notch over the map, away from the map's centre. It stamps with the page's clock each text of `.residency-status`, each coming and going of `button.filter-cancel`, each `view-state` line and each `viewport_query` that has an area. It prints whether the map's fit came before the press or after the move: the fit's `view-state` line has the target 0, 0 and a new origin, and the wheel's has not. No other act follows until rest.
```
R19 | BLOCKING | section 5, the base
OLD
```
- *base:* "Filling stopped …" came 120 ms or more after the last such line; if it came earlier, the look ended inside the wait (order 3);
```
NEW
```
- *both:* the gap is the time from the last such line, or from the fit's line where that came less than 250 ms after it (the fit then starts the wait again), to the first "Filling stopped …" after the press. A gap under 250 ms makes the start void: the look ended inside the wait (order 3), or the wait's timer may have been late;
- *base:* "Filling stopped …" came, and the gap is 250 ms or more;
```
R20 | BLOCKING | section 5, the head
OLD
```
- *head:* the line went from "Tile filling stopped …" to empty with no "Filling stopped …" between them; if that sentence was seen, the look ended inside the wait;
```
NEW
```
- *head:* either no "Filling stopped …" came after the press, or it came with a gap of 250 ms or more. The second is a valid start that shows the fault: a stop, never a void;
```
R21 | BLOCKING | section 5, stops
OLD
```
**Stops, to the advisor:** R1 shows an area request in a valid start (the fault is not shown; no code is written); R2 shows none, or a stopped sentence after the look's end; a complete sentence over cells not drawn; no file gives two valid starts; the need for another product line, a second product file with code, or a string.
```
NEW
```
**Stops, to the advisor:** R1 shows an area request in a valid start (the fault is not shown; no code is written); R2 shows none, or a "Filling stopped …" with a gap of 250 ms or more; a complete sentence before the first area request, or while `button.filter-cancel` stands; no file gives two valid starts; the need for another product line, a second product file with code, or a string.
```
R22 | BLOCKING | section 7, the session's row
OLD
```
| `residency/candidateArmSession.ts` | 30, of them 8 of code | 44, of them 8 of code |
```
NEW
```
| `residency/candidateArmSession.ts` | 30, of them 9 of code (8 added, 1 removed) | 44, of them 9 of code |
```
R23 | BLOCKING | section 7, the one stop
OLD
```
An overrun is class 8; this table is not edited. **One stop:** a ninth changed line of product code, a line of code in a second product file, or more than 300 test lines.
```
NEW
```
An overrun is class 8; this table is not edited. The comment of term (vii) stands on a line of code; a change of that comment alone counts as comment. **One stop:** a tenth changed line of product code, a line of code in a second product file, or more than 300 test lines.
```
R24 | NOT BLOCKING | section 8, item 7 (with R5)
OLD
```
7. The stopped sentence cleared by a move after the look has failed.
```
NEW
```
7. The stopped sentence cleared by a move after the look has failed, while no tile frame exists.
```

## To the advisor
1. The empty line over a load already past the render budget (R10): left as named, or one more product line that tells it sooner.
2. The two added tests (R14 to R17): taken, or C1 kept without a test of order 3.
3. Item 113's shown bullet needs new words after the build gates, as the form says.

**To the custodian (Documentation, before the commit):** the form names the architect's read under `state/consults/`. That file is not on main at the commit read; it must be filed with the form or before it.

## Files read
- The form.
- Under D:/wt/cancel-build-1224: `candidateArmSession.ts`, `residencyStatus.ts` and `candidateArmSession.fitAfterMove.test.tsx` whole. Parts of `candidateArmSession.test.ts`, the loadFailed, refusal and viewShown tests, `App.tsx`, `WorkingCanvas.tsx`, `extent.ts`, `tileViewportStreamManager.ts`, `debounce.ts`, `renderTrace.ts`, `loadFailure.ts`, `liveTicketSet.ts`, `FilterPanel.tsx`, the style sheet. ADR-028 (Amendment 2, Amendment 4's end, the notes from 2026-12-22). ADR-019's Decision, ADR-020's headings, docs/09's first part, `capabilities/default.json`. `KNOWN-LIMITATIONS.md` items 64 and 113, the walkthrough's Cancel rows.
- Under D:/wt/read-main-190e72e1: both directives, both Cancel forms, the node. AUTONOMY sections 21 and 31 and the template's classes by search.

**Not read:** the other gate's report, the architect's read, the driver of the run of record, the body of ADR-006, ADR-020's Decision, the release branch, the several-features code.

**Departures:** one call began with a change of directory to the root (all paths were full). Several source files and some outputs ran past 200 lines. One search printed more than the tool shows; it was narrowed and asked again, the saved copy not opened. One read-only look at the main checkout (its log, and a file list of `state/consults`) left the paths named. The scripts and the pairs are in D:/wt-data/mc-fgate-1226/r.

REPORT PATH: state/consults/gates/2026-12-26-a-move-after-a-cancel-during-the-first-load-is-filled-form-gate-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged; the blocks of the pairs are taken from the reviewer's own file. The architect's read that it asks for is filed with this ledger.**
