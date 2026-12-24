VERDICT: PASS WITH NOTES — v0.2 twin 4, form gate, reviewer: blocking 4; corrections 15; rows of 2.2 right 16 of 16, a place missed 1; orders that end in an untrue line 0 beyond those the form names; wrong versions the tests let through 2; mutation sets right 8 of 8; clauses untrue 3; posture (a) changes nothing (b) changes nothing (c) changes nothing.
Reviewed: form-draft-1.md (sha256 674d72de6baf5c4e947c64f536b2e162cd140a87e8a4b23ece45eb517ff72369, 38,047 bytes, equal to the brief's) against release/v0.2 at 514f9e11 with twin 1 (checkout at 3f61158ee) and twin 2 (as the diff in `a`).

Every test or mutation outcome below is a PREDICTION, from walking the code. I built and ran nothing. The product change is right for this branch and needs no redesign. All four blocking findings close with the pairs; ten of the fifteen pairs belong to them.

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-4-the-fit-after-a-move-is-planned-form-gate-reviewer.md

## What blocks

**B1 (Correctness, words). "No complete sentence comes before that plan" is untrue in one order.** It stands at four places: C7, both proposed comments and their clause table.
- The order: the earlier load ends in the moment and plans V. V's tiles all end before the new load's handle is set. The complete sentence is then sent, truly, of V, before the fitted view's plan.
- The comment just above in the same file, which the form keeps, says this can happen. P9's step 4 holds V's tiles for the same reason.
- What the code guarantees: none is sent between the fit and the plan.
- The same sentences also leave out a Cancel pressed before the fit.
- R3 to R6 close it. Clause check:

| Clause of my words | Code |
|---|---|
| none between that fit and that plan | the block sets `pendingViewportChange` before the same batch's `emitResidencyStatus()`. A complete sentence still standing is cleared there by `candidate-fill-progress`. |
| unless a Cancel came first | `relinquishFill` sets `hasPlanned = false`. With nothing waiting, the block's condition is false and the stopped sentence stands. |

**B2 (Correctness, words). §2.3's Reopen row says "but the line then speaks of the budget".** That is not always so. The fitted view's plan can clear the over-budget flag after it has asked for nothing. The line is then the "some areas were not loaded" one, which item 97 itself quotes. It is never the complete one over a part not drawn, because `isFillComplete` finds the missing tiles. R8.

**B3 (Evidence). §0.1 says "On main the same 6-or-so attempts are the "waiting" ones".** They are not the same.
- Main's six: g02, g03, g04, g06, g07, g10.
- The branch's six: g03, g06, g07, g09, g10, g13. Four are common.
- R2.

**B4 (Evidence). R6b as written cannot be counted on to make 22 attempts in one start.**
- `drive-2.mjs` begins no attempt later than 2,350 s after its start, and its watchdog stops it at 2,650 s.
- By A2's own ALIVE lines, from the control's open (13:06:03) to the end of c2 (13:39:58) is 2,035 s for the control and 14 attempts.
- The attempts grew longer, from about 90 s to about 170 s. At that pace the guard stops the run after about 16 attempts: no wheel, no Clear.
- Main's run made all 22 under the same guard. I cannot say why the pace differs.
- Two starts repair it with one changed line and no deadline raised. R10, R11, R13 and R14.

None of these sentences is the human's wording.

## 1. Sections 0.1 to 0.3

- **The table against A1 and A2:** every count and cell range is right. The Clear row's last cell is loose: the block does act there (R1).
- **The commits:** all seven of the piece are placed, with the right hashes.
- **Later commits of main:** a script found every line the piece added, in all six files, still on origin/main at 214af36f9 (0 missing). No corrected line would be carried uncorrected.

## 2. Section 2.1

- Each line of the block stands on something the branch has: `renderedByAutoFit`, `hasPlanned`, `pendingViewportChange`, `debounced`, `shownViewportBbox`, and `emitResidencyStatus` as the last step.
- Both comments of today become untrue once the block is in. Both proposals are true with R4 and R5.
- **A third comment,** weak and not blocking. In `residencyStatus.ts` the doc of `SettledStateInputs.pendingViewportChange` names the wiring that sets the flag. The block is a second place that sets it. Main left it so. To the advisor.
- The labels "Not covered" and "Declared gap" still introduce both comments, though the case is now answered. Suggestion only.

## 3. Section 2.2

| Row | Read again |
|---|---|
| D1, D2, D3, D6, D7 | Right, the same on both sides. |
| D4 | Right. Main has the second plan (`plannedUnderFlag && fits`), the branch does not. The user reads the over-budget line or the "not loaded" one, never the complete one. See B2. |
| D5 | Right but incomplete. See the missed place below. |
| D8 | Right: `tileIngest.ts` counts `batch.totalVertices` whole. |
| D9 | Right. A failed tile (twin 2) or an incomplete tile (twin 1) in the fitted view keeps `isTileWhole` false. The fitted plan asks for it again, and until it is whole the line is not complete. |
| D10, D13 | Right. The branch's `resetFitForNewGeneration` takes no option. |
| D11 | Right. `applyFilter`'s second reset does not run for a Colour by refill. The session's own reset arms the fit. |
| D12, D14, D15, D16 | Right. The branch's ADR after twin 1 is an exact prefix of main's before the piece, and the rest is twin 2's note. |

**The place missed (R7, not blocking).** Main's `onBatch` also refuses an earlier look's batches once a reissue has begun; the branch takes them in. Such a batch can make the map fit inside the moment. It holds: the block plans it when a view is planned or waiting, otherwise the clean end of a look does.

Main's `onTileRequestIssued` and its issue numbers are absent too, and have no bearing here.

## 4. C7 and item 68, the orders walked

| Order | Ends |
|---|---|
| Earlier look ends in the moment, then the new look's batch fits | Fitted view planned; no complete line between. |
| V's tiles all end before the new handle is set | Complete, true of V; then the fit clears it, and the plan follows (B1). |
| A tile of V fits the map in the moment | Planned. The second reset re-arms the fit, and the new data's fit is planned again. |
| A fit before `hasPlanned`, by the earlier look's batch | Not planned at the fit. The clean end of a look plans the shown view. |
| Cancel in the moment | The fitted view can stay unplanned. The stopped line stands, never the complete one. |
| Cancel in the wait after the fit | The plan still runs if a frame exists, as the note says. |
| A second filter | `cancelViewportDebounce` and a new generation. Right. |
| A look with no rows | No fit. V stays shown and was planned. True. |
| A saved view | `applyView` marks the fit done. Twin 5's. |
| A canvas of no size | Not planned, and a complete line is possible. The form names it. |

I found no other moment in which the complete sentence stands over ground not asked for.

## 5. Section 4

- **P9 can be written with the rig.** `viewportQueryMock` can take a once-only held promise. The rig's own `reissue` awaits that answer, so the second reissue needs its own un-awaited call inside `act`. It fails on the ground for the reasons given.
- **U1's third step proves its name.** `applyView` sets `hasAutoFitRef`, so the batch reads false although a reset came just before.
- **Mutations:** all eight predicted sets are right, P9's column among them: red in M1, M3, M5, M6, M7 and M8; green in M2 and M4.
- **R1's set is right.**
- **Wrong versions let through:**
  1. `pendingViewportChange = true` set before the null-box check. On a canvas of no size the line would then stay silent for good. No test has such a canvas.
  2. A canvas that answers `cameraFitted` true for a batch without geometry while the fit is armed. Harmless.
  
  Neither blocks. The first deserves a line in the build gate's reading.

## 6. Section 5

- **R6a:** `drive-2.mjs` has the form's hash. As it stands it makes the control, g09 to g16, z1 to z4, c1 and c2: 14 attempts. 12 of 12 is a fair prediction, since both ground runs showed the fault in every filter attempt.
- **R6b:** see B4. Pictures and logs carry fixed names, so a second start in one run folder overwrites the first.
- **Planned or waiting:** the driver can tell, by its order line and its request lines. It is not the session log that tells, as the form says. An attempt whose gesture came after the first batch would be miscounted as waiting (R12).
- **R7:** the three suites and `build:measure` exist on the branch.
  - `e2e:regression` reads eight fixtures and `e2e:selection` five. `e2e:open-fills-fit-view` reads one and checks its sha256. All are in the fixed folder.
  - The third needs `--measure-build <exe>`. None needs a further environment input.
  - The brief says four suites; the form names three. I read three as meant.
- **Workflows that start:**
  - shell: the tests job, and the installer build;
  - governance: both jobs, by `docs/adr/**`;
  - sign-off check, exposure scan and ported notices, which have no path filter.
  
  The Rust workflow with macOS, the viewer, the format check and the spike workflows do not start. The form leaves out the last three that start (R15).
- **Stops:** each is reachable and can be decided. "One of the two cases missing" can happen by chance; as a stop it is still clear.

## 7. Sections 2.3 and 2.4

| Text | Result |
|---|---|
| ADR-028's note, 156 and 1,793 bytes | Hashes right. Every clause true on the branch, by the symbols in the form's table. The table's own Reopen remark is B2. |
| Item 64's bracket, 219 bytes | Hash right. True: `relinquishFill` leaves the wait running, and `handleViewportChange` plans when a frame exists. |
| Item 64's timing case at its end | Stays true. |
| Item 68, proposed title | True. |
| "the map can ask for tiles of the view it shows at that instant", under the new filter | True: `wasCurrent`, `currentFilter`. |
| "the map asks for the tiles of the view it then shows, with no pan or zoom" | True, except after a Cancel in the moment or with a full render budget. Both need the timing inside one request, so they belong in the item's comment (R9). |
| "This was met once" | True. |

- Items 7, 39, 56, 61, 64 (shown words), 97, 98, 101 and 102 stay true. By search I found no README, QUICKSTART or e2e README line that becomes untrue.
- **AC12 is out of date before this twin.** On the branch the refill's first look, at its clean end, already plans the shown view. So "at most the first 10,000 rows ... until your pan or zoom" does not hold in general. I did not run it. To the advisor.

## 8. Section 7

The piece's own commits, added plus removed: `WorkingCanvas.tsx` 10, `candidateArmSession.ts` 21, its test 468, the wiring test 25, ADR-028 4, KNOWN-LIMITATIONS 2. The table's sums are right (581, at most 623, 7 files), and its ceilings are fair.

## 9. The eight questions

1. **Yes.** Otherwise the branch ships a limitation it no longer has. Add R9.
2. **Yes,** with R4 and R5. Comments only.
3. **Yes.** A plain reset arms the fit and would prove the opposite.
4. **Yes.** Twin 2's sentence that no twin answers it is wrong for the first half of item 68.
5. **Yes.** It points to main's record, and A1 and A2 show the same on the branch.
6. **Yes.** The fault is on file from two runs, and 12 attempts are enough to show it still stands.
7. **Yes.** On this branch that refill fits the map again, so twin 5's third way differs.
8. **Yes.** Two of the shared files are changed by twins 2 and 3 first.

## 10 and 11. v0.2.0 and posture

- **v0.2.0:** no word of the form says it is tagged or released. I found no `v0.2` tag.
- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. At most one more plan per fit, by the same requests.
- (c) What the page may call, or `capabilities/`: changes nothing.

## The pairs

The script's output (`D:/wt-data/twin4-1224/r/w/pairs-2.mjs`):
```
OK   R1 | line 30 | whole lines, once | NOT BLOCKING
OK   R2 | line 32 | whole lines, once | BLOCKING (Evidence)
OK   R3 | line 65 | whole lines, once | BLOCKING (Correctness, words only)
OK   R4 | line 86 | whole lines, once | BLOCKING (Correctness, words only)
OK   R5 | line 90 | whole lines, once | BLOCKING (Correctness, words only)
OK   R6 | line 97 | whole lines, once | BLOCKING (goes with R3 to R5)
OK   R7 | line 113 | whole lines, once | NOT BLOCKING
OK   R8 | line 155 | whole lines, once | BLOCKING (Correctness, words only)
OK   R9 | line 184 | whole lines, once | NOT BLOCKING
OK   R10 | line 277 | whole lines, once | BLOCKING (Evidence)
OK   R11 | line 282 | whole lines, once | BLOCKING (goes with R10)
OK   R12 | line 285 | whole lines, once | NOT BLOCKING
OK   R13 | line 286 | whole lines, once | BLOCKING (goes with R10)
OK   R14 | line 287 | whole lines, once | BLOCKING (goes with R10)
OK   R15 | line 296 | whole lines, once | NOT BLOCKING
PASS 15 pairs, 15 different lines; form lines 376 -> 377; new sha256 b37b4176f8385f51e6cc792d1d7773601303c2e4160f073c5f8a98b4015c8788; bytes 39992
```
The new sha256 is that of the form with these fifteen pairs alone. The same pairs, whole, are in `D:/wt-data/twin4-1224/r/w/pairs-out.md`.

**R1** — section 0.1, the table, the Clear row. NOT BLOCKING

OLD
```
| Clear, then a drag: 2 (c1, c2) | **0 of 2**; the line said that parts of the view are not drawn, to stay within the render budget | 22,080 and 15,128 | no, and it need not: the line is true |
```
NEW
```
| Clear, then a drag: 2 (c1, c2) | **0 of 2**; the line said that parts of the view are not drawn, to stay within the render budget | 22,080 and 15,128 | by reading the block acts there too, but its plan can ask for nothing while the render budget is full; the line is true |
```

**R2** — section 0.1, why the order does not matter. BLOCKING (Evidence)

OLD
```
- **Why the order does not matter to the repair.** The new code asks one question when the map fits itself: was a view planned since the filter was applied (`hasPlanned`), or is one waiting to be planned (`pendingViewportChange`)? In the attempts whose order held the first is true. In the others the second is, or the first. Both lead to the same wait and the same plan. On main the same 6-or-so attempts are the "waiting" ones, and all were filled.
```
NEW
```
- **Why the order does not matter to the repair.** The new code asks one question when the map fits itself: was a view planned since the filter was applied (`hasPlanned`), or is one waiting to be planned (`pendingViewportChange`)? In the attempts whose order held the first is true. In the others the second is, or the first. Both lead to the same wait and the same plan. On main six attempts were the "waiting" ones too (g02, g03, g04, g06, g07 and g10; four of them are among the branch's six), and all were filled.
```

**R3** — section 1, C7. BLOCKING (Correctness, words only)

OLD
```
- **C7, on this branch only.** A filter is changed while the previous first load is just finishing, and that load's end plans the old view. When the new load's data then fits the map, the fitted view is asked for too, and no complete sentence comes before that plan. *Falsified by* P9.
```
NEW
```
- **C7, on this branch only.** A filter is changed while the previous first load is just finishing, and that load's end plans the old view. When the new load's data then fits the map, the fitted view is asked for too, unless a Cancel came first, and no complete sentence comes between that fit and that plan. *Falsified by* P9.
```

**R4** — section 2.1, the proposed comment in candidateArmSession.ts. BLOCKING (Correctness, words only)

OLD
```
> That plan sets `hasPlanned`, so the new look's own terminal plans nothing: the view its data then fits is asked for by the block in `ingestAndMaybeEstablishFrame` (the fit after a move), and no complete sentence comes before that plan.
```
NEW
```
> That plan sets `hasPlanned`, so the new look's own terminal plans nothing: the view its data then fits is asked for by the block in `ingestAndMaybeEstablishFrame` (the fit after a move), unless a Cancel came first, and no complete sentence comes between that fit and that plan.
```

**R5** — section 2.1, the proposed comment in residencyStatus.ts. BLOCKING (Correctness, words only)

OLD
```
> is read as current and can plan the view shown then; when the new look's data then fits the map, the fitted view is asked for in its turn, and the first clause is not sent before that plan.
```
NEW
```
> is read as current and can plan the view shown then; when the new look's data then fits the map, the fitted view is asked for in its turn, unless a Cancel came first, and the first clause is not sent between that fit and that plan.
```

**R6** — section 2.1, the clause table. BLOCKING (goes with R3 to R5)

OLD
```
| no complete sentence before that plan | `pendingViewportChange` is set in the block, and `settledState` answers no settled state while it stands |
```
NEW
```
| no complete sentence between that fit and that plan | `pendingViewportChange` is set in the block, and `settledState` answers no settled state while it stands. Before the fit the line can say, truly, that all of the earlier view is shown |
| unless a Cancel came first | `relinquishFill` sets `hasPlanned` to false, so with no view waiting the block is passed over; the line is then the stopped one, never the complete one |
```

**R7** — section 2.2, D5. NOT BLOCKING

OLD
```
| D5 | The first load, its tiles, and the moment before its stream | An earlier load that ends in that moment is read as the current one and plans the view shown (item 68). | Repaired, by `untiledLookGeneration`. | **Holds, and answers more:** the fitted view is planned after it (C7). **Two comments and item 68 would be untrue** (§2.1, §2.4). |
```
NEW
```
| D5 | The first load, its tiles, and the moment before its stream | An earlier load that ends in that moment is read as the current one and plans the view shown (item 68). Its batches in that moment are taken in too, and can make the map fit. | Repaired, by `untiledLookGeneration`. | **Holds, and answers more:** a fit by such a batch is planned by the block or by the end of a look; the fitted view is planned after it (C7). **Two comments and item 68 would be untrue** (§2.1, §2.4). |
```

**R8** — section 2.3, the clause table, Reopen. BLOCKING (Correctness, words only)

OLD
```
| Reopen | True. Near the budget, item 97's pause can leave the fitted view's plan with nothing asked for, but the line then speaks of the budget. |
```
NEW
```
| Reopen | True. Near the budget, item 97's pause can leave the fitted view's plan with nothing asked for; the line is then the over-budget one or the one that says some areas were not loaded, never the complete one over a part not drawn. |
```

**R9** — section 2.4, item 68's comment. NOT BLOCKING

OLD
```
Its comment names this form and P9, and says which words are replaced and by whose ruling.
```
NEW
```
Its comment names this form and P9, and says which words are replaced and by whose ruling. It also names two cases in which the fitted view's tiles are not all asked for, both inside that moment (AUTONOMY section 31): a Cancel pressed there, after which the line says that filling stopped, and a full render budget (item 97). In neither does the line say that all features are shown.
```

**R10** — section 5, R6b. BLOCKING (Evidence)

OLD
```
- **R6b, at the head:** the same driver with one line changed, the loop's start back at 0, so that it makes all 22 attempts; its new sha256 is recorded.
```
NEW
```
- **R6b, at the head, in two starts,** each in a run folder of its own, since the driver writes its pictures and logs under fixed names. The first start: `drive-2.mjs` as in R6a (g09 to g16, z1 to z4, c1, c2). The second: the same driver with one line changed, the loop from 0 to 8 in place of 8 to 16 (g01 to g08, and z1 to z4, c1 and c2 once more); its new sha256 is recorded. One start cannot be counted on for all 22 attempts: the driver begins no attempt later than 2,350 s after its start, and in A2 the last of 14 attempts ended more than 2,030 s after the control's file was open. Every attempt of both starts is reported.
```

**R11** — section 5, R6b, the table. BLOCKING (goes with R10)

OLD
```
| 16 drags, 4 wheels | 20 of 20 end with 25,600 drawn, 0 not drawn and the complete sentence, **before** the small drag |
```
NEW
```
| 16 drags, and 4 wheels in each start | 24 of 24 end with 25,600 drawn, 0 not drawn and the complete sentence, **before** the small drag |
```

**R12** — section 5, planned or waiting. NOT BLOCKING

OLD
```
- For each attempt the report says whether the moved view was planned or still waiting at the fit. The session's log tells: a request with an area before the first batch means planned; the first such request about one wait after it means waiting. Both must occur among the 20.
```
NEW
```
- For each attempt the report says whether the moved view was planned or still waiting at the fit. The driver's order line and its request lines tell, by the page's clock: with the gesture's end before the first batch, a request with an area before that batch means planned, and the first such request about one wait after it means waiting. An attempt whose gesture ended after the first batch is neither, and is named. Both must occur among the 24.
```

**R13** — section 5, what is a failure. BLOCKING (goes with R10)

OLD
```
- **What is a failure:** at the head, any complete sentence with a cell of the shown view not drawn; any of the 20 that ends otherwise; one of the two cases missing. On the ground, any of the 12 without the fault. 19 of 20 is a failure.
```
NEW
```
- **What is a failure:** at the head, any complete sentence with a cell of the shown view not drawn; any of the 24 that ends otherwise, or one of the 22 attempts not made; one of the two cases missing. On the ground, any of the 12 without the fault. 23 of 24 is a failure.
```

**R14** — section 5, the window gone. BLOCKING (goes with R10)

OLD
```
- **If the window is gone** part-way, as in A1: the attempts made are reported, those not made are named, and there is no second start before the advisor answers.
```
NEW
```
- **If the window is gone** part-way, as in A1: the attempts made are reported, those not made are named, and there is no further start before the advisor answers.
```

**R15** — section 5, on the pull request. NOT BLOCKING

OLD
```
**On the pull request.** The shell workflow starts, on Windows, and so do the governance checks, by the ADR's path. **The workflow with the macOS job does not start:** its path filters name `kernel/`, `engine/`, `renderer/`, two protocol folders, the Cargo files and itself, and this twin touches none. So no macOS result is waited for, item 2 of ADV-2026-12-22-16 is not needed, and nothing says that macOS was green. If the job starts after all, the diff holds a file it should not: stop.
```
NEW
```
**On the pull request.** The shell workflow starts, on Windows, with its two jobs (the tests, and the build of the installer), and so do the governance checks, by the ADR's path. The sign-off check, the exposure scan and the ported-notices check start on every pull request. **The workflow with the macOS job does not start:** its path filters name `kernel/`, `engine/`, `renderer/`, two protocol folders, the Cargo files and itself, and this twin touches none. So no macOS result is waited for, item 2 of ADV-2026-12-22-16 is not needed, and nothing says that macOS was green. If the job starts after all, the diff holds a file it should not: stop.
```

## To the advisor

1. R6b in two starts (R10): is that the way, or should the driver's two deadlines be raised instead? I recommend two starts. One start of 14 attempts has a run on file, and a shorter run is less exposed to the lost window of A1.
2. Item 68's words, with the two cases of R9 in its comment.
3. Walkthrough row AC12, out of date before this twin.
4. The doc of `pendingViewportChange` in `residencyStatus.ts`: leave it as on main, or let the twin add the second place. I recommend leaving it.
5. The eight questions: yes to each.

## Read

- **Whole:** the form; the eight questions; the rulings in `a`; `piece-472.diff`; the piece's form; `candidateArmSession.ts` on the branch.
- **In part:**
  - `a`: the twin-as-git-makes-it diff, twin 2's diff (session and manager), twin 2's form by search.
  - Shell sources: `residencyStatus.ts`, `WorkingCanvas.tsx` and its wiring test, `App.tsx`, `package.json`.
  - Suites and workflows: the three suites by search, the workflows' triggers and job names.
  - Documents: the KNOWN-LIMITATIONS items named above, walkthrough row AC12, QUICKSTART.
  - `drive-2.mjs`: all but the ends of its longest lines.
  - On origin/main: A1 and A2 (nearly whole), the first run's report, the piece's worker reports and build gate, by search.
- **By diff, main before the piece against 514f9e11:** the shell's session, canvas, ingest, status and tile manager.

## Not read

Twin 1's form beyond a search; `twin-1-as-built.diff` (I read the checkout instead); the test part of twin 2's diff; the architect's report; any log of any run. I did not check that `H.parquet` is there or its hash; the form gives that to the custodian. Existing tests were not walked one by one.

## Departures

- Three of my calls began with a change of folder, against the brief. Nothing followed from it.
- I listed five folders: `D:/wt-data/twin4-1224` with its `a` and `r`; `D:/wt-data/applypan-v02-1223/logs`; the branch's `testUtils`; its `scripts/plan` and workflow folder; and the fixtures folder of the main checkout.
- I opened only `drive-2.mjs` in the run's folder, and compared it with `drive.mjs` there by a diff.
- Two prints were longer than the tool shows. I cut and reran them and did not open the saved copies.
- `pairs.mjs` passed. I then reworded one cell of R6 in a second file, `pairs-2.mjs`, and ran that. The output above is the second's. No script gave a FAIL.
- Nothing in any repository or checkout was changed.

No call was refused.

---

*Filed by the custodian as it arrived, (26247 bytes, sha256 b9daa4ab64fda5473434f9078e551fded3cfbd14c006520a29b0b7f4aa1bc5b9). The custodian's script finds each of the fifteen pairs once in the draft and gets the same bytes and hash with them as the reviewer gives. The draft is not committed as a form; the architect's form gate runs apart from this one.*
