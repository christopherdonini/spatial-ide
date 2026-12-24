VERDICT: PASS WITH NOTES — a Cancel inside the wait holds, form gate, reviewer: blocking 6; corrections 12; facts right 7 of 7; orders right 21 of 22, an order missing 3, falsely complete 0; tests that hold 4 of 5; mutations red as named 3 of 4; run steps decidable 1 as written (R3), 3 with R10; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-1.md against 5bbe124e3 and main at 6b11ca2c

Every outcome named here is a PREDICTION from reading. Nothing was built, run or started. The form read has sha256 3cf53a1bab6e89101d56bc4e9d36e2b1cf6361c9e729ab6484bf94c00d3a1756.

The design stands: one line, right place, right helper. Commit with the pairs, no redesign.

REPORT PATH: state/consults/gates/2026-12-24-a-cancel-inside-the-wait-after-a-move-or-a-fit-holds-form-gate-reviewer.md

## What blocks (six, all closed by pairs)

**Correctness (words that claim more than the code does)**
- R1 (C4), R3 (comment 2), R6 (the proposed ADR-028 note). All three say that a fit after the Cancel starts nothing. The form's own order 9 and test P4 show the opposite after a Cancel and then a move: the move sets `pendingViewportChange`, the fit takes its place, and it is planned. None of the three is the human's wording.

**Evidence**
- R7 (H2). `expectFitSetup` reads the rig's tile frame. On a first open that is null until the look's end, so the step throws before the test's claim. P5 calls it after `lookEnd`.
- R9 (MC). P4 goes red at its set-up line, which the form's own rule in section 4.3 does not count.
- R10 (proof of the press). In case M a tile that ends drains the queue and traces a `viewport_query` with an area. The written condition would void most good tries. Read as 120 ms after the press, it would also void R1's own predicted plan.

**Documentation (fix before the commit, not blocking):** R2, R4, R5, R8, R11, R12.

## 1. Facts: 7 of 7 right
Fact 4 holds for the tiled arm: the button follows a look handle that is held or a tracked tile.

## 2. The 22 orders

| Orders | Answer |
|---|---|
| 1 to 16, 18 to 22 | right |
| 17 | incomplete. The press reaches only the earlier look, whose handle the session still holds. The new look delivers and ends, no plan follows, and the stopped sentence keeps the press's count until the next act, not only during the round trip. A move waiting at the press is also dropped; today it is planned. It needs a press inside one round trip, so AUTONOMY §31 applies and it does not block (R4) |

Missing:
1. First open, press, then the look fails: the stopped sentence is sent again and the failure is not told, as today (R5).
2. An Apply, a move while its request is on its way, press in that wait: joined to order 17 (R4).
3. The baseline arm, chosen only by a dev-only switch: Cancel there does not touch that arm's own wait (R12).

Falsely complete: none. After a press `hasPlanned` is false until a plan runs, and the completeness test reads it first. No order leaves the map waiting without a sentence.

Also looked at and covered: a press between a tile's last row and its end; a queued tile; a tile in mint or attach; a saved view; an Apply after a waiting move; a map with no size; a wait with nothing outstanding (no button, so the plan comes).

C1's exception for order 17 is needless, since order 17 sends no tile request. It does no harm.

## 3. The line and its place
Right. `cancelViewportDebounce` touches the timer and the flag only, and a second call is harmless. Nothing after the press relies on the flag being true. Its order against `manager.relinquishOutstanding()` does not matter: both are synchronous, and that method never calls `onTileSuperseded`. The form's three rejected alternatives are rightly rejected.

## 4. Tests and mutations

| Test | Holds | Base | Note |
|---|---|---|---|
| H1 | yes | red | V2 is planned and the stopped sentence goes |
| H2 | not as written | red once R7 is in | step order |
| H3 | yes | green | count plans after `afterWait` and before `drain`, since the first tile batch then fits the map and plans again. Compare with the box the canvas shows, not the constant V3: float arithmetic moves it |
| H4 | yes | red | on the base the later plan meets the partial tile and sends `candidate-over-budget` |
| P8, new form | yes | red | the least change that keeps what it proves |

