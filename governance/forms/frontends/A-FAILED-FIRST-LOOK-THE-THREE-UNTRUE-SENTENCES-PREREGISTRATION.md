# frontends/shell: a first load that failed, the three untrue sentences put right (repair A) — full form, all four gates

*Nodes: `project-session-no-way-to-try-again-after-a-first-look-failed-before-any-batch` (its sentence only; the node stays open for repair C) and `after-a-new-filter-a-failed-first-look-says-part-failed-where-every-row-is-there`. Drafted by the architect agent on the custodian's brief, by reading at main 096831fba1e7ea32e46438341dee129bf655de01. Every outcome is a prediction. Committed before any code; append-only. An amendment made after an outcome was seen says so in its first line. §10 opens empty. Branch: `cut/a-failed-first-look`.*

**Gates and ruling** (the custodian's lines, filled in before the commit). Both form gates read the draft before this commit: `state/consults/gates/2026-12-24-a-failed-first-look-the-three-untrue-sentences-form-gate-reviewer.md` and `state/consults/gates/2026-12-24-a-failed-first-look-the-three-untrue-sentences-form-gate-architect.md`, each PASS WITH NOTES. ADV-2026-12-24-32 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-32-a-failed-first-load-repair-a-its-form-after-both-gates.md`) takes their twenty-six pairs. Where both gave a pair for one place, it says whose stands: in §2.1 the additions of both, in §2.2 the reviewer's list with one comment of the architect's added, in §2.4 and in the last rows of §2.5 the architect's, in step 6 of W-9 the reviewer's. The ruling also says three things that stand in the place of words below:
- **ADR-028's note** (item 3). Where §2.6, item 12 of §8 and step 6 of §9 have its words ruled before the build gates, the ruling has them fenced after both build gates, from a clause table of each. Until then the note's proposed words are the architect's skeleton, and each build gate signs it clause by clause:
  - *Trigger.* The partial-failure sentence stood over views whose every tile was whole, because the first look had failed elsewhere in the file.
  - *What changes.* Once a plan has run, that plan's tiles alone decide between failed, not loaded and complete. A look that fails before any plan keeps its own sentences. After the open has ended the line is not shown.
  - *What does not.* The budget latch, the protection, the order of the sentences, the accounting of tiles, and the log line of the look's end.
  - *What is left.* A failed look with whole tiles is told only in the session log and the Console, until repair B. Rows no area request finds stay as limitation items 31 and 90 say.
  - *Consequences.* No wire change and no claim of speed.
  - *Reopen if.* The complete sentence stands over a tile that failed or is not whole, or the look alone gives the partial-failure sentence after a plan.
- **The order** (item 5), for step 2 of §9. The advisor's draft for the human is ADV-2026-12-24-31, filed as a draft in the same commit as this form. The build, its runs and its gates go on. The merge waits for the human's typed approval of that draft, filed.
- **One clause for both build gates** (item 6). Each says from the code whether changes that were not saved are lost on the way round that PS advises.

**Base:** main when the piece is cut. Its full commit id, filled by a line of record before the first commit of code: ____. The worker reads the facts of §0 again there. A fact that no longer holds stops the piece.

Shell paths are under `frontends/shell/src/`. "Session" is `residency/candidateArmSession.ts`. "The look" is the first request of an open or of a reissue (an Apply, a Clear, a new Colour by column). It asks for no area, but for the one made after a refused Apply, which asks for the area last reported, if there is one; the same rules hold for it. A "plan" is the session's choice of tiles for the view. "The line" is the status bar's element `.residency-status`.

| Short name | Constant in `residency/residencyStatus.ts` | The sentence |
|---|---|---|
| W1 | `FIRST_LOOK_FAILED_NO_FRAME_TEXT` | The map couldn’t load data from this file. Reopen the file to try again. |
| W2 | `FIRST_LOOK_FAILED_TEXT` | The map couldn’t load data for this view. Pan or zoom to try again. |
| P1 | `SETTLED_PARTIAL_FAILURE_TEXT` | Filling has finished for this view, but part of this view failed to load; pan or zoom to retry. |
| PS | new: `FIRST_LOOK_FAILED_NO_FRAME_PROJECT_TEXT` | The map couldn’t load data from this file. To try again, open another file or project, then open this project again. |

"The complete sentence" begins "Showing all features in view."

## §0 Disclosure

**Authority.** ADV-2026-12-24-18 items 1, 6 and 8; ADV-2026-12-06-19 items 1 to 3 (both in `state/directives/` once filed); docs/01 principle 8; ADR-010 rule 5; ADR-028 Amendment 2 (c) and its appended note of 2026-12-24 (§2.6).

**Evidence, not authority.** `state/consults/2026-12-24-a-failed-first-look-what-the-user-sees-and-can-do-an-architects-paper.md`, parts 1, 4, 5 A and 6.

**What is wrong, as a user meets it**
1. *A project whose first load fails.* W1 says to reopen the file. Opening the same project again is refused, because the window still holds it. The advice cannot be followed.
2. *A new filter, then a zoom while the first load still runs.* Every area in view arrives whole. Then the first load fails somewhere else in the file. The line says that part of this view failed (P1). Nothing of the view failed.
3. *The file changes on disk and the open ends.* The map is cleared and a message says that the open has ended. The line still says "Pan or zoom to try again", or "Showing all features in view". Neither is true.

**Facts, each read in the code at the commit above**
1. `residencyStatusText` answers `candidate-first-look-failed` with W2 when `frame` is true, else with W1. `App.tsx` has one call of it, in the slot `"status.residency"`.
2. `App.tsx` holds `projectOffer`: the open that a reopen of a project returned. `handleReopened` alone writes it, in the same update as the admission. A save does not write it. `projectOffer === admitted.dataset` is true exactly when the open on the map came from a project.
3. `heldProjectRef` is written by a reopen and by every save. It cannot tell the two apart.
4. `failedCoveringTerminals` (session) has two writers: the manager's `onTerminal` for a tile, and the look's own `onTerminal` under `INITIAL_TILE_KEY`. Every plan and every reissue clears it. Its two readers, `isFillComplete` and `currentSettledState`, need a plan first. So the look's entry has an effect only when the look fails after a plan.
5. With no plan yet, the look's failure is told by a branch of its own, which does not read that map: rows drawn gives P1, no row gives W2 or W1 (`firstLookFailureStanding`). The next plan clears it.
6. After a plan, the look's end calls `emitResidencyStatus`. It decides in this order: over budget, failed, not loaded, not at rest, complete.
7. `isFillComplete` needs a plan, no failure, every tile of the last plan whole, and the shown view inside that plan. A tile that failed, was cut short, was refused or was never asked for is not whole.
8. `lookDeliveredAll` is false for a look that did not end `Completed`. So a failed look never gives the larger window's exemption.
9. A look refused before its stream starts writes nothing into `failedCoveringTerminals` today. The tiles alone already decide after it.
10. A batch that cannot be read is refused by the canvas before any row is taken in, so it holds no row's place against a tile.
11. `sessionEnded` (`App.tsx`) is set by the first end and cleared only by the next admission. That same update clears the line. No route that ends a session clears the line, and a status can still arrive after an end (the table's own route ends the open while the map's session runs on).
12. In the kernel, `open_project` calls `release_ended` before it takes the project's lock. A second reopen of an open project is refused `skp.project_open_elsewhere`.

**Not known before the first run:** whether a project over a file whose first row is cut short opens, and whether it can be saved after a Clear. §5 run 1 settles both.

## §1 Claims

- **C1.** In an open that came from a project, when the first load failed and no tile grid exists, the line reads PS, byte for byte, and never W1. *Falsified by* RS-F2, APP-FL1 or run step E4.
- **C2.** In any other open the line reads W1 there, a file whose project was saved after the open included. *Falsified by* APP-FL2, APP-FL3 or E1.
- **C3.** What PS advises is admitted by the kernel: another file or project opened, then this project again. *Falsified by* W-9 or E4.
- **C4.** Once a plan has run, the look's failure alone never gives P1. The planned tiles decide. *Falsified by* L1, L2 or S8.
- **C5.** No tile that failed or is not whole, and no view past the plan, reads complete because of this piece. *Falsified by* L3 to L7.
- **C6.** After an open has ended, by any route, the line shows nothing until the next admission. *Falsified by* APP-FL4, APP-FL5 or E5.

**Not claimed:**
- that trying again will work;
- that the cause is shown (repair B);
- that every row the look would have brought is on the map (§2.3);
- that a failed first load is told once a plan has run, or after a Cancel: in rows 4, 5, 7, 8, 10, 12, 13 and 14 of §2.2 nothing on the map screen says so, and only the session log and the Console hold it (repair B);
- anything for `release/v0.2`; any speed; any change for a screen reader.

## §2 The change

### 2.1 Which sentence, (i)

**`residency/residencyStatus.ts`.** Add the constant PS. Its comment names what PS does not cover: changes not saved are lost on that way, and the project is still refused while a cancelled export of the earlier open has not ended. Give `residencyStatusText` a second parameter, `openedFromProject: boolean = false`. In the case `candidate-first-look-failed` with `frame` false, answer PS when it is true, else W1. With `frame` true the answer is W2 in both. The doc comment of W1 says today that its second clause is untrue in a project session until this piece merges: replace that by where PS stands. The doc comments of W1 and of W2 each also say that no e2e reaches the sentence without a fault injector. The suite of §5 reaches both (E1, E3): each comment names its step in the place of that line.

**`App.tsx`.** The one call passes `projectOffer === admitted.dataset`. The doc comment of `projectOffer` names this second reader. `heldProjectRef` is not used. The session and the status events are not told the kind of open.

| The open on the map | Reads |
|---|---|
| a file opened directly | W1 |
| the same, its project saved afterwards | W1. Opening the file again starts a new load, so W1 is true |
| a file opened directly from the offer to recover unsaved work | W1 |
| a project | PS |
| the same after an Apply, a Clear, a recovered record or a later save, still with no grid | PS |
| any of them, once a grid exists | W2 |

### 2.2 The tiles decide, (ii)

**Session.** In the look's `onTerminal`, delete the block that writes `INITIAL_TILE_KEY` into `failedCoveringTerminals`. The log line `candidate-untiled-terminal` and every other line stay. No guard is added.

Correct the comments that say the look is counted: the doc of `failedCoveringTerminals`; the "Piece 2(iii)" comment above the deleted block; the comments in `isFillComplete` and `emitResidencyStatus` that say "(or untiled)"; the comment that says an earlier look "records no failure here"; the doc of `hasCoveringFailure` in `residencyStatus.ts`; the comment in `residencyStatusText` that names an untiled stream beside a covering tile; and the three places in the session that speak of the look's accounting beside the deleted block: the doc of `selfCancelledUntiledStreams`, the S-1 comment above the log line, and the words "accounting above" in the comment on the relinquished status. Each new comment says that a plan's own tiles decide, and names §2.3.

| # | Order of events | The line today | After |
|---|---|---|---|
| 1 | look fails, no plan, no grid | W1 | W1 or PS |
| 2 | look fails, no plan, grid, no row | W2 | W2 |
| 3 | look fails, no plan, rows drawn | P1 | P1; the next plan clears it |
| 4 | look fails between the plan and its tiles | P1 at the last tile | the tiles' own answer at the last tile |
| 5 | look fails after every tile is whole | P1 | complete |
| 6 | look fails, a tile failed too, either first | P1 | P1, from the tile's own record |
| 7 | look fails, a tile was refused or not asked for | P1 | "some areas were not loaded" |
| 8 | look fails over the render budget | the over-budget sentence | the same |
| 9 | Cancel with a grid, then the look's end | "Filling stopped" | the same: that look was cancelled |
| 10 | Cancel with no grid, then the look fails | "Filling stopped" | the same |
| 11 | second Apply, then the earlier look fails | nothing | the same |
| 12 | look fails while a move waits for its plan | not at rest; that plan decides | the same |
| 13 | the map fitted itself elsewhere, then the look fails | P1 | "some areas were not loaded" or the next plan; never complete past the plan |
| 14 | look failed after the plan, then a larger window | P1 | complete inside the plan, else "some areas were not loaded" |

Rows 4, 5, 7, 8, 10, 12, 13 and 14 say nothing untrue, and do not say that the first load failed. In rows 4, 5, 7, 13 and 14 P1 hinted at it, and only until the next plan. After this piece only the session log and the Console hold it in all eight. Repair B tells it.

### 2.3 Why no case becomes falsely complete

The complete sentence speaks of the view, and the tiles are the view's own requests. It still needs every one of them whole (facts 7 and 8).

One kind of row can be missing: a row that only the look would have brought. That is a row whose stored bounding box is missing, damaged or does not enclose its shape, so that no area request finds it. KNOWN-LIMITATIONS.md item 90 tells the user of it, and says that the line can still say "Showing all features in view". Item 31 tells of rows with no geometry and no box. Today the complete sentence already stands over such rows in three cases: after a look that reached its row limit, after a look refused at its start, and after the next pan. P1 hinted at them by accident and only until that pan. This piece ends the accident and says so here.

The covering piece (`governance/forms/frontends/COVERING-UNPLACED-ROWS-HELD-AND-THE-COUNT-SHOWN-FULL-PREREGISTRATION.md`) brings or counts those rows by a request of its own. Its §2.6 table, row 5, lists the look among the failures that give P1. **Whichever piece lands second ends that:** if this piece is second, it deletes the look from that row's code at its main-in; if the covering piece is second, an amendment of its form does. In both cases a failed count of its own request still keeps the complete sentence away. The second of the two takes main in and gets a narrow read. The look reaches row 5 only through the write that §2.2 deletes, so a merge can take it away and show no conflict. A gate reads it by name: if this piece is second, the reviewer's narrow read, with row 5 named in its brief; if the covering piece is second, its two build gates, which read the amendment. With both in, L1, L2 and S8 reach their sentence only after the covering piece's statement has answered; the second piece adapts them.

### 2.4 After the open has ended, (iii)

**`App.tsx`.** Before the slots: `const shownResidencyStatus = sessionEnded === null ? residencyStatus : null;`. The slot `"status.residency"` reads it in the place of `residencyStatus`, in its condition, in its inner test and in its call. The element's class, its `role` and the line for attributes not held do not change. The slot's comment gains the end of the open as one more way the line goes.

One test at the render covers every route: a tile's end, the look's end, a tile refused before its start, a reissue refused before its start, the host's `dataset_session_ended` event, the table's route, and a status that arrives afterwards. A clear written into `endSession` would miss the last, and is not built. A refused new open leaves the ended state, and so the empty line. The line for the file watcher already hides in this way (`WatcherStatusItem`). Every sentence of the line goes, not only the failed ones: the message above the map says that the open has ended, and no sentence about loading helps the user then. The map is cleared on every route but the table's own. There the rows drawn stay until the map's session learns of the end, and the line goes all the same. The development-only baseline arm shares the slot and follows.

### 2.5 Whose words, and what changes about when

| Sentence | Whose | By which record | What changes about when it is shown |
|---|---|---|---|
| W1 | the human's | ADV-2026-12-06-14 item 4 | no longer in an open that came from a project; no longer after an open has ended |
| W2 | the human's | the same | no longer after an open has ended |
| P1 | ruled 2026-09-06; it holds the human's phrase "part of this view failed to load" | string sight 24 (b) | no longer for a failed look once a plan has run; no longer after an open has ended |
| PS | first sentence the human's (W1's); second the advisor's | ADV-2026-12-06-19 item 2 | new: in the place of W1 in an open that came from a project |
| the complete sentence | the advisor's | ADV-2026-12-06-08 item 2, in by item 5 of the human's approved ADV-2026-12-06-14 | also shown where P1 stood wrongly; no longer after an open has ended |
| the sentence that some areas were not loaded | ruled 2026-09-06 | ledger entry 45 | also shown where P1 stood wrongly; no longer after an open has ended |
| the others of the line | as they stand | their own records | no longer after an open has ended |

