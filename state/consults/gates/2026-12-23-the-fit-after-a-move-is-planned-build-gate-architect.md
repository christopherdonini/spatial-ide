VERDICT: PASS WITH NOTES — the fit after a move at 1ebb48a2a; constitution kept; ADR-028 kept; the note 13 of 13 hold; item 64 true at HEAD; sights clear; §2 1 finding (comment words, not code); a false complete by reading none, besides the two not claimed; posture (a) changes nothing (b) changes nothing (c) changes nothing; ADRs hold; new ADR none.

Reviewed: `cut/the-fit-after-a-move-is-planned @ 1ebb48a2ac20dbeb04558a3175f4d9d55f356ab2`, over BASE 93120d8cd6ea1a4f774b1e39be70844eace870af.
Correctness: pass. Evidence: pass. Documentation: three findings (D1 to D3), to be fixed in this pull request before the merge, with no re-gate.

REPORT PATH: state/consults/gates/2026-12-23-the-fit-after-a-move-is-planned-build-gate-architect.md

I ran nothing and computed no hash. Every verdict below is by reading. Where a run is named, it is the worker's.

"The session" is `frontends/shell/src/residency/candidateArmSession.ts`, "the canvas" is `frontends/shell/src/canvas/WorkingCanvas.tsx`, "the block" is the new `if` in `ingestAndMaybeEstablishFrame`, and "F" is the fitted view. "V" is the view a move asked for.

## 1. The constitution: kept

- **docs/01 principle 7:** kept. The block sets a flag and hands a box to the existing wait. It awaits nothing and blocks no frame. The plan it causes is an ordinary one, and `relinquishFill` stops it once it runs. A Cancel inside the wait does not stop it. The form's §2 names that, and it has its own node.
- **docs/01 principle 8:** kept better. A sentence that said more than the app knew is gone in the reported case.
- **docs/02:** kept. The change is in the shell only, with no control-plane, data-plane or MCP surface.
- **ADR-006:** class 1. The change is session-derived state. It is no workspace mutation and no side effect, and nothing is called undoable.
- **ADR-010 rule 5:** kept better. The view replaced by the fit is no longer passed off as whole. No cache takes part in a transaction.
- **ADR-010 rule 6:** kept. There is no new constant. The added plan runs under the manager's existing limits on streams and queued tiles.
- **ADR-010 rule 7:** kept. No new async entry point. An error in F's plan takes the path of any plan after a move.

## 2. ADR-028, against the code that lands

| Clause | At HEAD |
|---|---|
| Decision: residency, the grid, eviction, de-duplication, picking | kept; none is in the diff |
| Decision: over budget is a declared, labelled partial view | kept; the plan reads the state as after a move |
| Clarification 2 (what a camera change plans) | kept; F enters by the same `debounced` and the same `handleViewportChange` |
| Amendment 1 | kept, not touched |
| Amendment 2, the look's end plans the shown view when nothing else did | kept; `hasPlanned` and the terminal's guards are not in the diff (P6) |
| Amendment 2, completeness is said only of a view that was asked for | kept better, for a view the fit placed |
| Amendment 3, with its consequence 5 | kept; the note declares the change for later comparisons of arms |
| Amendment 4 | kept, not touched |
| Notes of 2026-09-09 and 2026-09-13 | kept |
| Notes of 2026-12-22 (leads B and C; lead A) | kept; `isFillComplete`, `isTileWhole` and the retry path are not in the diff |
| ADR-010 rules 5 and 6 | kept, as in part 1 |

**Reopen condition 2 of Amendment 2** stands answered for the case that met it. The two ways the piece does not cover (a window enlarged after the fit, and a map of no size at the fit) are stated in the note under "What is left".

## 3. The note, item 64 and its source comment

**The note, clause by clause.** By the worker's script and by my eye, the appended text is the fenced text.