| Mutation | Predicted red in this file | As named |
|---|---|---|
| MA | H1, H2, H4, P8 | yes |
| MB | H2 only | yes |
| MC | H3, P8; P4 at its set-up line | no (R9) |
| MD | H1, H2, H4, P8 | yes |

Under MC, P1 to P3 and P5 to P7 stay green. The rule that a move after the press plans is guarded by H3 inside the old wait, and by P8 and P4 after it.

## 5. P8 and other tests that press Cancel
P8 is the only test that presses with a wait open. I read the presses in `candidateArmSession.test.ts`, its `.refusal`, `.failedTile` and `.viewShown` files, and `App.jobs.test.tsx`. In each, time past the wait runs between the last move and the press, or there is no move. I did not read `App.layout`, `App.lateResult` or `App.streamFailure` for this. The form's whole-suite rule covers them.

After this piece M1, M3, M5 and M8 of the earlier form no longer turn P8 red, and that form's C6 is superseded in part (R8).

## 6. The runs
- The trace lines, the status selector, the button selector and the three e2e scripts exist. The `view-state` line is written in the same turn just before the wait begins, for a move and for a fit, so a click under 120 ms after it is inside the wait. The page's own click reaches the same handler.
- R1: as written its proof voids good tries (R10). With R10 it is decidable. The first tiles are asked for even when the over-budget latch holds the rest, and `candidate-fill-progress` removes the stopped sentence, so the prediction is what the code gives.
- R2: decidable once R10 is in. After the press the old plan can send nothing, because its queue is empty and the trace is written when a request is issued.
- R3: decidable as written.
- Case F can be met: in try z1 of the 2026-12-22 run the first request with an area came at 254 ms and the fit's view-state line at 1356 ms, by that run's log (positions in one run, not a speed).

## 7. Comments, clauses, quotes
- Comments 1 and 3: true. Comment 2: R3.
- Item 64's proposed clause: true. Its second half holds for a first open, where no tile frame exists.
- The ADR-028 note, clause by clause: Trigger true; dropped view true; the fit clause R6; the stopped sentence true; the four "What is left" and Reopen clauses true. The reading of Amendment 2 (a) is true of the code. Whether a note may narrow it goes to the advisor.
- The two passages marked verbatim each stand once on main and once in the form, byte for byte, by script. The two session comments quoted in section 2.2 stand once each.

## 8. Section 9 against the larger map's draft
Right: G5, order 10 and L10 of that draft say what the form says they say. Two more places there state today's behaviour: its fact 4, and its clause on the doc of `relinquishFill` (R11). Turned round: G5 is no plan and the stopped sentence stands; order 10 is the waiting plan dropped; L10 deletes the line in `relinquishFill`.

## 9. The estimate table
Enough. I expect about 8 to 16 lines in the session, about 130 in the tests and 8 of words.

## 10. The author's five points

| Point | My answer |
|---|---|
| 1. This piece first | Agree: it is small, and G5 can then be written right the first time |
| 2. Order 22, keep the words | Agree: it needs the same 120 ms and errs on the careful side |
| 3. The over-budget line after a Cancel, a node of its own | Agree: a stopped tile with rows is marked partial, the latch counts it, and walkthrough rows L2 then L3 reach it with no timing. One run of the app before any design |
| 4. Order 8, left | Agree: it is today's behaviour and the sentence is true. A line on the node is enough |
| 5. Words fenced after the build gates | Agree, with R6: the clause on Amendment 2 (a) is true of the code, but the first draft of the note was not |

## 11. Posture (each text opened)
- (a) docs/09: changes nothing. It speaks of grants, threats, sockets, predicates and telemetry; no request, address or grant is added.
- (b) ADR-019 (Proposed, binds nothing) and ADR-020: changes nothing. No new ticket kind, handle, consumer or origin; fewer streams are asked for.
- (c) `capabilities/default.json`, the one file there: changes nothing. No command and no permission is added.

## The pairs

Script output (`pairs-check.mjs`, against form-1.md):