No existing string changes by a byte.

### 2.6 Boundaries and posture

- **(a) docs/09:** opened. This piece changes nothing in it: no new source of data, no grant, no network, no content policy, no telemetry.
- **(b) ADR-019 and ADR-020:** opened. Changes nothing: no ticket, token, origin, socket or session rule.
- **(c) What the page may call, and `capabilities/`:** opened `frontends/shell/src-tauri/capabilities/default.json`. Changes nothing: no command, no field, no permission.
- No product line in the kernel, engine or protocol. No class of ADR-006 is touched: a status is not an operation. No dependence on the operating system.
- **ADR-028 (paraphrase).** Amendment 2 (c) has failures feed the typed accounting, and the note of 2026-12-24 lets the failed-load sentence stand where a load failed. After this piece a failed look feeds neither once a plan has run; a failed tile still does. No accepted text is edited. A note is appended at the end of that file, its words ruled by the advisor before the build gates, and both build gates check it clause by clause against the code.
- **The human's three rules of 2026-12-17.** No operation, control or tool is added or changed, so no count is owed beside a button; nothing changes on a scroll; the map is not moved.
- **The mark for screen readers** on the line is not made more reliable, and nothing speaks a failed load (ADV-2026-12-24-18 item 8). When the line goes at an end, its element goes, as it does today when no status stands.