1. *The reopen condition was met by a run:* holds. The tester's report of 2026-12-22 has the complete sentence with thousands of cells of the shown view not drawn.
2. *This piece is the answer:* holds.
3. *F takes the replaced view's place in the ordinary wait, and is planned when it ends:* holds. The block, `debounced` (the last box wins) and `handleViewportChange`; P1 to P5. One corner falls outside it: a Cancel between a reissue and its mint, after V was planned. The reissue has set `hasPlanned` false, so neither half of the condition is true and F stays unplanned. The stopped sentence stands there, never the complete one. It needs timing inside one request's round trip, and §2 names it, so it does not block.
4. *A later move or a new look takes its place:* holds by reading. `onViewportChanged` gives the same wait a new box, and `reissueUnrestricted` cancels the wait.
5. *With no tile frame at the wait's end, the look's clean end plans the shown view, unless a Cancel came first:* holds by reading. The manager answers `no-frame`, and the terminal's guards (iii) and (vii) stop it after a Cancel.
6. *No completeness claim while F waits:* holds. `settledState` reads the pending change, and `emitResidencyStatus()` follows the block in the same call. P1, P3 and P4 test it, and M6 reddens them.
7. *The latch, the protection, the cover and the fit are unchanged:* holds. None is in the diff.
8. *An enlarged window can show area not asked for until the next move:* holds. `lastQueriedRef` is null after the fit, so `viewportAfterResize` asks for nothing.
9. *A Cancel in the wait does not stop the plan if a frame exists at its end, as after a move:* holds. `relinquishFill` never cancels the wait. P8 tests it.
10. *A map of no size at the fit leaves F unplanned:* holds. `shownViewportBbox` answers null.
11. *Class 1, no wire change, no performance claim:* holds.
12. *Later comparisons declare the change, by Amendment 3's consequence 5:* holds.
13. *The Reopen paragraph:* holds, and nothing the note leaves meets it. An enlarged window shows more than the area shown at the fit. A map of no size is left out by the paragraph's own words.

**Its place:** right. It comes after the notes of leads A, B and C, and it contradicts none of them.

**Item 64 at HEAD:** true. In the narrow first-open case, the wait plans the shown view when it ends, so its sentences hold again within one ordinary wait of the load's end.

**Item 64's source comment, the added clause:** true.
- *A Cancel pressed while a fitted view waits:* true. `relinquishFill` leaves the wait running.
- *After an automatic fit replaced a move:* true. That is the block's condition.
- *Leaves that view to be planned when its wait ends:* true, through `handleViewportChange`.
- *If a tile frame then exists:* true, and needed. Without one the manager answers `no-frame`.

**A choice for the advisor's fence, not a finding.** The comment's older words are also too wide for a Cancel pressed just after an ordinary move, today as before. These words would cover both cases: "(the exception: a Cancel pressed while a moved or fitted view waits leaves that view to be planned when its wait ends, if a tile frame then exists)". The words as landed are true and may stand.

No other byte of `KNOWN-LIMITATIONS.md` is in the diff.

## 4. §8, line by line

- A write of the camera: clear. The block only reads `shownViewportBbox`.
- A change to `fitToExtent`, `lastQueriedRef` or the look's terminal guards: clear.
- A plan started by a batch whose fit replaced no planned or waiting view: clear (the condition; P6, P7).
- A changed string: clear. No word of a string changed, and no code that builds a shown line changed.
- A changed shown word of `KNOWN-LIMITATIONS.md`: clear.
- A file of the not-edited list in the diff: clear. The six files are those of §7.
- A claim of speed: clear.

§7 is kept: 526 of 579 lines in 6 files, and no file is over its own ceiling. An empty §10 is right.

## 5. §2 against the code that lands

**The code:** the two blocks are as §2 gives them. `cameraFitted` is answered from `renderedByAutoFit`. The session is its one product caller.

**The comments:** the four corrections §2 lists are there and true, but for one condition (D1). One statement of §2 is not met: "The source comment says these" (D2).

