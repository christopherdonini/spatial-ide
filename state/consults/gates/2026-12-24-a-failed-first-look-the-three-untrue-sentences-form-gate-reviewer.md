VERDICT: PASS WITH NOTES — a failed first look, repair A, form gate, reviewer: blocking 1; corrections 11; facts right 12 of 12; orders right 14 of 14, an order missing 2, falsely complete 0; tests that hold 14 of 14, a third existing test turned red 0; run steps decidable 4 of 5; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-draft-1.md (25467 bytes, sha256 4c0a4ee27856c7df897f7331ecfd2f62210a457281aae139c7a6dc3b238e3bec) against main at a2b0c134 (a2b0c1340936e41da1db69431e73014a0c189e5f).

**Every test, mutation and run outcome below is a PREDICTION made by reading. Nothing was built or run.** Quotation marks hold words copied from a file; the rest is paraphrase.

REPORT PATH: state/consults/gates/2026-12-24-a-failed-first-look-the-three-untrue-sentences-form-gate-reviewer.md

## What blocks

**Evidence, 1. Closed by pair R1, no redesign.** Step E5 cannot happen as it is written.
- E5 changes the file "by the means of `source-changed.mjs`". That suite repoints a directory junction, which its own header calls "a change the advisory watcher cannot see".
- There, the session ends only when the next query's check refuses. In E5's state (a project open, first load failed, no tile grid) nothing asks: a pan plans no tile without a grid. So `.canvas-session-ended` would never appear, at the base or at the head.
- `source-watch-idle.mjs` has the right means. It touches the modification time while the app is idle, and the `dataset_session_ended` event ends the session. The bytes stay equal.
- Run 1 would have stopped on this before any product line. The form should still not be committed with a step that cannot answer.

**Correctness:** none.

**Documentation, must be fixed before the merge, not blocking:** R2 to R6. R7 to R11 are practical notes.

## 1. Section 0, the facts

| Fact | Result | Ground, by symbol |
|---|---|---|
| 1 | right | `residencyStatusText`; one call, slot `"status.residency"` |
| 2 | right | `handleReopened` alone writes `projectOffer`, in the same callback as `handleAdmitted` |
| 3 | right | `heldProjectRef` is written at a save and at a reopen |
| 4 | right | writers: the manager's `onTerminal` and the look's; readers `isFillComplete` and `currentSettledState`; cleared at a plan and a reissue |
| 5 | right | the no-plan branch does not read the map; `firstLookFailureStanding` |
| 6 | right | order in `emitResidencyStatus` |
| 7 | right | `isFillComplete`, `isTileWhole`, `shownViewIsPlanned`; a cut-off set of tiles is never complete either |
| 8 | right | `lookDeliveredAll` needs the kind `Completed` |
| 9 | right | a refused `viewportQuery` throws before any sink exists |
| 10 | right | `pushTileBatch` calls `decodeBatch` before `ingestTileBatch`; a throw takes in nothing |
| 11 | right | set by the first end, cleared only in `admitAndResetStaleUiState`; the table's `onSessionEnded` does not tell the map's session |
| 12 | right | `open_project` calls `release_ended`, then `ProjectLock::try_lock`; `LockRefused::Held` becomes `skp.project_open_elsewhere` |

## 2. Section 2.2, the orders

All fourteen rows: "today" is what the code gives, and "after" is what the change gives.

| Rows | Why |
|---|---|
| 1 to 3 | the no-plan branch is untouched |
| 4 to 7 | only the look's own record goes; each tile's record and `isTileWhole` stay |
| 8 | over budget is decided first |
| 9 to 11 | the look was cancelled, or its end is not of the current look |
| 12 | a waiting move keeps the state "not at rest" |
| 13, 14 | `shownViewIsPlanned` fails past the plan, and `lookDeliveredAll` is false for a failed look |

**Two orders the table lacks, neither falsely complete:**
- *A look refused before its start, once or twice.* It writes nothing today or after. The tiles of the next plan decide.
- *The look made after a refused Apply.* It carries an area, so the form's definition of the look is not exact (R5). It gets no exemption, and the same rules hold.

**The other orders I tried:**
- A reissue after a failed look is rows 1 to 3 again.
- A second Apply while a plan stands clears the plan's state, so nothing reads complete until a new plan.
- A Clear in a filled view is the same.
- The guard's second half kept by ADV-2026-12-24-07 item 4 is not touched.