## §3 Fixtures

A new ignored generator in `kernel/tests/manual_walkthrough_fixtures.rs`, `generate_the_broken_first_row_fixture`, after the pattern of `generate_the_broken_last_row_fixture`. It writes `broken-first-row.parquet`: LV95, declared `["Point"]`, with a covering, native `id` from 0, 5,000 rows. Row 0 is a point cut to 9 bytes; its box is 1 m wide, 1 km west of all others. The other 4,999 lie evenly in a 5 km by 5 km box. It asserts the row count, that row 0 alone is broken, and that row 0's box meets no other.

The unit tests use the harnesses in the tree. `App.streamFailure.test.tsx` gains stand-ins it lacks (`openProject`, `saveProject`, `recordStep`, `./skp/dialog`), taken over from `App.reopen.test.tsx`.

## §4 Tests and mutations

Each new test carries `// RECORDED MUTATION (M<n>, this form, section 4): …`, and later `// OBSERVED AT <commit> …` with the printed bytes. The runner changes one place, observes red, reverts, and gives the changed lines in the report.

| Test | File | Expects | On the base | Mutation that turns it red |
|---|---|---|---|---|
| RS-F2 | `residency/residencyStatus.test.ts`, beside RS-F1 | PS only with `frame` false and the flag; W1 without the flag; W2 with `frame` true, flag or not | red | M1 the flag is ignored; M2 PS also with `frame` true |
| L1 look fails after every tile is whole | `residency/candidateArmSession.refusal.test.ts`, new tests in the describe "case A-apply", where `panDuringApply` is declared | complete; the scan ends | red, P1 | M3 the deleted write put back |
| L2 look fails while the tile runs, then the tile is whole | same | no settled sentence at the failure; complete at the tile's end | red, P1 | M3 |
| L3 look fails and the tile fails, in both orders | same | P1 | green | M4 the manager's `onTerminal` no longer records a tile's failure |
| L4 look fails, the tile is refused twice | same | "some areas were not loaded" | red, P1 | M5 `isFillComplete` skips its loop over the tiles |
| L5 look fails over the render budget | same | the over-budget sentence | green | M6 the first branch of `emitResidencyStatus` is skipped |
| L6 look fails while a move waits | same | nothing settled; the move's tiles then decide | green | M7 `currentSettledState` passes no waiting change |
| L7 look fails after the plan, then the map grows past it | `residency/candidateArmSession.viewShown.test.tsx`, real canvas | complete, then "some areas were not loaded" | red at the first | M8 `lookDeliveredAll` ignores the terminal's kind |
| APP-FL1 project opened, look fails | `App.streamFailure.test.tsx`, real session | PS as a literal; W1 nowhere | red | M9 `App.tsx` passes `false` |
| APP-FL2 file opened directly, project saved, look fails | same | W1 | green | M10 the source is `heldProjectRef` |
| APP-FL3 project opened, then a file opened directly, whose look fails | same | W1 | green | M11 the source is `projectOffer !== null` |
| APP-FL4 a sentence stands, the open ends by the host's event; once with W1, once with the complete sentence | `App.lateResult.test.tsx`, candidate arm | `.residency-status` gone, `.canvas-session-ended` there | red | M12 the test on `sessionEnded` is dropped |
| APP-FL5 the open ends by `deps.onSessionEnded`, then a status arrives; then a refused open; then an admitted one with a status | same | nothing, nothing, the new open's sentence | red | M13 a single clear in `endSession` in the place of the test at the render |
| W-9 `a_project_reopens_after_another_open_was_made_and_its_own_was_closed` | `kernel/tests/project_reopen_skp.rs` | below | green | M14 `self.release_ended()` removed from `open_project` |