**The seam:** the session learns one boolean from the canvas, plus the box the canvas already answered. I read both sides. P1 proves it through the real canvas and the real `pushTileBatch`. No interface is imagined.

**Is there an order that shows a false complete?** I found none besides the two that §1 does not claim. Orders walked:
- **Apply or Clear, then a move that is planned, then the fit:** `hasPlanned` holds, so F waits and is planned.
- **The same with the move still waiting:** the pending change holds, and F's box replaces V's.
- **`applyFilter`'s second reset, and so a second fit:** the condition is met again, or the look's end plans F.
- **`applyFilter`'s early `cancelPendingDebounce()`:** the reissue follows in the same turn, so no cancelled wait leaves V's `hasPlanned` standing.
- **Cancel, then a move whose tile makes the fit:** P4.
- **Cancel inside the wait:** with a frame, F is planned (P8). Without one, the stopped sentence stands.
- **Cancel between a reissue and its mint:** F is unplanned and the stopped sentence stands.
- **A look that fails:** the failure sentence. It is never complete before a plan.
- **A move, a drag in progress or a new Apply inside the wait:** the newest view or the new look takes over.
- **Resize before the fit:** F is taken at the new size. **Smaller after it:** the shown area lies inside F.
- **`applyView` after an open, and Colour-by with `keepCamera`:** there is no fit, or the same rule applies to the one still to come.
- **First open with no move:** the look's end plans F once (P6).

## 6. What the user is told

- **From the fit to F's plan:** silence, or the over-budget sentence where that already stood. Main showed the false complete sentence here.
- **After F's plan:** the ordinary answer for a planned view.
- **Cancel's coming and going:** when V's tiles and the look have ended inside the wait, nothing is outstanding. The button then goes for at most one wait and returns with the plan. This is so after any pan today.
- **Cancel pressed inside the wait:** the stopped sentence stands to the plan, and filling then starts again. The stopped sentence was true while it stood. That a stop does not last is new after a fit that replaced a planned view. §2 names it, and it has its node.
- **After such a Cancel cut a tile short:** the plan can bring the over-budget line. This is so today after a Cancel and a move, and §2 names it.
- **A failed look with F waiting:** the failure sentence, then a retry by F's plan.

No sentence is shown at a moment when it is untrue and was not shown there before.

- **Item 7:** still true. The complete sentence is now true in more orders.
- **Item 39:** still true. F's plan does not set `lastQueriedRef`, so a later enlargement still asks for nothing.
- **Item 42:** still true. The plan does not touch the view box the app keeps.

## 7. The tests

