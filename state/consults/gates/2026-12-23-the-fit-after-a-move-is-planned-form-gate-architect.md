VERDICT: PASS WITH NOTES — the fit after a move is planned, form gate, architect: blocking 3; corrections 12; facts of section 0 untrue 0 of 5; ADR clauses made untrue 0; the repair R-1 stands; the human's to decide none; clauses of the note untrue 2; item 64 untrue today yes; posture (a) changes nothing (b) changes nothing (c) changes nothing

REPORT PATH: state/consults/gates/2026-12-23-the-fit-after-a-move-is-planned-form-gate-architect.md

Reviewed: form-fit.md (11764 bytes, sha256 11eee58417fb199ea41493b3b029f413c9c1e324d30132775ebbdd55a667e2aa) at main cf85993b26586b15e91ab1a8b8c4c597e649f537. The size and the hash are the brief's; I ran no command, so I did not recompute them.

Every test, mutation or run outcome in this report is a PREDICTION. I ran nothing; everything is by reading. No claim about speed.

## What blocks

Three places, all of them words. The design is not changed, so no second full gate is needed.

- **A1 (Correctness).** Two clauses of the ADR-028 note are not true as worded: that the fitted view "is planned after the session's ordinary wait", and that "no completeness claim is made until it is". A move or an Apply inside the wait takes the fitted view's place, and the complete sentence can then come for that other view. ADR text is red-line text, so this is never documentation-only.
- **A2 (Evidence).** The clause table rests those two clauses on code that does not support them as worded. It also has no row for what the note leaves.
- **A3 (Correctness).** The form does not name a new effect on Cancel. A Cancel pressed inside the fitted view's wait does not stop its plan, so the filling starts again by itself. On main, after a fit that replaced a view already planned, a Cancel holds until the next camera change.

None of the three is the human's wording. The note is the advisor's to fence. The other two are the form's own lines.

## Topic 1. The repair against ADR-028 and ADR-010

No clause is made untrue.

- **The latch:** the fitted view's plan reads the over-budget state by the same rule as any plan.
- **Protection and cover:** both are computed from the plan's own box, as before. The diff touches neither.
- **Amendment 2 (b):** a pending change is never settled. The block sets `pendingViewportChange`, and `settledState` reads it.
- **Amendment 2 (c):** a completeness claim already standing is cleared by the `emitResidencyStatus()` that follows the block.
- **Reopen condition (2)** is met by the tester's run, and this piece answers it. The other reopen condition I weighed, (1), is not met by the Cancel case, because the status changes when the plan starts.
- **Views of a look:** with no move the look's end still plans once. With a move, the fitted view takes the moved view's place.
- **After a failed look**, the fitted view's plan clears the recorded failure and asks for the tiles. That is an honest retry.
- **ADR-010 rule 5** is kept better than today. **Rule 6:** no new constant. The plan stays within `MAX_IN_FLIGHT_TILE_STREAMS` and `MAX_QUEUED_TILES`.
- **ADR-006:** class 1, state derived in the session.

The wait is the right owner. It already owns "a change accepted and not yet planned", `settledState` reads that state, the latest arguments win in `debounce`, and a reissue or a stop cancels it. No second timer and no second plan path is made.

## Topic 2. The five facts, at cf85993b

1. **The look's terminal guards: TRUE.** The untiled sink's terminal in `issueUntiledQuery` needs `!hasPlanned` (iv) and `!pendingViewportChange` (viii).
2. **`fitToExtent(…, false)`: TRUE.** It clears `lastQueriedRef` and calls only `onViewShown`. It never reaches `reportViewport`.
3. **`reissueUnrestricted` keeps the frame: TRUE IN OTHER WORDS.** The manager's frame stays: `clearAll` in `tileViewportStreamManager.ts` does not touch `frame`. The session's own `frameEstablished` is reset (A4).
4. **`isFillComplete` reads the last plan's cover: TRUE IN OTHER WORDS.** It reads that cover through `isTileWhole`, and also `hasPlanned`, the budget flag, the tracked count, the truncation and the recorded failures (A4).
5. **`onBatch` is the last act of the manager's sink: TRUE.** `this.opts.onBatch(…)` is the last statement of the sink's `onBatch` in `mintAndStart`. The repair leans on it little, because the new plan runs from the timer and not inside the batch.