**W-9, the kernel's real open** (ADV-2026-12-06-19 item 3), with `rig`, `rig.reopen`, `rig.open`, `rig.close` and `write_f1` as they stand:
1. Reopen a saved project through the wire request: opened, A.
2. Open another file, B, while A stands.
3. Reopen the project: refused `skp.project_open_elsewhere`. This is the control: the other open alone does not free it.
4. Close A by the host's `close_dataset`. From step 1 on the test does not call `release_ended`; the rig's setup may, before it. The shell's own command also starts one on another thread and does not wait for it.
5. Reopen the project: opened, with the same project identity. B is still in the catalog.
6. The same once more, with another project in the place of the file. That second project is saved through the same `Projects` into a folder of its own: `rig.save` writes only to the rig's one folder.

The kernel's tests of the refused second reopen do not change: `each_reopen_refusal_reaches_the_wire_as_its_code_with_no_path_it_was_not_given`, `a_second_open_of_an_open_identity_is_refused_in_this_process_and_another`, `a_reopen_after_a_session_end_in_the_same_process_takes_the_lock`.

**Existing tests that change, two:**
1. `residency/candidateArmSession.test.ts`, "a GENUINE untiled failure (never self-cancelled), recorded after the last plan, prevents settled-complete until the next plan/reissue". Its `isFillComplete()` after the failure becomes true. Its name, its describe's title and its comments change with it. Its three checks of the log stay.
2. `residency/candidateArmSession.firstLookPlace.test.tsx`, "row 34, S8: a refill whose look cuts rows outside the view and then fails ends on the failure sentence". It is row 5 of §2.2, so its last sentence becomes the complete one and its name says so. Its second check stays. Its recorded mutation is run again and its line renewed.