**Can any order now say that every feature is shown while something of the view is missing?** Only for the rows §2.3 names, and the sentence already stands over those today. No new kind of case.

## 3. Section 2.3

True in all three cases:
- a look that reached its row limit ends `Completed`, and whole tiles then give the complete sentence;
- a look refused at its start records nothing. This needs a grid from an earlier look;
- the next pan's plan clears the record.

KNOWN-LIMITATIONS item 90 does quote the complete sentence as one the line can still show. The covering form's §2.6, row 5, does list "a tile, the look or the statement failed". The clash the form names is real.

## 4. Sections 2.1 and 2.5, whose words

I compared the four sentences by script. PS equals the fence of ADV-2026-12-06-19 item 2, and W1, W2 and P1 equal the source's constants, byte for byte (118, 74, 69 and 95 bytes).

- **W1** is the human's (ADV-2026-12-06-14 item 4). It no longer shows in an open that came from a project, nor after an open has ended.
- **W2** is the human's, by the same record. It no longer shows after an open has ended. Otherwise nothing changes.
- **P1** was ruled on 2026-09-06 (24(b) string sight) and holds the human's phrase "part of this view failed to load". It no longer shows for a failed look alone once a plan has run, nor after an end. It still shows for a failed tile, and for a failed look with rows drawn before any plan.
- **PS:** the first sentence is the human's. The second is the advisor's (ADV-2026-12-06-19 item 2), theirs to overturn. It is new, and stands only where W1 stood in a project's open.
- **The complete sentence** is the advisor's (ADV-2026-12-06-08 item 2), put in by ADV-2026-12-06-14, which the human approved. It now shows where P1 stood wrongly (row 5, and rows 4 and 14 when every tile is whole), and no longer after an end. The form's row says only "their own records" (R6).

**Clauses of PS against the code:** opening another file or project closes this open; the next reopen frees the lock and takes it; that reopen starts a new first look. True.

**`projectOffer === admitted.dataset`, way by way:**

| How the dataset came | The test gives |
|---|---|
| a file opened directly, by any control or a drop | false: a new dataset name |
| a project reopened, also after a re-link | true |
| the offer to recover, taken as a new open of the file | false |
| a recovered record applied inside the project's own open | stays true |
| a replaced open | follows the new one |
| a refused open | unchanged |
| a later save of a direct open | stays false |

It is true exactly when it should be.

## 5. Section 2.4

- **Routes that end a session:** a tile's end; the look's end; a tile refused before its start; a refused reissue; the host's event; the table's route; `endSession` with no manager.
- **Late statuses:** after the table's route the map's session still runs and can send any status. The test at the render covers all of these.
- **Other readers of `residencyStatus`:** none. The slot is the only one, so nothing else needs to stop.
- **One untrue reason:** the form says that the map is empty then. That is not so just after the table's own route (R4).

## 6. Section 4, the tests

| Test | Mutation turns it red | Scene can be built |
|---|---|---|
| RS-F2 | M1, M2: yes | yes |
| L1, L2 | M3: yes | yes; `panDuringApply` is local to one describe (R7) |
| L3 | M4: yes, falls to "some areas were not loaded" | yes |
| L4 | M5: yes, reads complete | yes |
| L5 | M6: yes | yes |
| L6 | M7: yes | yes |
| L7 | M8: yes | yes, on the real canvas rig |
| APP-FL1 to FL3 | M9, M10, M11: yes, one each | yes, with the stand-ins the form lists |
| APP-FL4 | M12: yes | yes; the harness captures the host's listener |
| APP-FL5 | M13: yes, the late status shows | yes |
| W-9 | M14: yes, at step 5 | yes; step 6 needs a word (R8) |

M12 also turns APP-FL5 red, and M3 also turns S8 red. Both are expected.

**The two existing tests that change** are the right two. S-1 stays green, and one of its checks no longer tells two states apart, as the form says.

**A third test turned red:** none found. I searched for the look's failure, `INITIAL_TILE_KEY`, `failedCoveringTerminals`, `candidate-first-look-failed` and `.residency-status`. No test or suite I read expects the line to stand while a session is ended.

**W-9 step by step:** 1 opened. 2 B enters the catalog and A keeps its lock. 3 refused, since `release_ended` keeps a live open. 4 `close_dataset` drops A and frees no lock itself. 5 `open_project` runs `release_ended`, takes the lock and opens; without that call it is refused, which is M14. 6 the same.

