A FAILED FIRST LOOK, REPAIR A, BUILD: PUBLISHED 35a09b3110089b863a1b62aa9050584bac3eec9f; base 2b025fd5; commits 5; files 15; lines added plus removed 852; run 1 as predicted 5 of 5 steps, 3 tries; tests red on the base as named yes; mutations run 15 of 15, red as named 15 of 15; vitest exit 0, tsc 0, verify 0, cargo 0, fmt 0; run 2 as predicted 5 of 5, 3 tries; suites green 5 of 5; cites 0, quotes 0, test-claims 0, verify-mutation 1

Worker: Sonnet 5.5. Worktree D:/wt/firstlook-a-1224, branch cut/a-failed-first-look, pushed. ls-remote shows 35a09b3110089b863a1b62aa9050584bac3eec9f; status is empty. No PR opened. The last floor check printed "/c above floor" and "/d above floor".

**One check failed: verify-mutation exits 1.** It reports 2 of 18 new tests with no recorded mutation naming them. I reported it as is and did not edit anything after it.
- MISS 1: `residencyStatus.test.ts`, the `it("reads PS only with no frame and the flag; ...")` of RS-F2. My M1/M2 RECORDED MUTATION comments sit above the `describe` and name "this test", not the `it` description.
- MISS 2: `kernel/tests/manual_walkthrough_fixtures.rs`, `generate_the_broken_first_row_fixture`. It is an ignored generator and guards no behaviour, so no mutation applies.
- The other 16 new tests are `ok`. Full output: w-33-mutation.log in the work folder.

## 1. Commits (base 2b025fd5f8099ee463084bbc71ff5d0cdb8eaa27, oldest first)
1. 936c0c0cd test: shell: a failed first look, the generator and the suite
2. 88e0c97fa test: shell: the suite waits only for the hooks that exist before a file is open
3. 461c9a174 test: shell: the tests of a failed first look, red on the base as named
4. 02864a26f fix: shell: after a failed first load the status bar says only what is true
5. 35a09b311 docs: shell: the recorded mutations of the tests on a failed first look

The brief's "commit 2" is the fix commit. I followed form §9's order instead: tests in their own commit, then the change in its own commit.

## 2. Numstat (added+removed vs §7 ceiling)

| File | Added+removed | Ceiling |
|---|---|---|
| residency/residencyStatus.ts | 28 | 45 |
| residency/candidateArmSession.ts | 53 | 60 |
| App.tsx | 14 | 25 |
| residencyStatus.test.ts | 23 | 35 |
| candidateArmSession.refusal.test.ts | 128 | 190 |
| candidateArmSession.viewShown.test.tsx | 20 | 45 |
| candidateArmSession.test.ts | 33 | 45 |
| candidateArmSession.firstLookPlace.test.tsx | 8 | 14 |
| App.streamFailure.test.tsx | 93 | 230 |
| App.lateResult.test.tsx | 72 | 110 |
| kernel/tests/project_reopen_skp.rs | 81 | 90 |
| kernel/tests/manual_walkthrough_fixtures.rs | 46 | 65 |
| e2e/failed-first-look.mjs 242 + e2e/README.md 10 + package.json 1 | 253 together | 320 |

- Total added 787, removed 65, so 852 over 15 files. Nothing is past its row, and there is no file outside the table.
- Exactly three product files changed: residencyStatus.ts, candidateArmSession.ts and App.tsx.
- `git diff --check` is clean (rc 0).
- No lockfile, workflow, Cargo.toml or capabilities file is in the diff.
- No protocol/ or kernel/src change.
- MANUAL-WALKTHROUGH.md, KNOWN-LIMITATIONS.md and docs/adr are untouched.

## 3. §0 facts
Re-read at the base by symbol (step 2). All held, and none stopped the piece.

## 4. Run 1 (base product code)
- **First launch (hold 4):** VOID, 0 steps, exit 2, "waited 90000ms for the app header and the hooks; the last reading was false".
  - My suite waited for `capturePixels`, which `WorkingCanvas` registers only after a file is open.
  - I counted it as an own-suite fault (round 1 of at most 4), not a warm-up, because the app came up.
  - Fixed in 88e0c97fa (1 line).