**Beside one that stays green:** "an orphaned previous-generation untiled stream's late failed terminal is superseded …" (S-1). Its `isFillComplete()` check no longer tells the two apart, since no look is counted. A comment says that its log check now carries it.

**Green and unchanged, by name:** SR-B2-apply, SR-B3, SR-B-guard, the three SR-A-apply tests, MW5, V10, V16, V19, F12, F13, U-FL2 (c), APP-SR1, APP-SR2, RS-F1. Any other test that turns red is a stop.

## §5 Runs, predictions, stops

A new suite `e2e/failed-first-look.mjs`, after `broken-row.mjs` and `reopen.mjs` and by their hooks, on a scratch copy of the fixture. `--at base|head` picks the column it compares with. The records folder and `SPATIAL_IDE_AUDIT_LOG` lie under the run's folder.

| Step | Does | Base | Head |
|---|---|---|---|
| E1 | opens the file | W1 | W1 |
| E2 | Apply `id > 0` | complete | complete |
| E3 | Clear | W2 | W2 |
| E4 | saves the project; opens `filter-zoned.parquet`; opens the project; opens `filter-zoned.parquet`; opens the project again; then Clear | both opens admitted; W1 each time | both admitted; PS each time |
| E5 | touches the modification time of the scratch copy while the map is idle, by the means of `source-watch-idle.mjs`: no byte changes, and the suite makes no request | W1 stands beside `.canvas-session-ended` | the line is gone |