## 7. Section 5, the run

| Step | Decidable | Why |
|---|---|---|
| E1 | yes | no row arrives, no grid: W1 |
| E2 | yes | the filter leaves row 0 out before its shape is read |
| E3 | yes | the grid of E2 stays, no row: W2 |
| E4 | yes | see below |
| E5 | **no, until R1** | above |

- **E3 leaves a view to save from:** yes. `currentView` reads the held camera, which E2's fit wrote and Clear does not remove.
- **E4's second open is admitted:** yes, by fact 12. Its folder is known, so no question is asked. The saved view creates no grid, so W1 or PS is right there.
- **The point cut to nine bytes:** the producer hands it to `push_wkb` in row order, before any batch is flushed. The refusal is `engine.wkb` with no batch sent. The file is one row group by the writer's default.
- **The open itself:** its sanity check samples the box columns, not the shape, so row 0 does not stop the open. Run 1 settles it.
- **The stops:** each is reachable, or cheap to leave in.
- R11 adds the sha256 check the template's §3 asks for.

## 8. Section 7, the ceilings

- The tests, kernel and suite rows are enough.
- Two product rows are tight, because each changed comment line counts twice. My estimates are about 30 of 35 in `residencyStatus.ts` and 41 to 45 of 45 in the session file, before the comments of R2 and R3. R9 and R10 raise them to 45 and 60.
- The fourth product file as a stop is right: three suffice.
- If the new limitation item lands in this pull request, KNOWN-LIMITATIONS.md has no row. That is the advisor's text; the closing amendment can say so.
- `residencyStatus.ts` will grow, and older records cite its lines. Most of those cites are pinned at a commit; `verify-cites` in §6 is the check.

## 9. The five points

1. **Agree, keep W1:** the ruling speaks of a session opened from a project, and opening the file again does start a new load.
2. **Agree:** whichever piece lands second removes the look from that row, else its table contradicts this change.
3. **Agree, accept it:** the complete sentence already stands over such rows after any pan, and a guard here would keep an accident alive.
4. **Agree:** L1 to L7 and S8 drive the real session, L7 and S8 the real canvas; a delay built in would test another build.
5. **Agree:** the words can be judged only against the built code, so fence them with the build gates.

## 10. Posture

- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer, ADR-019 and ADR-020: changes nothing.
- (c) What the page may call, `capabilities/`: changes nothing.

## Corrections

**R1** — section 5, step E5. BLOCKING

OLD
```
| E5 | changes the scratch copy on disk, by the means of `source-changed.mjs` | W1 stands beside `.canvas-session-ended` | the line is gone |
```
NEW
```
| E5 | touches the modification time of the scratch copy while the map is idle, by the means of `source-watch-idle.mjs`: no byte changes, and the suite makes no request | W1 stands beside `.canvas-session-ended` | the line is gone |
```

**R2** — section 2.1, the comments of W1 and W2. NOT BLOCKING

OLD
```
**`residency/residencyStatus.ts`.** Add the constant PS. Give `residencyStatusText` a second parameter, `openedFromProject: boolean = false`. In the case `candidate-first-look-failed` with `frame` false, answer PS when it is true, else W1. With `frame` true the answer is W2 in both. The doc comment of W1 says today that its second clause is untrue in a project session until this piece merges: replace that by where PS stands.
```
NEW
```
**`residency/residencyStatus.ts`.** Add the constant PS. Give `residencyStatusText` a second parameter, `openedFromProject: boolean = false`. In the case `candidate-first-look-failed` with `frame` false, answer PS when it is true, else W1. With `frame` true the answer is W2 in both. The doc comment of W1 says today that its second clause is untrue in a project session until this piece merges: replace that by where PS stands. The doc comments of W1 and of W2 each also say that no e2e reaches the sentence without a fault injector. The suite of §5 reaches both (E1, E3): each comment names its step in the place of that line.
```

**R3** — section 2.2, the comments to correct. NOT BLOCKING