- **Three tries (hold 5, at 88e0c97fa, product identical to base):** each exit 0 and 5/5 PASS, no warm-up.
  - E1 W1.
  - E2 "Showing all features in view. 4999 features loaded, including any outside the view."
  - E3 W2.
  - E4 W1 after the first project open, after the second, and after Clear.
  - E5 `.canvas-session-ended` shown, with the line reading W1.
  - The fixture sha256 is 66859eff1a60a8f242b6ac0a469735e192f311882e1330abe288185d639f896e. It was equal before and after, scratch copy included.

## 5. Step 5: tests on the base product code
Hold 6 gave vitest "10 failed | 226 passed" and cargo 9 passed, W-9 ok. The ten red, with their messages:
- RS-F2: expected PS, received W1.
- Changed untiled-failure test: `expected false to be true`.
- L1 and L2: `settled "complete"` expected, `"partial-failure"` received.
- L4: expected `"partial"`, received `"partial-failure"`.
- APP-FL1: expected PS, received W1.
- APP-FL4: `the failed-load sentence is gone: expected 'The map couldn’t load data from this …' to be null`.
- APP-FL5: `a status that arrives after the end shows nothing: expected … to be null`.
- S8 (changed): `the last sentence is the complete one: expected 'Filling has finished for this view, b…' to match /^Showing all features…`.
- L7: its first sentence, `the look failed and every tile of its plan is whole: the complete sentence: expected 'Filling has finished for this view, b…' to match …`.

Green on base, as predicted: L3 (both orders), L5, L6, APP-FL2, APP-FL3, W-9.

Two own-test faults, both corrected before the product change:
- APP-FL4 first failed with `TypeError: deps.candidate.notifySessionEnded is not a function`. My candidate-session mock lacked it. I added it to the mock, and hold 7 then gave the predicted red.
- L7 first moved the camera and planned again, so the last query was a tiled plan and the larger map re-planned and read complete.
  - I replaced the move with `applyView` of the current view, so no area is last asked for.
  - Green at the change: hold 11, `Tests 1 passed`.
  - Red on the base at its first sentence: hold 12, `the look failed and every tile of its plan is whole: the complete sentence: expected 'Filling has finished for this view, b…' to match /^Showing all features in view\. \d+ f…/`.
  - For that base run I copied the three product files aside, put the base versions back, ran, and restored the copies. Their sha256 matched before and after. No stash was used.

## 6. Mutations (head 02864a26f384daea0a0d6a43f930f09ddae75a77)
One edit each, and each reverted by `git checkout -- frontends/shell/src kernel/src`. The status was empty before and after every one. The OBSERVED lines are in commit 35a09b311.

| Mutation | Changed line | Predicted red (stayed red) | Other red, recorded |
|---|---|---|---|
| M1 | `return openedFromProject ? PS : W1;` → `return FIRST_LOOK_FAILED_NO_FRAME_TEXT;` | RS-F2, "expected 'The map couldn’t load data from this …' to be 'The map couldn’t load data from this …'" | none |
| M2 | `if (status.frame)` → `if (status.frame && !openedFromProject)` | RS-F2, "…to be 'The map couldn’t load data for this v…'" | none |
| M3 | put back the look's `failedCoveringTerminals.set(INITIAL_TILE_KEY, …)` | L1, L2, and the changed untiled test (`expected false to be true`) | L4 |
| M4 | manager `onTerminal`: `if (false) failedCoveringTerminals.set(tileKey, …)` | L3 (both orders), "expected { …(3) } to deeply equal { …(3) }" | SR-A-apply-failed |
| M5 | `for (const tileKey of lastCoveringTileKeys)` → `of [] as string[]` | L4 | SR-A1, SR-A2, SR-A3, SR-A4, SR-A-control, SR-A-apply-refused |
| M6 | `if (overBudget) {` → `if (false && overBudget) {` | L5, "the budget is over before the look fails: expected undefined to be 'candidate-over-budget'" | SR-A3, SR-C, SR-C2 |
| M7 | `pendingViewportChange,` → `pendingViewportChange: false,` | L6, "the move has not planned: nothing settles: expected [ { …(3) } ] to deeply equal []" | none |
| M8 | dropped `terminal.kind === "Completed" &&` from `lookDeliveredAll` | L7, "the larger map reads not loaded: expected 'Showing all features in view. 1 featu…' to be 'Filling has finished for this view — …'" | V16, same message |
| M9 | App: `projectOffer === admitted.dataset` → `false` | APP-FL1 | none |
| M10 | App: that expression → `heldProjectRef.current?.dataset === admitted.dataset` | APP-FL2 | none |
| M11 | App: that expression → `projectOffer !== null` | APP-FL3 | none |
| M12 | `shownResidencyStatus = residencyStatus;` (no test on `sessionEnded`) | APP-FL4, APP-FL5 | none |
| M13 | M12's line, plus `setResidencyStatus(null);` after `setSessionEnded(refusal)` | APP-FL5 | none |
| M14 | removed `self.release_ended();` from `open_project` (kernel/src/project/mod.rs) | W-9, `skp.project_open_elsewhere` | `a_saved_project_reopens_through_the_command_from_its_wire_request`, same code |
| S8 again | `if (outcome.overBudget && outcome.cutOnlyOutsideView !== true)` → `if (outcome.overBudget)` | S8 | S1, S2, S4, S7 |