- **Run 1, before any product line:** E1 to E5 at the base with the generator and the suite alone in the tree. One warm-up launch, then three tries. The suite prints the sha256 of the fixture and of the scratch copy before and after each try, and they are equal.
- **Run 2, at the head:** E1 to E5, three tries.
- **Regression at the head, once each:** `broken-row`, `reopen`, `open-fills-fit-view`, `source-changed`, `regression`.

**Not run in the app:** the look failing after its tiles. It needs a first load that outlasts a zoom and then fails, and a delay built in would be a second build. It rests on L1 to L7 and S8, with the real session, L7 and S8 on the real canvas.

**Stops, each handed back with its output:**
- E3 leaves no view, so E4 cannot save; or a project over this file does not open. Then the base is reached by saving over a sound file and swapping the data with the app closed, and an amendment says so before code.
- A fact of §0 no longer holds at the base.
- Either open of E4 is refused.
- L1 is green on the base.
- A test not named in §4 turns red.
- A step differs between its three tries.

## §6 Instruments

vitest, `cargo test --locked` for the two kernel test files, the suite of §5, `verify-test-claims`, `verify-cites` before the build gates. Nothing is timed.

## §7 Ceilings

Lines added and deleted together, by `git diff --numstat` from the merge base. An overrun is class 8; this table is not edited.