```text
R1 line 44 times 1 differs true shared false OK
R2 line 55 times 1 differs true shared false OK
R3 line 87 times 1 differs true shared false OK
R4 line 112 times 1 differs true shared false OK
R5 line 117 times 1 differs true shared false OK
R6 line 142 times 1 differs true shared false OK
R7 line 159 times 1 differs true shared false OK
R8 line 175 times 1 differs true shared false OK
R9 line 183 times 1 differs true shared false OK
R10 line 195 times 1 differs true shared false OK
R11 line 244 times 1 differs true shared false OK
R12 line 254 times 1 differs true shared false OK
12 pairs, 0 faults: PASS
```

The checked file is `D:/wt-data/cancelwait-form-1224/r/pairs.md`, sha256 648a69c9907304063166cb817951fbb3020de6bf38471b1ccb1c376425e8ca18. If a pair below differs from it, the file is right.

**R1** — section 1, C4 — BLOCKING

OLD
```text
- **C4.** On a first open the running load is not stopped, and the fit it brings starts nothing after the press. *False if* a plan follows the fit.
```
NEW
```text
- **C4.** On a first open the running load is not stopped, and the fit it brings starts nothing after the press while no move was made since. *False if* a plan follows the fit with no move after the press.
```

**R2** — section 1, what can start filling, the row of the fit — NOT BLOCKING

OLD
```text
| a fit that comes after the press | starts nothing: both terms of fact 3 are false |
```
NEW
```text
| a fit that comes after the press | starts nothing while no move was made since: both terms of fact 3 are false. After a move since, it takes that move's place and is planned, as today (order 9) |
```

**R3** — section 2.2, comment 2 — BLOCKING

OLD
```text
2. At the fit in `ingestAndMaybeEstablishFrame`, the sentence that begins "A Cancel (`relinquishFill`) inside that wait does not stop it": replaced by "A Cancel (`relinquishFill`) inside that wait drops it. After a Cancel both terms below are false, so a fit that comes later starts nothing."
```
NEW
```text
2. At the fit in `ingestAndMaybeEstablishFrame`, the sentence that begins "A Cancel (`relinquishFill`) inside that wait does not stop it": replaced by "A Cancel (`relinquishFill`) inside that wait drops it. After a Cancel both terms below are false until the next change of the view or the next plan, so a fit that comes before that starts nothing."
```

**R4** — section 2.3, order 17 — NOT BLOCKING

OLD
```text
| 17 | press while an Apply's request is on its way, frame exists | that load is not stopped; no plan follows its end | "stopped" while that load still delivers: **untrue inside one round trip; as today**; AUTONOMY §31, named in the session's comment already |
```
NEW
```text
| 17 | press while an Apply's request is on its way, frame exists | that load is not stopped (the press reaches the one before it); no plan follows its end. A move that waits is dropped too; today it is planned | "stopped", with the count of the press, while that load delivers and after its end, until the next act: **untrue; the press must fall inside one round trip; as today**; AUTONOMY §31, named in the session's comment already |
```

**R5** — section 2.3, after order 22 — NOT BLOCKING

OLD
```text
| 22 | press inside the wait, and the moved view was already loaded whole | none | "the rest of this view was not loaded", though there is no rest: **untrue, on the careful side**; today the waiting plan corrects it, after this piece the next move does |
```
NEW
```text
| 22 | press inside the wait, and the moved view was already loaded whole | none | "the rest of this view was not loaded", though there is no rest: **untrue, on the careful side**; today the waiting plan corrects it, after this piece the next move does |
| 23 | first open: press, then the look fails | none | stopped, with a fresh count; true, but the failure is not told; as today |
```

**R6** — section 2.6, the proposed note for ADR-028 — BLOCKING