## Topic 3. The three ways

The grounds against R-2 and R-3 hold. R-3 also touches item 42, through App's `lastViewportBboxRef`. The paper left out three smaller ways. None replaces R-1.

- **Cancel the wait and set `hasPlanned` to false at the fit**, so the look's own end plans. About four lines. After a Cancel or a failed look no clean end comes, so the view stays unfilled. Filling would also start only when the look ends.
- **Read the shown box again when the wait fires.** This closes only the case of a move still waiting. A view already planned has no wait left to fire.
- **Do not fit over a reported move.** This is a change of design and the human's, and it is already a proposed node (ADV-2026-12-23-13 item 8).

## Topic 4. The human's three rules, and items 7, 39 and 42

- "An operation says which records it will use, and how many when that is known, beside its button." Kept: no operation, button or count changes.
- "Scrolling never changes a control that is not open." Kept: no control is touched.
- "Opening a tool never moves the map." Kept: the camera is read through `shownViewportBbox` and never written.
- **Item 7:** kept. Its complete sentence becomes true in more cases.
- **Item 39:** kept. `lastQueriedRef` stays null after the fit, so a larger window still asks for nothing new.
- **Item 42:** kept. App's boxes and Current view are not touched.

That the fit replaces the user's move is today's behaviour. It is a proposed node and is not decided here. Nothing in this piece is the human's to decide.

## Topic 5. The seam

Sound. The canvas owns the fact (its own fit ran for this batch), and `renderedByAutoFit` already holds it. The one product caller of `pushTileBatch` is `ingestAndMaybeEstablishFrame`, and it reads the new field. The field is optional, so test stubs that leave it out keep today's path. P1 is the end-to-end test through the real `WorkingCanvas`, so the seam is not written to an imagined interface.

Doc comments that this piece makes untrue, to be fixed in the piece (A5):

- `shownViewportBbox` in `WorkingCanvas.tsx` names the first look's terminal as its one product caller.
- `pendingViewportChange` in `candidateArmSession.ts` names `onViewportChanged` as the place that sets it.
- The top comment of `candidateArmSession.ts` says planning begins at the first of two moments. A fit's box in the wait is now a third.
- `relinquishFill`'s doc says tiling resumes on the next camera change.

## Topic 6. The ADR-028 note, clause by clause

| Clause | True against the design? |
|---|---|
| reopen condition (2) is met by a run | TRUE |
| a map moved before a new filter's first batch was fitted to it, and the complete sentence stood over a view not all asked for | TRUE |
| the fitted view is planned after the session's ordinary wait | NOT TRUE AS WORDED: a later move or a new Apply replaces it; with no tile frame when the wait ends, the look's clean end plans the shown view |
| no completeness claim is made until it is | NOT TRUE AS WORDED: a later move's view can be planned and claimed instead. True is: while the fitted view waits |
| the latch, the protection, the cover and the fit are unchanged | TRUE, as rules |
| class 1; no wire change; no performance claim | TRUE |

Four things are missing from it, which the two earlier notes carry: the evidence's path, the piece's node, what is left, and the sentence on later comparisons of arms. My words are in A1, marked there as a proposal. The advisor fences them.

Not observable in ordinary use: a canvas of no size gives no box, and nothing is then planned. A3 records it for the source comment.

## Topic 7. Item 64

**Untrue today: yes, in the narrow first-open case, by reading and by no run.** On a first open, a move, the first batch and the look's clean end can all fall inside one wait. Guard (viii) then stops the look's plan, and the wait plans the area the user had moved to. The map does not ask for "the tiles of the view it then shows". The second sentence is then untrue too, because the complete sentence can stand over a view not asked for. With R-1 in place both sentences are true again in this case.

If the piece merges within the three days of ADV-2026-12-23-13 item 7, I propose no edit. If it does not, this is the whole item as a proposal (it replaces the advisor's wording, not the human's):