OLD
```
Correct the comments that say the look is counted: the doc of `failedCoveringTerminals`; the "Piece 2(iii)" comment above the deleted block; the comments in `isFillComplete` and `emitResidencyStatus` that say "(or untiled)"; the comment that says an earlier look "records no failure here"; the doc of `hasCoveringFailure` in `residencyStatus.ts`. Each new comment says that a plan's own tiles decide, and names §2.3.
```
NEW
```
Correct the comments that say the look is counted: the doc of `failedCoveringTerminals`; the "Piece 2(iii)" comment above the deleted block; the comments in `isFillComplete` and `emitResidencyStatus` that say "(or untiled)"; the comment that says an earlier look "records no failure here"; the doc of `hasCoveringFailure` in `residencyStatus.ts`; and the three places in the session that speak of the look's accounting beside the deleted block: the doc of `selfCancelledUntiledStreams`, the S-1 comment above the log line, and the words "accounting above" in the comment on the relinquished status. Each new comment says that a plan's own tiles decide, and names §2.3.
```

**R4** — section 2.4, the reason. NOT BLOCKING

OLD
```
One test at the render covers every route: a tile's end, the look's end, a tile refused before its start, a reissue refused before its start, the host's `dataset_session_ended` event, the table's route, and a status that arrives afterwards. A clear written into `endSession` would miss the last, and is not built. A refused new open leaves the ended state, and so the empty line. The line for the file watcher already hides in this way (`WatcherStatusItem`). Every sentence of the line goes, not only the failed ones: the map is empty then, and the message above it says why. The development-only baseline arm shares the slot and follows.
```
NEW
```
One test at the render covers every route: a tile's end, the look's end, a tile refused before its start, a reissue refused before its start, the host's `dataset_session_ended` event, the table's route, and a status that arrives afterwards. A clear written into `endSession` would miss the last, and is not built. A refused new open leaves the ended state, and so the empty line. The line for the file watcher already hides in this way (`WatcherStatusItem`). Every sentence of the line goes, not only the failed ones: the open has ended, and the message above it says why. By every route but the table's own the map is empty then; after that one the map's session still runs, and its line speaks of an open that has ended. The development-only baseline arm shares the slot and follows.
```

**R5** — the definition of the look. NOT BLOCKING

OLD
```
Shell paths are under `frontends/shell/src/`. "Session" is `residency/candidateArmSession.ts`. "The look" is the session's first request, which asks for no area. A "plan" is the session's choice of tiles for the view. "The line" is the status bar's element `.residency-status`.
```
NEW
```
Shell paths are under `frontends/shell/src/`. "Session" is `residency/candidateArmSession.ts`. "The look" is the first request of an open or of a reissue (an Apply, a Clear, a new Colour by column). It asks for no area, but for the one made after a refused Apply, which asks for the area last reported, if there is one; the same rules hold for it. A "plan" is the session's choice of tiles for the view. "The line" is the status bar's element `.residency-status`.
```

**R6** — section 2.5, whose words. NOT BLOCKING

OLD
```
| the complete sentence and the others of the line | as they stand | their own records | shown where P1 stood wrongly; no longer after an open has ended |
```
NEW
```
| the complete sentence | the advisor's | ADV-2026-12-06-08 item 2, which went in by ADV-2026-12-06-14, approved by the human | shown where P1 stood wrongly; no longer after an open has ended |
| the others of the line | as they stand | their own records, named in the doc of `residencyStatusText` | "some areas were not loaded" is shown where P1 stood for a failed look alone; none after an open has ended |
```

**R7** — section 4, L1. NOT BLOCKING

OLD
```
| L1 look fails after every tile is whole | `residency/candidateArmSession.refusal.test.ts`, new describe on `panDuringApply` | complete; the scan ends | red, P1 | M3 the deleted write put back |
```
NEW
```
| L1 look fails after every tile is whole | `residency/candidateArmSession.refusal.test.ts`, new tests in the describe "case A-apply", where `panDuringApply` is declared | complete; the scan ends | red, P1 | M3 the deleted write put back |
```

**R8** — section 4, W-9, step 6. NOT BLOCKING

OLD
```
6. The same once more, with another project in the place of the file.
```
NEW
```
6. The same once more, with another project in the place of the file. That second project is saved through the same `Projects` into a folder of its own: `rig.save` writes only to the rig's one folder.
```

**R9** — section 7, residencyStatus.ts. NOT BLOCKING

OLD
```
| `residency/residencyStatus.ts` | 35 |
```
NEW
```
| `residency/residencyStatus.ts` | 45 |
```

**R10** — section 7, candidateArmSession.ts. NOT BLOCKING

OLD
```
| `residency/candidateArmSession.ts` | 45 |
```
NEW
```
| `residency/candidateArmSession.ts` | 60 |
```