| Claim | Test | Mutation that reddens it (worker's runs) |
|---|---|---|
| C1 | P1, P3 | M1, M3, M5, M6, M8 |
| C2 | P2, P5 | M1, M2, M5, M8 |
| C3 | P4 | M1, M3, M5, M6, M8 |
| C4 | P6 | M4 |
| C5 | P7 | M7 |
| C6 | P8 | M1, M3, M5, M8 |
| the seam | U1 | M7 |

Each test drives the claim it is named for. Each mutation reaches what §4 says it reaches, by the worker's table. I checked the logs of M6 and M8 against that table, and they agree. The reviewer repeats the runs.

**P8, can this test fail:** yes. The change is M8: the wait is given `outcome.fitAnchor` in place of the shown box. P8 then fails at its own claim, because the complete sentence comes while a tile of the shown view is not whole. The worker's log of M8 shows that failure. **Between the press and the plan**, the test asserts the stopped sentence at the press and that the next event is the plan's. It delivers nothing in between, and three guards each keep the complete sentence away alone. So that interval is held by reading alone, as §4 says.

**No test covers these, and the form names them:**
- a move or an Apply inside F's wait;
- a Cancel with no frame;
- a Cancel between a reissue and its mint;
- a failed look with F waiting;
- a map of no size;
- an enlarged window.

**No test covers these, and the form does not name them:** a second fit after the second reset, and Colour-by with a fit still to come. Both are harmless by reading, so no change is owed.

**R6:** all 20 attempts ended as predicted: every cell of the shown view drawn, the complete sentence, and no small drag needed. The two Clears ended with the honest over-budget sentence. §5 asks each attempt to say whether the moved view was planned or waiting, and "Both cases must occur". The report gives only the driver's "order held". The extract settles it:
- **Planned (14):** g01, g05, g08, g09, g11 to g16 and z1 to z4. The first request with an area came before the first batch.
- **Waiting (6):** g02, g03, g04, g06, g07 and g10. The first batch came within one wait of the gesture's end, and the first request with an area came only about one wait after that batch.

So both cases occurred and the stop is not met. The closing record should carry this reading (N1). The extract gives requests per attempt, not those after the fit apart. The end state proves the claim without that split.

## 8. The pieces behind this one: row 34's choice 1

1. Nothing here makes it harder. The shapes it will meet are `TileBatchIngestOutcome`, `pushTileBatch` and `ingestAndMaybeEstablishFrame`.
2. Its Amendments 1 and 2 already carry most of what this piece makes untrue: F4's last sentence, F9's last clause, §2.3's second half, the uncut case of §2.6, §0.5, and the runs of §5.
3. Not on that list: §2.6, "A look's cut **inside** the view on a reissue after a plan". Its "until the next camera change" also becomes conditional, because F's plan sets the flag again and `anyPartialInView` never names the look's key.
4. Amendment 1's last bullet ("F1 to F9" unchanged) no longer holds for F4 and F9. Amendment 2 is to be read over it.
5. One more order in which F stays unplanned, for Amendment 2's last bullet: a Cancel on a first open with no tile frame at the wait's end.
6. In the Cancel orders and the failed look, the line is a stopped or failed one without the guard's second half. The map of no size is the order where that half may still matter.

## 9. Posture and the form's statements

Posture (a): changes nothing.
Posture (b): changes nothing. No data-plane file, ticket or origin check is in the diff.
Posture (c): changes nothing. The same `viewport_query` in the same form, for at most one more plan per such fit; no command, and nothing in `capabilities/`.
Posture (d): no integration binary is reached. The change is shell TypeScript, tests and two documents.
ADRs: none needs a note beyond this one, an amendment or a new ADR.
Three rules: hold at HEAD. No operation, count or button changes, no control is touched by scrolling, and the camera is read and never written.

## 10. Findings

None blocks. D1 to D3 are must-fix before the merge. None is the human's wording, so the worker applies the words with no re-gate and the PR body lists them. They change comments only and fit the session file's ceiling (17 of 26 now).

**D1, Documentation.** The session, the block's second comment line and `relinquishFill`'s interface doc. Both say that the plan comes when the wait ends. On a first open whose wait ends with no tile frame, it does not come. Exact words:
- The block: "A Cancel (`relinquishFill`) inside that wait does not stop it: the debounce is not cancelled there, and its plan comes when the wait ends, if a tile frame exists then."
- The doc's end: "a Cancel inside that wait leaves the wait running, and the plan comes when it ends, if a tile frame exists then."
- *Clause check:* `relinquishFill` has no call that cancels the wait. `handleViewportChange` plans unless the manager answers `no-frame`. In that case the terminal's guards stop the look's own plan after a Cancel.

**D2, Documentation.** The session, the block's comment. §2 lists orders in which F is replaced or stays unplanned, and ends "The source comment says these." It says none of them. One line to add below the Cancel line: "A later move or a new look takes its place. A canvas of no size gives no box, and nothing is planned here. After a Cancel between a reissue and its mint, or a first look that fails, the fitted view may stay unplanned until the next move: the line then says that filling stopped or that loading failed, never the complete sentence."
- *Clause check, a later move or a new look:* `onViewportChanged` gives the same wait a new box, and `reissueUnrestricted` cancels it.
- *Clause check, no size:* `shownViewportBbox` answers null, and the block's inner `if` is false.
- *Clause check, the Cancel:* `hasPlanned` is false after the reissue and nothing is pending, so the block is skipped. Guard (vii) stops the look's plan, and `nextResidencyStatus` keeps the stopped sentence.
- *Clause check, the failed look:* its terminal does not plan, and a settled state with a failure is never the complete one.

**D3, Documentation, minor.** The session, `ingestAndMaybeEstablishFrame`. The block stands between the older comment "Viewport-residency cut P4: every ingest may have moved…" and the `emitResidencyStatus()` that comment describes. Put the block above that comment, words unchanged.

**N1, Documentation, for the closing record.** Carry the planned and waiting attempts of R6 as part 7 lists them, by reference to the worker's extract. No new run is owed.

**N2, no action here.** The comment at `App.tsx`'s Cancel handler speaks of filling resuming on the next camera change. It is left to its node by ADV-2026-12-23-16 item 4.

**Not done, said plainly:** I did not read ADR-019 or ADR-020. Postures (b) and (c) rest on the diff naming no file of theirs.

**The checkout:** at my last look, its session file did not hold the change. That fits the reviewer's runs in the same folder. I judged the saved diff, and I had read the file there earlier with the change in it.

## Files read

Whole:
- D:/wt-data/fit-gate-1223/a/diff.txt, numstat.txt, log.txt
- In D:/wt/read-main-c3428b43:
  - governance/forms/frontends/THE-FIT-AFTER-A-MOVE-IS-PLANNED-PREREGISTRATION.md
  - docs/01_Principles.md; docs/02_Architecture.md; docs/09_Security_and_Privacy.md; ADR-006; ADR-028
  - the rulings ADV-2026-12-23-13 and ADV-2026-12-23-16
  - in state/consults/gates/: the architect's paper, the two form gates, the reviewer's narrow read, and the worker's reports 1, 2 and 3
  - state/consults/2026-12-22-apply-then-a-pan-before-the-first-batch-one-run-of-the-app-tester-report.md
- In D:/wt/fit-build-1223/frontends/shell/src:
  - residency/candidateArmSession.ts; residency/residencyStatus.ts; residency/candidateArmSession.fitAfterMove.test.tsx
  - streaming/debounce.ts; streaming/tileViewportStreamManager.ts; canvas/viewportBbox.ts
- D:/wt-data/fit-build-1223/w/w-23-table.txt

In part:
- D:/wt/fit-build-1223: canvas/WorkingCanvas.tsx and App.tsx (both under frontends/shell/src), and KNOWN-LIMITATIONS.md (items 7, 8, 39, 42, 64, 65)
- D:/wt-data/fit-build-1223/w: w-08-M6.log, w-08-M8.log, w-22-extract.txt
- D:/wt/read-main-c3428b43:
  - docs/adr/ADR-010 (rules 5 to 7)
  - governance/forms/frontends/C-3-ROW-34-CHOICE-1-THE-FIRST-LOOK-JUDGES-PLACE-PREREGISTRATION.md (§0.3 to §2.7, §10, and lines found by search)
  - the human's message of 2026-12-17 on the design direction (the three rules)

Two of these are in the allowed checkout of main but not on the brief's list by name. The tester's report is the run the note cites. The row 34 form is what part 8 asks about.

No call was refused.

---

*Filed by the custodian: the architect's build gate of the fit after a move, at 1ebb48a2a, whole, as it arrived (19663 bytes, sha256 ea261615c429d51f9d4c3dc6972111beb33c8f95bf7ea0b47e41ec3ba9ed65a3); the report carried no line with its path, and the custodian added that one line under its opening lines. By the facts script the architect's calls were reads and searches alone.*