| File | Ceiling |
|---|---|
| `residency/residencyStatus.ts` | 45 |
| `residency/candidateArmSession.ts` | 60 |
| `App.tsx` | 25 |
| `residency/residencyStatus.test.ts` | 35 |
| `residency/candidateArmSession.refusal.test.ts` | 190 |
| `residency/candidateArmSession.viewShown.test.tsx` | 45 |
| `residency/candidateArmSession.test.ts` | 45 |
| `residency/candidateArmSession.firstLookPlace.test.tsx` | 14 |
| `App.streamFailure.test.tsx` | 230 |
| `App.lateResult.test.tsx` | 110 |
| `kernel/tests/project_reopen_skp.rs` | 90 |
| `kernel/tests/manual_walkthrough_fixtures.rs` | 65 |
| `e2e/failed-first-look.mjs`, `e2e/README.md`, `package.json` | 320 together |
| `MANUAL-WALKTHROUGH.md` | 45 |
| `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` | 6 |

Estimate, not a ceiling: product about 60 lines, of them about 12 of code; tests, suite and documents about 850. A fourth product file is a stop.

**Documents.** `MANUAL-WALKTHROUGH.md` gains one Part under the next free letters, with a result log left blank: a file opened directly (W1), the same data in a project (PS, and its advice followed), and the file changed on disk (the line goes). Row T6 (c) is not changed until repair B stands. KNOWN-LIMITATIONS.md: items 31, 56, 90, 107 and 110 stay true and are not touched. If the new item on a failed first load is on main by then, three of its points become untrue: that a project's session gets no usable advice, that the line says part failed though everything arrived, and that the sentence stays after an end. One point is new and is added whether or not that item is on main by then: once everything in view is loaded, a failed first load is told only in the session log and the Console. The visible text of item 56 stays true; its source comment names W1's constant alone for a load with no grid, and goes to the advisor. The worker writes no words for any of these: the advisor fences them, and they land in this pull request.

## §8 Block on sight

1. A change to the class or `role` of `.residency-status`, or anything that makes it a more reliable live region; a failed load spoken through it (ADV-2026-12-24-18 item 8).
2. An existing string changed by a byte, or PS not byte for byte as ruled.
3. W1 in an open that came from a project, or PS in any other.
4. The complete sentence over a tile that failed or is not whole, or over a view past the plan.
5. `heldProjectRef` as the source of the kind of open; the kind of open put into the session or into an event.
6. A single clear at the end in the place of the test at the render.
7. A changed kernel test of the refused second reopen, or W-9 calling `release_ended` itself.
8. T6 (c), or item 31, 56, 90, 107 or 110, changed.
9. A sentence, comment or record that says trying again will work, or that the cause is shown.
10. A new command, field, permission or product file; anything for `release/v0.2`.
11. A row of §2.2 whose answer differs from the table without an amendment.
12. ADR-028's appended note missing at the build gates, a clause of it that the code does not bear, or an accepted line of that file edited.

## §9 Order and gates