Per-mutation logs: w-14-mutA.log with w-14-mutA.sum, and w-15-mutB.log. The old S8 OBSERVED line is renewed.

## 7. Runs
All holds were shared and ran inside one Bash call. Floor checks printed "/c above floor" and "/d above floor" at the start and end of each of the 24 holds, each released (MACHINE_RELEASED). No exit code 94 to 99 and no floor stop. Work-folder files are named in each row.

| What | Command | Result |
|---|---|---|
| vitest full | `npx vitest run` | exit 0; 152 files, 1895 tests passed |
| tsc | `npx tsc --noEmit` | exit 0 |
| verify | `npm run verify` | exit 0; vitest inside it 1895 passed |
| cargo | `cargo test --locked -p spatial-kernel --test project_reopen_skp --test manual_walkthrough_fixtures` | exit 0; 9 passed, 29 ignored |
| fmt | `cargo fmt --all --check` | exit 0 |

The five checks above are all in w-16-checks.log.
- **Rustfmt fault of mine:** my W-9 test needed formatting. I ran `cargo fmt --all` once (hold 13). It changed only my new lines, and file 80 lines against 55 before.
- **Run 2 at head (hold 17, three tries, log w-17-run2.log):** each 5/5 PASS, no warm-up.
  - E1 W1.
  - E2 the complete sentence with 4999 features.
  - E3 W2.
  - E4 PS after the first project open, after the second, and after Clear.
  - E5 `.canvas-session-ended` shown and the line null.
  - Fixture sha256 equal before and after.
- **Regression suites, each once:**

| Suite | Result | Log |
|---|---|---|
| broken-row | 5/5 PASS | w-19-brokenrow.log |
| reopen | R1 to R10, E-CHANGED, E-REFUSED all PASS | w-20-reopen.log |
| open-fills-fit-view | 4/4 PASS | w-21-openfills.log |
| source-changed | S1 to S5c and fixture-integrity PASS | w-23-sourcechangednode.log |
| regression | exit 0, 17 PASS lines, no FAIL | w-24-regression.log |

  - broken-row needed `broken-last-row.parquet`, which its header names a generator for. I made it by that generator (hold 18, 667,482 bytes).
  - open-fills-fit-view needed `npm run build:measure`, also in hold 18, which built D:/wt-targets/firstlook-a-1224/release/spatial-ide-shell.exe.
  - No suite named an input I lacked.
- **Gate scripts, from the worktree root:**

| Script | Result |
|---|---|
| verify-cites | exit 0, PASS over 6660 files (329 loose references advised) |
| verify-quotes | exit 0, "498 checked, 466 verified, 30 baselined" |
| verify-test-claims | exit 0, 1468 claimed tests |
| verify-mutation (`--base 2b025fd5… --head HEAD`) | exit 1, as above |

Logs are w-30-cites.log, w-31-quotes.log, w-32-testclaims.log and w-33-mutation.log. No new file was staged for verify-cites: the only new tracked files were in commit 1.