OLD
```text
> **Trigger.** The note of 2026-12-23 on the automatic fit left one case: a Cancel pressed while a view waited to be planned did not stop that plan, and filling started again by itself. The piece `a-cancel-inside-the-wait-after-a-move-or-a-fit-does-not-hold` is the answer. **What changes.** A Cancel now also drops the view that waits to be planned, a move's or a fitted view's, and a fit that comes after the Cancel starts no plan. The stopped sentence then stands until a later change of the view is planned or a new first look begins. Where Amendment 2 (a) says that future planning is unaffected, it means the plans of later changes of the view and of new looks. **What does not.** What a Cancel stops otherwise, the first look of an open that it does not stop, the latch, the protection, the cover, the fit and the sentences are unchanged. **What is left.** A move made after the Cancel, while no tile frame exists, is not planned if its wait ends before the first look does; the next move is. After a Cancel stopped a tile that had delivered rows, the next plan can still read as over the render budget, because the latch counts such a tile. Where the view shown was already whole, the stopped sentence still says that the rest was not loaded, until the next plan. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** A tile request after a Cancel, with no later change of the view and no new look before it, reopens this as a defect.
```
NEW
```text
> **Trigger.** The note of 2026-12-23 on the automatic fit left one case: a Cancel pressed while a view waited to be planned did not stop that plan, and filling started again by itself. The piece `a-cancel-inside-the-wait-after-a-move-or-a-fit-does-not-hold` is the answer. **What changes.** A Cancel now also drops the view that waits to be planned, a move's or a fitted view's, and a fit that comes after the Cancel, with no move since, starts no plan. The stopped sentence then stands until a later change of the view is planned or a new first look begins. Where Amendment 2 (a) says that future planning is unaffected, it means the plans of later changes of the view and of new looks. **What does not.** What a Cancel stops otherwise, the first look of an open that it does not stop, the latch, the protection, the cover, the fit and the sentences are unchanged. **What is left.** A move made after the Cancel, while no tile frame exists, is not planned if its wait ends before the first look does; the next move is. After a Cancel stopped a tile that had delivered rows, the next plan can still read as over the render budget, because the latch counts such a tile. Where the view shown was already whole, the stopped sentence still says that the rest was not loaded, until the next plan. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** A tile request after a Cancel, with no later change of the view and no new look before it, reopens this as a defect.
```

**R7** — section 4.1, H2 — BLOCKING

OLD
```text
| `cancel in the wait, H2: on a first open, the fit that comes after the Cancel starts no plan` | as P5: `reissue(null, false)`; `moveTo(V)`; press; set-up: the event carries `untiledStreamStillRunning`; `lookBatch`; `expectFitSetup`; `lookEnd`; `afterWait` | no plan, no tile query; the words are "Filling stopped — showing 2 features …" | red | MA, MB, MD |
```
NEW
```text
| `cancel in the wait, H2: on a first open, the fit that comes after the Cancel starts no plan` | as P5: `reissue(null, false)`; `moveTo(V)`; press; set-up: the event carries `untiledStreamStillRunning`; `lookBatch`; `lookEnd`; `expectFitSetup` (it reads the tile frame, which the look's end sets); `afterWait` | no plan, no tile query; the words are "Filling stopped — showing 2 features …" | red | MA, MB, MD |
```

**R8** — section 4.2, the reason for P8 — NOT BLOCKING

OLD
```text
Reason: it wrote down the behaviour this piece ends. Its recorded lines are replaced by MA with a fresh observation. The mutation they named (M8 of the earlier form) stays recorded at P1.
```
NEW
```text
Reason: it wrote down the behaviour this piece ends. Its recorded lines are replaced by MA with a fresh observation. The mutation they named (M8 of the earlier form) stays recorded at P1. Of that form, M1, M3, M5 and M8 no longer turn P8 red, and its C6 is superseded by C1 and C2 here.
```

**R9** — section 4.3, MC — BLOCKING

OLD
```text
- **MC:** in `onViewportChanged`, first line, add `if (relinquishClearPending) return;`. Red: H3, P4, P8.
```
NEW
```text
- **MC:** in `onViewportChanged`, first line, add `if (relinquishClearPending) return;`. Red: H3, P8. P4 stops too, but at its set-up line, and is not counted. Tests of other files that move after a Cancel go red as well, so the four mutations are run on this one file.
```

**R10** — section 5, the proof — BLOCKING

OLD
```text
**Proof that the press fell inside the wait:** the button was there; the press is less than 120 ms after the last `view-state` line; no `viewport_query` with an area lies between that line and the press's 120 ms mark; the stopped sentence was seen.
```
NEW
```text
**Proof that the press fell inside the wait:** the button was there at the click; the click is less than 120 ms after the last `view-state` line; the stopped sentence was seen. A `viewport_query` with an area before the click says nothing: the earlier plan's queue sends one when a tile ends. After the click that queue is empty, so in R1 the first such request comes 118 ms or more after that `view-state` line (2 ms are left for the clock); an earlier one makes the try void.
```