1. Two form gates: the reviewer, and an architect who did not draft this. Each says, sentence by sentence, whose words the sentences of §2.5 are and what changes about when each is shown, and says (a), (b) and (c) in so many words.
2. The advisor's short draft goes to the human. The gates do not wait for it; the commit of this form does.
3. The form is committed. The base line is filled.
4. Commit 1: the generator and the suite. Run 1 at the base, recorded in §10.
5. Commit 2: the tests of §4, red and green as its fourth column says.
6. Commit 3: the change of §2. Then the documents, and ADR-028's note at the end of that file, once its words are ruled.
7. The mutations M1 to M14, then S8's own again.
8. Two build gates: the reviewer and an architect. Run 2 and the regression at the head.
9. Main taken in, and a narrow read if a path was shared. The closing amendment is references and hashes.

## §10 Amendments

(empty)

**The base line, a line of record (2026-12-24; no amendment):** the piece is cut from main at `2b025fd5f8099ee463084bbc71ff5d0cdb8eaa27`, the merge of pull request 478, on the branch `cut/a-failed-first-look`. The human's approval of the sentences is on main with ledger 1224y.

### Amendment 1, 2026-12-24 (the closing amendment; pull request 485 at `5bbe124e3e9612bc65b9dbaaecc07f22c783eb9d`)

References and hashes only. The piece's text is not changed by this amendment.

**Commits.** The build: 936c0c0cd, 88e0c97fa, 461c9a174, 02864a26f, 35a09b311. Main taken in at d6792c344 by f7cf3154c. The words: e74883d7c and, for ADR-028's note, 01afe060e; after the narrow reads b15cea96c and, for the note, 5bbe124e3.

**Gate records,** all in `state/consults/gates/`, each name beginning `2026-12-24-a-failed-first-look-the-three-untrue-sentences-`:
- `form-gate-architect.md` and `form-gate-reviewer.md`;
- `build-gate-architect.md` and `build-gate-reviewer.md`, both PASS WITH NOTES at 35a09b311, nothing blocking;
- `words-narrow-read-reviewer.md` and `the-adr-note-narrow-read-architect.md`, both PASS WITH NOTES at 01afe060e, nothing blocking.

**Run 1 and Run 2** of §5: `build-worker-report.md` in the same place. Run 1 ran at 88e0c97fa, with the product files of the base, all five steps as predicted in three tries; Run 2 at 35a09b311, the same; the five suites of the regression green once each. The app was not run again after main was taken in; no line of code changed with the words.

**The words** are those of ADV-2026-12-24-51 with the five places of ADV-2026-12-24-60 (`state/directives/`). Item 113: 5020 bytes, sha256 491dfbf57948c8e3fb679fa015649c231a082af70587d0c251b8889ed45fe3ef. The walkthrough's Part AN: 4198 bytes, sha256 6aa03b8970ce4043b9c96ecd891ef627131cab59993f03b0b75ed162e06c35d6. ADR-028's note: 2248 bytes, sha256 1c0f4be7f948bd822f74d7e2691fe709c272287ef5bfea8282e015194122435d, an append to that file as it stands on main.

**"And the Console".** Places of this form say that after a plan a failed first load is told in the session log and the Console: "Not claimed", the end of §2.2 and §7, and "What is left" in its head. Item 1 of ADV-2026-12-24-51 corrects them, counting the first three: the Console shows that a line was written to that log, and not what it says.

**Size,** against main at d6792c344: 829 lines added and 75 removed, 904 together, in 18 files; no row of §7 is passed. Class 2, one row: `KNOWN-LIMITATIONS.md`, 8 added and 8 removed, has no row in §7. The advisor fenced its texts.

**The checks at the head.** Product CI for the shell, run 51657457181: green. The Rust workspace, run 51657457252: Windows, Ubuntu and macOS green. The macOS job is green in its second attempt: its first got a machine and ended, at the step that builds the workspace, on the look-up of the package registry's host, with no crate compiled and no test run; ADV-2026-12-24-62 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-62-a-job-that-fails-at-the-registry-before-anything-is-compiled-may-run-again.md`) let it run again. Governance CI, runs 51657457548 and 51657452117, green. All 14 checks at that head are green. `verify-mutation` names one test without a recorded mutation, the ignored generator of the fixture.

**Whichever of this piece and pull request 481 lands second** takes main in and gives its Part of the walkthrough the next free letters: both call theirs AN.

**Left as a lead under the node:** the architect's two timing cases inside one request's round trip (ADV-2026-12-24-60 item 6).