## 8. §8 block on sight (twelve sights; "no" = not sighted)
1. No. `className="residency-status" role="status"` is unchanged in the App diff.
2. No.
   - A script over the three product diffs (s-60-strings.mjs) found removed code literals only `"status.residency"` (re-added unchanged) and `"Completed"` (in the deleted block).
   - W1 and W2 are in both base and head.
   - PS is byte-equal to the form (118 bytes). It occurs once in the form, in the words table at the top, before §0.
3. No. APP-FL1, APP-FL2 and APP-FL3 are green, and so are E1, E4 and E5 at head.
4. No. L3, L4, L7 and the M-runs show it red when the code is broken, and green at head.
5. No. The kind of open is `projectOffer === admitted.dataset` at the render only. `heldProjectRef` appears only in a comment saying it is not used. The session and its events gained nothing; the candidateArmSession.ts code diff is just the three deleted lines.
6. No. The test sits at the render as `shownResidencyStatus = sessionEnded === null ? … : null`, and `endSession` clears nothing.
7. No. The kernel tests diff is additions only (0 removed). W-9 contains no `release_ended` call; I grepped its body.
8. No. None of T6 (c) or items 31, 56, 90, 107 and 110 were touched.
9. No.
   - PS is advice, not a promise. My PS comment says "It does not say that trying again will work", which is negated.
   - A grep of my added lines for that phrase found only that one.
10. No new command, field, permission or product file, and nothing for release/v0.2.
11. No row of §2.2 differs from its table. L1 to L7 and S8 encode them and are green.
12. Yes, on the branch. docs/adr is untouched, so ADR-028's note is not on it. The note is not mine. The clause table for it is in §9.

## 9. Words not mine
**(a) ADR-028's clause skeleton: what makes each clause true or untrue, from code at head**

| Clause | True while | Untrue if |
|---|---|---|
| Trigger | The look's `onTerminal` wrote `failedCoveringTerminals.set(INITIAL_TILE_KEY, …)`. That fed `currentSettledState().hasCoveringFailure` and `settledState`, which gave `SETTLED_PARTIAL_FAILURE_TEXT` over whole tiles. L1 and L2 were red on the base on this. | n/a: it describes the base |
| What changes (a plan has run) | The only writer of `failedCoveringTerminals` is the manager's `onTerminal` (by `tileKey`). `isFillComplete` and `isTileWhole`/`tilesEndedShort` decide. L1 to L4 and L7 are green. | The look writes it again (M3 reds L1, L2, L4) |
| What changes (before any plan) | The look's terminal branch in `onTerminal` still sends the failed-look event when `hasPlanned` is false (`hasPlanned \|\| terminal.kind !== "Completed"`). W1 and W2 still show (E1, E3). | That condition changes |
| What changes (after the open ended) | App's `shownResidencyStatus = sessionEnded === null ? residencyStatus : null` (APP-FL4, APP-FL5, E5). | The test at the render goes (M12) |
| What does not (latch, protection, order, accounting, log line) | `manager.overBudget` and `isFillComplete`'s early checks (L5 green); the protection sets, `settledState` and the switch order in `residencyStatusText` are untouched; `logSessionEvent("candidate-untiled-terminal", …)` is kept. | Any of those code lines changes. The candidateArmSession.ts code diff is only the three deleted lines. |
| What is left | A failed look with whole tiles leaves only that log line and no status (`emitResidencyStatus` reads complete). Rows no area request finds are items 31 and 90, which I did not touch. | A status for the look is added (repair B) |
| Consequences | No wire change: protocol/ and kernel/src have no diff. No speed claim in my diff. | n/a |
| Reopen if | Looks for `isFillComplete` returning true over a failed or not-whole tile (`failedCoveringTerminals.size`, `lastCoveringTruncated`, the `isTileWhole` loop, `shownViewIsPlanned`), or for the look alone giving P1 after a plan. L3, L4, L7 and L1, L2 guard these. | n/a |

**(b) Are changes not saved lost on the way round PS advises (open another file or project, then open this project again)?**