> 64. **Retired by open-first-look-fills-fit-view.** When the first data load of an open completes, the map asks for the tiles of the view it then shows, with no pan or zoom. One exception: if you pan or zoom before the first data arrives, and the load then ends almost at once, the map can fit itself to the data and ask only for the area you had moved to. The status line can then say that everything in view is shown when part of it was never asked for. Pan or zoom a little and the map asks for the rest. Otherwise, when that filling settles, the status line says whether everything in view is shown. The number is kept so that references to it still resolve.

Clause check:

| Clause | Rests on |
|---|---|
| the ordinary case | the look's terminal in `issueUntiledQuery` |
| the exception | guard (viii) and the wait's box |
| the sentence can stand | `isFillComplete` reads the last plan's cover |
| a small move repairs it | `onViewportChanged`, then a plan of the shown view |

After the merge, one clause of the item's source comment is too wide: that after a Cancel during the first look no plan runs until the next pan or zoom. A Cancel inside the fitted view's wait is the exception. It is a comment and not the item, and the form does not edit that file. I give it to the advisor below.

## Topic 8. Choice 1 of row 34

The list in the paper's section 5 is **not whole**. These entries are missing from it:

- **F4, last sentence** (the flag then stands until the next camera change): untrue when the fitted view is still in the wait at the look's end, because its plan sets the flag again.
- **F9** (the pending change's plan still runs): untrue when the first batch comes inside that wait, because the fitted view replaces the move.
- **§2.6**, a cut judged while the view is not known: that it stands until the next camera change becomes conditional, for the same reason.
- **§0.5**, the reading that there is no third way between F3 and F4: to be read again against the merged code.
- **§5 R2** must include this piece's session test file. §5's base check and last stop, and §8 item 6, must name this piece's merge beneath the branch. The piece changes `TileBatchIngestOutcome`, `pushTileBatch` and `ingestAndMaybeEstablishFrame`.
- **S9** must be read directly after the look's batch. The fitted view's plan comes one wait later and can clear the flag. M10 is still predicted to fail S9.

**Stricter than needed after this piece:** the second half of C4, the three-valued ref of §2.3, the assignment in `reportViewport`, S9 and M10. The fitted view is now planned, so a cut judged against the shown box is right. They stay honest, but their ground is mostly gone. ADV-2026-12-22-36 item 3 ordered that half, so dropping it needs the advisor's word.

**Not affected:** S1 to S8 and S10. S6 has no move, so the new block does not run there.

## Topic 9. What the piece leaves

| Left | Said in the form? |
|---|---|
| a larger window after a fit | yes, §1 |
| the fit over the user's move | yes, §1 |
| Cancel goes and comes back during the wait | yes, §2 |
| a Cancel pressed inside the wait does not stop the plan | **no** (A3, blocking) |
| a move or an Apply inside the wait takes the fitted view's place | **no** (A3, A12) |
| the release branch and v0.1.0 | yes, §1 |

## Topic 10. The form, section by section

- **Form chosen:** the full form is right. AUTONOMY §21a covers it (a stated guarantee or a property currently under test), and §21c does too (over 150 changed lines, tests counted).
- **§0:** sound. Two facts need fuller words (A4).
- **§1:** C1 to C5 are each falsifiable by a named test. One line is missing (A12).
- **§2:** the code is right. The note, its table and one line block (A1 to A3). The comments and the three rules need words (A5, A6).
- **§3:** sound. The shipped vertex cap is the right choice, because the lost-rows rig lowers it.
- **§4:** P1 to P7 and U1 cover the claims. P4 does not say that it runs on a reissue with a tile frame, and on a frameless first open a Cancel does not stop the look (A7). There is no line for other failures (A8). M2 to M4 can be read two ways (A9). M6 should also fail P4 (A10).
- **§5:** R7's third command stops without its argument (A11). I did not check whether the other two need one. The gates' list should add M6, since it is the one mutation that tests the completeness clause (A15).
- **§6:** sound.
- **§7:** the note's 12 lines are too few for a heading, blank lines and the paragraphs, and the comments need room (A13).
- **§8 and §9:** sound.
- **§10:** opens empty, as it should.

## Topic 11. Posture

Changed values and shapes: one optional in-process boolean on `TileBatchIngestOutcome`; one more caller of the session's wait and of `shownViewportBbox`; at most one more plan for each fit that replaced a move, so possibly more tile queries of the same form. No constant, string, command, capability, message or field on the wire.

- (a) docs/09: changes nothing.
- (b) data-plane admission, ADR-019 and ADR-020: changes nothing.
- (c) the page's calls: changes nothing. The commands are the same and only the number of tile queries can differ.

## The pairs

**A1** — §2, the ADR-028 note. BLOCKING. The new words are a proposal for the advisor's fence.

OLD
```
> **Trigger.** Amendment 2's reopen condition (2) is met: in a run of the app, a map moved before a new filter's first batch was then fitted to that batch, and the complete sentence stood over a view whose tiles were not all asked for. **What changes.** When the automatic fit replaces a view that was planned or was waiting to be planned, the fitted view is planned after the session's ordinary wait, and no completeness claim is made until it is. **What does not.** The latch, the protection, the cover and the fit are unchanged. ADR-006 class 1; no wire change; no performance claim.
```
NEW
```
> **Trigger.** Amendment 2's reopen condition (2) is met: in a run of the app (`state/consults/2026-12-22-apply-then-a-pan-before-the-first-batch-one-run-of-the-app-tester-report.md`), a map moved before a new filter's first batch was then fitted to that batch, and the complete sentence stood over a view whose tiles were not all asked for. The piece `apply-then-a-pan-before-the-first-batch-the-complete-sentence-over-a-view-never-planned` is the answer. **What changes.** When the automatic fit replaces a view that was planned or was waiting to be planned, the fitted view takes its place in the session's ordinary wait, and is planned when the wait ends, as a move of the map is. A later move or a new look takes its place in turn. Where no tile frame exists when the wait ends, the clean end of the first look plans the shown view, as before. While the fitted view waits, no completeness claim is made. **What does not.** The rules of the latch, the protection and the cover are unchanged, and so is the fit: it still replaces the move. **What is left.** A window enlarged after an automatic fit can show area that is not asked for until the next move. A Cancel pressed while the fitted view waits does not stop its plan, as a Cancel pressed just after a move does not. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5.
```

**A2** — §2, the clause table, its second to fourth rows. BLOCKING.

OLD
```
| the fitted view is planned after the ordinary wait | the block above |
| no completeness claim until it is planned | `settledState` with a pending change |
| the latch, the protection, the cover and the fit are unchanged | none of them is in the diff |
```
NEW
```
| the fitted view takes the replaced view's place in the wait, and is planned as a move is | the block above; `debounced`, whose latest box wins; `handleViewportChange` |
| a later move or a new look takes its place | `onViewportChanged` gives the same wait a new box; `reissueUnrestricted` cancels it |
| with no tile frame when the wait ends, the look's clean end plans the shown view | the manager's `onCameraChange` answers `no-frame`; the look's terminal in `issueUntiledQuery` |
| no completeness claim while the fitted view waits | `settledState` with a pending change, sent by the `emitResidencyStatus()` after the block |
| the rules of the latch, the protection and the cover, and the fit, are unchanged | none of them is in the diff |
| a window enlarged after a fit can show area not asked for until the next move | `lastQueriedRef` is null after the fit, so `viewportAfterResize` asks for nothing |
| a Cancel in the wait does not stop the plan | `relinquishFill` does not cancel the wait |
| a later comparison of arms declares the change | Amendment 3, consequence 5 |
```

**A3** — §2, the line on what is named and left. BLOCKING.

OLD
```
- Named and left: for up to 120 ms after a fit nothing may be running, so Cancel can go and come back, as after any pan.
```
NEW
```
- Named and left: for up to 120 ms after a fit nothing may be running, so Cancel can go and come back, as after any pan.
- Named and left: a Cancel pressed inside that wait does not stop the fitted view's plan, so the filling starts again by itself, and a second Cancel stops it. Today the same is so for a Cancel pressed just after a move. After a fit that replaced a view already planned it is new: on main such a Cancel holds until the next camera change. `relinquishFill` is not changed here, and the advisor says whether this gets a node.
- Named and left: a move or an Apply inside that wait takes the fitted view's place, as it does for any waiting move. A canvas of no size gives no box, and the block then plans nothing; the source comment says so.
```

**A4** — §0, facts 3 and 4. NOT BLOCKING.

OLD
```
- `reissueUnrestricted` keeps the frame;
- `isFillComplete` reads the last plan's cover;
```
NEW
```
- `reissueUnrestricted` keeps the manager's frame (`manager.gridFrame`), and resets the session's own `frameEstablished`;
- `isFillComplete` reads the last plan's cover, each tile through `isTileWhole`, and besides it `hasPlanned`, the budget flag, the tracked count, the truncation and the recorded failures;
```

**A5** — §2, the first line on the code. NOT BLOCKING.

OLD
```
- `WorkingCanvas.tsx`: `TileBatchIngestOutcome` gains an optional `cameraFitted?: boolean`. `pushTileBatch` answers it from its existing `renderedByAutoFit`.
```
NEW
```
- `WorkingCanvas.tsx`: `TileBatchIngestOutcome` gains an optional `cameraFitted?: boolean`. `pushTileBatch` answers it from its existing `renderedByAutoFit`.
- Comments this change would make untrue, corrected with it: `shownViewportBbox`'s doc in `WorkingCanvas.tsx` names its second product caller; in `candidateArmSession.ts`, `pendingViewportChange`'s doc names the fit as a second place that sets it, the top comment on when tile planning starts names the fitted view's wait, and `relinquishFill`'s doc names the plan that a Cancel inside the wait does not stop.
```

**A6** — §2, the three design rules. NOT BLOCKING.

OLD
```
- The three design rules: kept; the camera is only read.
```
NEW
```
- The human's three design rules are kept. An operation says its records beside its button: no operation, button or count changes. Scrolling changes no control that is not open: no control is touched. Opening a tool never moves the map: the camera is read through `shownViewportBbox` and never written.
```

**A7** — §4, P4. NOT BLOCKING.

OLD
```
- **P4**, `fit after a move, P4: after a Cancel before any batch, a move whose tile fits the map ends with the fitted view filled`. V's tile sends rows 1 and 4.
```
NEW
```
- **P4**, `fit after a move, P4: after a Cancel before any batch, a move whose tile fits the map ends with the fitted view filled`. On a reissue with a tile frame, whose look the Cancel stops. V's tile sends rows 1 and 4, and V's tiles end inside the wait that the fit starts.
```

**A8** — §4, the line that opens the mutations. NOT BLOCKING.

OLD
```
**Mutations,** each applied alone, observed, then reverted.
```
NEW
```
**Mutations,** each applied alone, observed, then reverted. A test that fails beyond the named ones is recorded by name and is not a stop.
```

**A9** — §4, M2 to M4. NOT BLOCKING.

OLD
```
| M2 | the condition reads `hasPlanned` alone | P2, P5 |
| M3 | the condition reads `pendingViewportChange` alone | P1, P3, P4 |
| M4 | the condition is dropped | P6 |
```
NEW
```
| M2 | the condition reads `outcome.cameraFitted === true && hasPlanned` | P2, P5 |
| M3 | the condition reads `outcome.cameraFitted === true && pendingViewportChange` | P1, P3, P4 |
| M4 | the condition reads `outcome.cameraFitted === true` alone | P6 |
```

**A10** — §4, M6. NOT BLOCKING.

OLD
```
| M6 | the wait is given the box, but the change is not marked pending | P1, P3 |
```
NEW
```
| M6 | the wait is given the box, but the change is not marked pending | P1, P3, P4 |
```

**A11** — §5, R7. NOT BLOCKING.

OLD
```
- **R7.** `npm run e2e:regression`, `npm run e2e:selection`, `npm run e2e:open-fills-fit-view`, for pass or fail only.
```
NEW
```
- **R7.** `npm run e2e:regression`, `npm run e2e:selection`, `npm run e2e:open-fills-fit-view -- --measure-build <the head's measure build>`, for pass or fail only. The third stops without its argument.
```

**A12** — §1, what is not claimed. NOT BLOCKING.

OLD
```
- **Not claimed:** any speed; how often this happened; that the fit should replace a move; a resize after a fit; `release/v0.2` or v0.1.0; anything over the render budget beyond what stands today; the dev-only baseline arm.
```
NEW
```
- **Not claimed:** any speed; how often this happened; that the fit should replace a move; a resize after a fit; that the fitted view is planned when a move or an Apply comes inside its wait; that a Cancel inside its wait stops its plan; `release/v0.2` or v0.1.0; anything over the render budget beyond what stands today; the dev-only baseline arm.
```

**A13** — §7, the first two ceilings. NOT BLOCKING.

OLD
```
| `WorkingCanvas.tsx` | 10 |
| `candidateArmSession.ts` | 18 |
```
NEW
```
| `WorkingCanvas.tsx` | 16 |
| `candidateArmSession.ts` | 24 |
```

**A14** — §7, the note's ceiling and the total (16 + 24 + 420 + 35 + 20 = 515; the stop at 540 stays). NOT BLOCKING. It goes in with A13 or not at all.

OLD
```
| the ADR-028 note | 12 |
| **In all, 5 files** | **495** |
```
NEW
```
| the ADR-028 note | 20 |
| **In all, 5 files** | **515** |
```

**A15** — §5, what the gates repeat. NOT BLOCKING.

OLD
```
Each run in the machine hold, with a time limit and a log bound. The gates repeat R1, R2, M1, M2, M3, M4 and M7, and read R6.
```
NEW
```
Each run in the machine hold, with a time limit and a log bound. The gates repeat R1, R2, M1, M2, M3, M4, M6 and M7, and read R6.
```

## To the advisor, in one place

1. **The note for ADR-028:** fence A1's words, with A2's table under them, or replace them.
2. **A Cancel inside the fitted view's wait:** my default is to leave it with a node of its own, as A3 says. The other way is that `relinquishFill` drops a wait that holds a fit's box. That is a few more lines and one more test, but it leaves the fitted view unfilled until the next move, under the Cancel's own status. It would change the design, so it would need an amendment first.
3. **Item 64:** no edit if the piece merges within the three days; otherwise the words of topic 7. Say also whether its source comment takes the one exception on Cancel after the merge.
4. **Choice 1's form:** it takes the longer list of topic 8. Say whether the second half of its guard (the three-valued ref, S9, M10) is dropped now that most of its ground is gone.

## To the human

Nothing.

## Files read

Inputs in D:/wt-data/fit-fgate-1223/a: form-fit.md, custodians-pairs.md, ruling-13.md, each in full.

Under D:/wt/read-main-cf85993b:

- **In full:** the architect's paper and the tester's report that the form names; docs/adr/ADR-010-render-frames-origins-boundaries.md; governance/forms/frontends/C-3-ROW-34-CHOICE-1-THE-FIRST-LOOK-JUDGES-PLACE-PREREGISTRATION.md; and in frontends/shell/src: residency/residencyStatus.ts, residency/candidateArmSession.lostRows.test.tsx, streaming/debounce.ts.
- **In part:** ADR-028 (Amendment 2 to the end); governance/AUTONOMY.md (§21 to the start of §22); KNOWN-LIMITATIONS.md (items 7, 39, 42, 64 and neighbours); and in frontends/shell/src: residency/candidateArmSession.ts, canvas/WorkingCanvas.tsx, canvas/WorkingCanvas.wiring.test.tsx, App.tsx, streaming/tileViewportStreamManager.ts.
- **By search only:** frontends/shell/package.json, frontends/shell/e2e/open-fills-fit-view.mjs, docs/PREREGISTRATION-TEMPLATE.md, and the test files for the names the form uses.

## Departures

- One search printed more than the tool shows, and its output was saved outside the allowed folders. I did not open it; I read the needed lines directly.
- Lines that a search left out as too long were not read in docs/PREREGISTRATION-TEMPLATE.md. I judged class 8 from my own definition and not from that file.

No call was refused.

---

*Custodian's filing note (2026-12-23): the architect's form gate of the fit piece, as it arrived (25830 bytes, sha256 5ce6b598278ce3d4c09a654a1a31ca7552b46ad48eb7bca3ea573bb009e7c88e). The form it read is a draft on no branch; its fifteen pairs were applied to that draft by a script, each OLD found once.*