**R11** — section 9, the row of the larger map — NOT BLOCKING

OLD
```text
| a larger map asks by itself | the session, the same | **its test G5 and its order 10 state today's fault as the wanted result, and its mutation L10 is this piece's repair.** Whichever merges second carries the change. Proposed: this piece first, and that form's G5, order 10 and L10 are turned round before its commit |
```
NEW
```text
| a larger map asks by itself | the session, the same | **its test G5 and its order 10 state today's fault as the wanted result, and its mutation L10 is this piece's repair.** Whichever merges second carries the change. Proposed: this piece first, and that form's G5, order 10 and L10 are turned round before its commit, with its fact 4 (a Cancel does not cancel the wait) and its clause on the doc of `relinquishFill` |
```

**R12** — section 9, not claimed — NOT BLOCKING

OLD
```text
**Not claimed:** that a Cancel stops the first load of an open; that a press outlasts a map that is still moving; that the over-budget line after a Cancel is right.
```
NEW
```text
**Not claimed:** that a Cancel stops the first load of an open; that a press outlasts a map that is still moving; that the over-budget line after a Cancel is right; that a Cancel holds on the baseline arm, which only a dev-only switch selects and whose own wait is not touched.
```

## To the advisor, in one place
1. The note's reading of Amendment 2 (a) narrows a sentence of an accepted amendment. The code bears it. The note in pull request 485 does the same for one word of Amendment 2 (c). May a note do this, or does it need the human's words?
2. The author's points 1 to 4: I agree with each.
3. The v0.2 twin of the fit after a move carries the same C6, so by that form's text the fault stands on the v0.2 line too. This form does not say whether a twin is wanted. I read that twin's form by search only, and none of its code.

## Files read
- The form and the author's points, whole.
- At 5bbe124e3, under `D:/wt/firstlook-a-1224/frontends/shell`: the session from line 210 on, the fit-after-a-move test file (whole), `residencyStatus.ts`, `residencyArm.ts`, `debounce.ts`, `tileViewportStreamManager.ts`, `tileResidentSet.ts` and `tileGrid.ts` (in part), `WorkingCanvas.tsx` and `App.tsx` (the parts that touch this), `viewportBbox.ts` (the resize function), `FilterPanel.tsx` (its Cancel), `renderTrace.ts`, the Cancel tests named in topic 5, `package.json` and `e2e/jobs.mjs` by search, `capabilities/default.json`.
- On main at 6b11ca2c: ADR-028 (Amendment 2 and the notes from 2026-12-22 on), docs/09 and ADR-019 and ADR-020 (status, decision and headings; the rest by search), ADR-006, KNOWN-LIMITATIONS items 39, 64, 68, 110 and 113, walkthrough rows L1 to L6 and AF4, ADV-2026-12-23-16, the plan node, the fit-after-a-move form and its v0.2 twin (by search), the tester report of 2026-12-22, part of the preregistration template.
- The larger map's draft: its sections 2.1 to 2.4, 4, 5, 7 and 9, and fact 4.

## Not read
The larger map draft's lines 47 to 59 and most of its ADR note; the template's end; the session's first 209 lines; `App.layout`, `App.lateResult` and `App.streamFailure` tests; the v0.2 code. The architect's report was not looked for.

## Departures
- I listed one folder the brief does not name, `D:/wt-data/applypan-1222/logs`, the home of the driver the form starts from. I hashed `drive.mjs` there (it matches the form) and read parts of it and of the log `t-11-full.log`. `H.parquet` was not hashed; its digest in the form matches the tester report's.
- Two reads exceeded the tool's size limit and were asked again in smaller ranges.
- My files, all in `D:/wt-data/cancelwait-form-1224/r`: `press-context.mjs`, `quotes.mjs`, `pairs-make.mjs`, `pairs-check.mjs`, `pairs.md`. Nothing else was created or changed.

No call was refused.

---

*Filed by the custodian as it arrived, (22235 bytes, sha256 eb4917abccf5ebb128e9385b0ef1da9c4e73ee8cbe5f6cb5f5ddfe694f93f151). Checked by script: each of its twelve pairs stands once in the draft it read and equals the file it names. Nine places are touched by both gates; the custodian's paper says which words were taken.*