Yes, from the window. I read this from code; I did not run it in the app.
- Opening the other file or project goes through `handleAdmitted`, which dispatches `resource.admitted`. `workspaceState.ts`'s `admit` resets the view's `filter` and its clauses and ends Colour by (`fillMatch` null). It keeps the fill, opacity and outline.
- `confirmOpen` asks only about running exports (`exportRunsRef`), not about unsaved changes.
- The reopen then runs `handleReopened`. It applies the saved clauses, the saved filter and the saved style (`reopenApply`, then `styleTransitions` toward `applied.style`). That replaces the in-memory style too.
- `projectSaver.adopt` and `heldProjectRef` carry no unsaved edits.
- The earlier open is closed by the `selectClosable` effect through `closeDataset`. The kernel's `open_project` calls `release_ended` before `ProjectLock::try_lock`.
- Not read to the end: whether the kernel's step record (`recordStep`) holds those edits. `RecoveryOffer` lists "that project's record" after a reopen, and the kernel decides what is offered. The PS comment says changes not saved are lost on that way.

## 10. Departures and points readable another way
- **Audit log:** the suite sets `SPATIAL_IDE_AUDIT_LOG` only if unset, so PREFIX's `b/audit/publish.jsonl` was used. The form says "under the run's folder".
- **Run 1 at 88e0c97fa:** run 1's three tries ran at 88e0c97fa (the one-line suite fix), not at the first commit. The product files were identical to the base.
- **app.log copies:** the app.log copies are 0 bytes for run 1 and run 2.
- **Session logs:** the suites broken-row and regression read the app's own session log folder under the profile. I did not open anything there.
- **Suite launch:** source-changed has no npm script. My first launch (`npm run e2e:source-changed`) failed with "Missing script" before any app started: appfree had said free, the suite never began. I then ran `node e2e/source-changed.mjs` once (hold 23) and it passed. I count that as one real start, but it is a first command that failed.
- **Leftover processes:** after source-changed and after regression I found the suite's `tauri dev` tree still running; regression's output says it "stays RUNNING on CDP port 9223".
  - I killed the tree roots 41632 (after source-changed) and 56588 (after regression) with `taskkill //T //F //PID`, then each listed child by pid.
  - Source-changed tree, listed by command line: 41632, 30104, 33036, 81044, 72256, 65032, 52524.
  - Regression tree, listed by command line: 56588, 67996, 70276, 70264, 79028, 82852, 60864.
  - The tree kills also ended two children that were not in my printed lists: pid 72184 (child of 81828) and pid 55192 (child of 2308). Both were in the killed trees. Afterwards no process naming the worktree remained apart from my own bash and powershell.
- **Leftover comment:** a historical mention in `stop()` ("once Piece 2(iii) started logging/accounting for it") is left as is. It is not on the form's list.
- **W-9 loop:** W-9 loops over "a file" and "a project" with a second project saved into `project-two`. It never calls `release_ended` itself; only `rig.inside()` setup does.
- **verify-mutation:** its line cites are the tool's own.

## Pre-gate self-check (worker.md)
- **Cross-module interface real:** the `residencyStatusText` second parameter is passed by App. Kernel behaviour is shown by the real test W-9 and by M14 going red.
- **Completion claims have evidence:** every claim above has a log in D:/wt-data/firstlook-a-1224/b/w/. verify-mutation's FAIL is stated, not hidden.
- **User-facing messages describe behaviour at this commit:** PS says what the kernel admits, and the comments name what PS does not cover.
- **Tests reach the intended assertion:** the two own-test faults (APP-FL4's mock and L7's camera move) were found and fixed before the product change, and L7 is verified red on the base at its first sentence.
- **Model:** Sonnet 5.5; no override.
- **Context handoff:** one compaction in this run.

REPORT PATH: state/consults/gates/2026-12-24-a-failed-first-look-the-three-untrue-sentences-build-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed as it arrived, (19526 bytes, sha256 92f7e0f410db1362b491b8a3c726930d40f9b7d070462e4930b6606f321bdf50). The custodian recounted the range (787 lines added, 65 removed, 15 files, five commits) and read the branch's head at the remote. The script that looks for recorded mutations ends 1, as the report says; the reviewer's build gate says what stands behind each of its two misses.