**R11** — section 5, run 1. NOT BLOCKING

OLD
```
- **Run 1, before any product line:** E1 to E5 at the base with the generator and the suite alone in the tree. One warm-up launch, then three tries.
```
NEW
```
- **Run 1, before any product line:** E1 to E5 at the base with the generator and the suite alone in the tree. One warm-up launch, then three tries. The suite prints the sha256 of the fixture and of the scratch copy before and after each try, and they are equal.
```

**The check script's output** (each OLD line stands once, no line is named twice):

```
form 25467 4c0a4ee27856c7df897f7331ecfd2f62210a457281aae139c7a6dc3b238e3bec
R1 BLOCKING line 193 old 141 new 232
R2 NOT BLOCKING line 65 old 428 new 629
R3 NOT BLOCKING line 82 old 417 new 669
R4 NOT BLOCKING line 115 old 638 new 785
R5 NOT BLOCKING line 7 old 277 new 463
R6 NOT BLOCKING line 125 old 154 new 408
R7 NOT BLOCKING line 151 old 195 new 239
R8 NOT BLOCKING line 171 old 69 new 200
R9 NOT BLOCKING line 219 old 39 new 39
R10 NOT BLOCKING line 220 old 43 new 43
R11 NOT BLOCKING line 195 old 148 new 262
PASS pairs 11, lines 11, faults 0
```

## For the advisor

1. The five points: I agree with each recommendation of the author.
2. The form's five sentences for the human are true against the code. In sentence 5, "its file changed" is one cause of an end; the piece acts at every end. It is true as an example.
3. The covering form's §2.6, row 5, needs the ruling of point 2 before the second of the two pieces takes main in.

## Files read

- *Given:* the form and the five points, whole.
- *Shell, `frontends/shell/src`:* `residency/residencyStatus.ts` whole; `residency/candidateArmSession.ts` and `App.tsx` in large part; `canvas/WorkingCanvas.tsx`, `canvas/tileGrid.ts`, `filter/FilterPanel.tsx`, `project/saveProject.ts`, `e2e-test-surface.ts` in part.
- *Shell tests:* `App.streamFailure.test.tsx` in part; the refusal, viewShown, mintWindow, firstLookPlace, failedTile and main session tests in part; `App.lateResult.test.tsx`, `App.jobs.test.tsx`, `App.test.ts` by search.
- *Suites, `frontends/shell/e2e`:* `broken-row.mjs` whole; `source-changed.mjs`, `source-watch-idle.mjs`, `reopen.mjs` in part; others by search.
- *Kernel and engine:* `kernel/src/project/mod.rs`, `kernel/src/skp.rs`, `kernel/tests/project_reopen_skp.rs`, `kernel/tests/project_reopen.rs`, `kernel/tests/manual_walkthrough_fixtures.rs`, `frontends/shell/src-tauri/src/commands.rs`, `engine/src/stream.rs`, `engine/src/dataset.rs` in part.
- *Records:* ADV-2026-12-24-18, ADV-2026-12-24-07 and ADV-2026-12-06-19 whole; ADV-2026-12-06-08 in part; the paper, the covering form, the template and KNOWN-LIMITATIONS items 31, 56, 90, 107 and 110 in part; docs/09, ADR-019 and ADR-020, their openings; `capabilities/default.json` whole.

**Not read:** the other form gate's report (I did not look for it); the merged piece's form but by search; ADV-2026-12-06-14 itself (its items are taken from the source comments and other records); the covering form's amendments but by search; docs/09 and both ADRs past their openings; the walkthrough but for searched lines.

## Departures

- Several prints ran past about 200 lines. One was longer than the tool shows; I did not open the saved copy, and cut and reran it.
- My context was condensed once midway, so part of the shell reading rests on my own notes.
- One command defined a harmless shell function named `cd`. No folder was changed.
- I made the folder D:/wt-data/firstlook-a-1224/r/w with three scripts and the pairs file. I changed one phrase in the script that makes the pairs after its first PASS (R5, "if there is one") and ran the unchanged check again.
- Folders listed: `state/directives`, `docs/adr`, `engine/src` and the root of the read checkout.

No call was refused.

---

*Filed by the custodian as it arrived, (22206 bytes, sha256 4cff9958713e02ff7fb1d1a753b35193539f2b931697b44314a19e8fc083e0cc). The custodian's script puts the eleven pairs into the draft, each found once.*
