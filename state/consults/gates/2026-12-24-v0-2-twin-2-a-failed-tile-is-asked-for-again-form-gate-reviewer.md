VERDICT: PASS WITH NOTES — v0.2 twin 2, form gate, reviewer: blocking 2; corrections 8; rows of 2.2 right 11 of 11, a place missed 2; caps right 13 of 13; mutation sets right 14 of 14; probe cases right 9 of 9; clauses untrue 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: form-draft-1.md (sha256 d1bb1a3fce57e0dcae4cbef9e8e410bb0c8e1e4db4925476b38fc62164c695c6, recomputed, equal) against release/v0.2 at 514f9e11 with twin 1 at 3f61158ee

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-2-a-failed-tile-is-asked-for-again-form-gate-reviewer.md

**Every test, mutation, probe or suite outcome below is a PREDICTION.** Nothing was built, tested or launched. They come from reading and from a small model of my own.

## What blocks (both closed by a pair)

1. **Evidence. §5, "On the pull request" (pair R6).** The paragraph sends a macOS job without a run to the merge check under ADV-2026-12-24-21 item 3. The advisor has answered already: a twin that brings a Rust file waits for that job's result, and item 3 does not cover it.
2. **Evidence. §5, R6, the recipe "taken as they stand there" (pair R5).** ADV-2026-12-24-30 item 1 says twin 1's sentence on the second probe file is wrong. I made the files both ways from the two fences:
   - The copyright line put in as line 2, with the empty line kept below it, gives 98a3ba0b… at cap 15 and fdd78e34… at cap 19, the form's two hashes.
   - Replacing the empty line, as twin 1's form says, gives 4d4013bd… at cap 15. That ends in this form's own stop 4.
   - The first file, leadsAB, gives both of its hashes by the recipe as written.

No product line, test or cap needs another design. Commit with the pairs.

## 1. §0.2 and §0.3
- **§0.2 is right.** The first-parent range holds exactly the eight commits. All are placed, and main's merge 419a20f18 is left out.
- **No later commit repaired a line of the piece**, so no corrected line is carried uncorrected. I read the hunks of afd87d0ea, 6aa0b8edf, 19be24792, 710c099ec, fedc2b08c, 0583e0a42, 08baf03d0 and b0fc9cfe7. None touches `isTileWhole`, `tilesEndedShort` or the two flag lines. c545854d4 and 16237d748 are ADR notes.
- **One untrue count.** "Ten" is not counted at 8b6226adb: only four of the ten are ancestors of it. The other six came with pull request 479 and are in 03a8f45da. Pair R1.
- **Later commits in the piece's other files are not named** (`manual_walkthrough_fixtures.rs`, `KNOWN-LIMITATIONS.md`). The generator, the suite, the README entry and item 107 hash the same at d03e9ce51 and 03a8f45da. Same pair.
- **The product change is the piece's.** By script, the changed lines from the ground to blob 8ad7abdc2 equal those from the piece's base to d03e9ce51: 32 added, 15 removed.

## 2. §2.2

| Row | Verdict | By |
|---|---|---|
| D1 | right | `ingestTileBatch`: resident plus `batch.totalVertices` |
| D2 | right | `handleViewportChange`: one `onCameraChange` |
| D3 | right | no `untiledLookGeneration` in the branch's session |
| D4 | right | `issueEpoch` per tile |
| D5 | right | no `onTileRequestIssued` |
| D6 | right | `residencyStatus.ts`: strings equal, only comments differ |
| D7 | right | `renderTrace.ts`, `log.ts` and the stream client are the same |
| D8 | right | see topic 6 |
| D9 | right | see topic 7 |
| D10 | right | the file ends at 103; 104 and 105 are higher up; no 106 or 107 |
| D11 | right | no `shownViewIsPlanned` |

**Two places missed. Neither moves the repair (pairs R2, R3):**
- **`reissueUnrestricted`.** On main it takes options, hands them to `resetFitForNewGeneration`, and raises `untiledLookGeneration`. The branch does none of these. So "with the same lines around it" is not true of it. The set is cleared beside `failedCoveringTerminals.clear()` on both sides.
- **`engine/src/stream.rs`.** At the piece's base a request with an area runs with `statistics_propagation` off (`AREA_SETTING_SET`). The branch has no such setting. Main's own comment gives the reason: rows whose stored smallest x or y is NaN. The suite's file has none.

**"The same on both":** the other lines are true. `FIRST_TARGET_BATCH_BYTES` is 64 KiB and `UNTILED_FIRST_LOOK_ROW_LIMIT` is 10,000 on both sides. The first look therefore reads only the 10,000 spread points and never meets the cut row.

## 3. §4.2, by my model
The cap reaches the product through `limits.ts`, read at use in `WorkingCanvas.tsx` and `candidateArmSession.ts`, so the getter reaches it. "Fits" below means nothing is trimmed.

| Test | Highest count | At 19 | At 20 | At 24 |
|---|---|---|---|---|
| F1, F2, F3, F5, F6 | 20 | second [2, 3] cut to [2]: red | fits: green | green |
| F12 | 20 | the same: red | green | green |
| F4 | 24 | cut to [2]: red | A and the empty tiles let go, still cut to [2, 3]: red | 12+12=24, nothing let go, resident 1–4: green |
| F7 | 24 | T cut to [2], resident 1, 2, 5: red at set-up | see below: green | not cut, resident 1–5: red at set-up |
| F8 | 24 | V, A and the empty tiles let go, still cut to [2]: red | V, A and the empty tiles let go, then 20 fits, resident 1, 2, 3: green | 16+8=24, nothing let go, resident 1, 2, 3, 7: green |
| F9 | 12 | green | green | green |
| F10 | 20 | V's [7, 8] cut to [7]: red | fits, resident 1, 3, 7, 8: green | green |
| F11 | 16 | green | green | green |
| F13 | 16 | green | green | green |

- **F7 at 20, step by step.** A's [2, 5] counts 12. T's [2, 3, 4] counts 24 and is cut to [2, 3]. Resident are 1, 2, 3 and 5, 16 vertices, under nine tenths of 20, so the move asks for T again. The second [2, 3] counts 24. A is let go, T is not cut, T brings row 2 itself, and resident are 1, 2, 3. T fails and the over-budget words with the settled ending stand. The same holds at 21, 22 and 23.
- **All 13 caps are right, and every assertion can hold at its cap.** F4 needs exactly 24. F8 would hold at 20 too.
- **One wrong number in the F10 row.** V's first [7] counts 16, not 20, because T's row 2 is a duplicate and 12 are resident. The highest count, 20, stands, from [7, 8]. Pair R4.

## 4. §4.4
The model at the form's caps gives each of the 14 sets exactly as the form's table has it:
- **F7 stays green under M10.** T's rows go, but the flag stands and the sentence has its form with one feature too.
- **M8:** F7 only.
- **K0:** red F1 to F8, F10, F12; green F9, F11, F13. As the form has it.

## 5. §5
- **R1** is right: eleven red, F7 and F11 pass.
- **R6, case by case, from the probe files' steps.** `FAILED` is sent in one place, `failOneCoveringTile`, which only the A cases use. So nothing is ever put in the new set in B or C.

| Case | 7, 15 | 11, 19 | Why |
|---|---|---|---|
| A1 | right | right | no camera change |
| A2 | right | right | At 11, row 1 counts 4+4=8 and is not cut. The tile's key stands in the set, so it is asked for again (1 to 2). The flag set by the failure sentence sends `candidate-fill-progress`. The line shows nothing. |
| A3 | right | right | It was asked for again before. Only the event and the empty line are new. The empty clean end then reads complete. |
| B1, B1g | right | skipped | no failure |
| C1 to C4 | right | right | no failure; twin 1's lines stand |

- **C4 at 7, 15:** the over-budget event comes twice (ADV-2026-12-24-30 item 2). The form's meaning of "unchanged", twin 1's own printed lines, covers it. Pair R5 says so.
- **R7a:** (a), (b), (e) pass. (c) fails, since T is not asked for again. (d) fails, since the complete sentence shows. Exit 1. **R7b:** 5 of 5. By reading, both right.
- **Stops:** all reachable and decidable. A gap: a new test failing at the head, and §4.4's stop for a predicted red that stays green, are not in the list. Pair R7.
- **Can the suites run there?** Yes, by their own commands. `e2e:regression`, `e2e:selection`, `e2e:open-fills-fit-view` and `build:measure` are in the branch's `package.json`.
  - All three of R8's suites read fixtures from a fixed main-checkout path and not from the worktree. The form does not say it. Pair R8. The files I looked for are there now.
  - `broken-row.mjs` reads the worktree's own `target/fixtures/manual-walkthrough`, where the generator writes.

## 6. D8 and the suite
**It is true that no line differs.** Read against the branch's `lib.mjs` and `residencyTrace.mjs`:
- `attachOrLaunch` returns `browser`, `page`, `launched` and `stop`. It spawns with `env: process.env`, and the suite sets `LOCALAPPDATA` before it imports the module.
- `attachConsole` gives `renderTrace` and `dispose`. `waitForSettle` takes `quietMs` and `timeoutMs` and returns `settled`. `canvasRect` gives `left`, `top`, `width`, `height`. `CDP_PORT` is exported.
- `residencyTrace.mjs` is the same on both sides.
- Also there: the `openPath` hook, `.app-header`, `.residency-status`, `.working-canvas`, the identifier `dev.spatialide.shell`, `session-<stamp>.log` under `app_log_dir()`, and the `candidate-tile-terminal` text with its dash.
- The candidate arm is the default, and the render trace prints in every build.
- The engine's error is class `wkb`, so the detail begins `engine.wkb: `.

## 7. D9
**By reading, it compiles.** `write_geoparquet` and `FixtureSpec` are imported at the head of the branch's file, and `dir()` is there. The function's own `use` names five items, all public. `RowsWithBounds` takes `Vec<(Vec<u8>, [f64; 4])>`, `DeclaredTypes::Json` takes a `String`, `Default` exists, and the facts have `features` and `bytes`. The covering is allowed with `RowsWithBounds`. The kernel's test dependency turns the `fixture` feature on.

## 8. §2.3 and §2.4
- **ADR-028's note:** every clause true on the branch with this twin (`tilesEndedShort`, `isTileWhole`, `relinquishFill`, the two flag lines, `isTileCutShort`). The bytes are proved: blob 1604d8fa5 stands unchanged at the head of 945fcbb49, and the added note is 2305 bytes with sha256 6a98d591….
- **Item 107:** every clause true with this twin.
- **The added sentence:** true. `ingestTileBatch` counts the whole batch and trims it, the stream is stopped, and the over-budget words stand.
- **The README sentence:** true. `attachOrLaunch` returns `launched: false`, and `main()` ends with exit 2 before `run`.
- **Row L5:** true. Three branches of `emitResidencyStatus` set the flag. Beside it, not a fault: a first look's failure sentence is cleared by `handleViewportChange`, not by the function the row names.
- **Row L6:** true, and the words to be replaced stand in the branch's row exactly.
- None of these is the human's wording. Untrue: 0. Cannot say: 0.

## 9. §7
All sums are right: 51, 778, 35, 864; ceilings 53, 805, 48, 906; ten files. Measured from the piece: session 32+15, manager 2+2, test file 530, suite 188, generator 54, `package.json` 1, README entry 10, ADR 16. The git-made diff is larger in three files (README 145, `package.json` 7, the kernel test file 205), because git's merge brings main's other lines. §8 item 1 forbids taking them. That is the build gate's first check.

## 10. The eight questions
1. **Yes.** The sentence is needed, since near the budget the failure sentence does not come back; 107 below a line at column 0 renders as 107.
2. **Yes.** Every clause is true and the bytes are proved.
3. **Yes.** No single cap does it: F4 needs 24 and F7 needs 20 to 23.
4. **Yes.** Main's sentence is untrue on this branch.
5. **Yes to both.** Without them L5 names two states where the code has three, and L6 says a file is not enough.
6. **Yes.** The generator asserts nothing about the product, and a made-up mutation would be a false record.
7. **No.** Answered by the advisor: the merge waits for the macOS result. Pair R6.
8. **Yes.** The base does not exist yet, and the stop is decidable by the two blobs.

## 11. Posture
- (a) docs/09: changes nothing. No new input, file, port or right in the product.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. The same calls and tickets; a tile may be asked for again.
- (c) What the page may call, or `capabilities/`: changes nothing. No command and no capability file is touched.

## The pairs
Must be in before the commit: R5 and R6. The other six are documentation findings, to be fixed at the same time.

**R1** — section 0.3, the sentence under the table. NOT BLOCKING

OLD
```
So the twin carries no state that main has since corrected. "Ten" is counted at main 8b6226adb3cc338e4f024a8057f2e84ea21baf89.
```
NEW
```
So the twin carries no state that main has since corrected. "Ten" is counted at main 03a8f45da: the last six, from 710c099ec on, came with pull request 479 and are not in 8b6226adb. Later commits also touch `kernel/tests/manual_walkthrough_fixtures.rs` and `KNOWN-LIMITATIONS.md`; the generator, the suite, the README entry and item 107 read the same at d03e9ce51 and at 03a8f45da.
```

**R2** — section 2.2, the last row of the table: two rows more. NOT BLOCKING

OLD
```
| D11 | `isFillComplete` | No `shownViewIsPlanned`. | Absent at the piece's base; added later. | **Holds.** It is twin 5's. |
```
NEW
```
| D11 | `isFillComplete` | No `shownViewIsPlanned`. | Absent at the piece's base; added later. | **Holds.** It is twin 5's. |
| D12 | `candidateArmSession.ts`, `reissueUnrestricted`, where the piece clears `tilesEndedShort` | It takes no options and raises no `untiledLookGeneration`. | It takes options, hands them to `resetFitForNewGeneration`, and raises `untiledLookGeneration`. | **Holds.** On both sides every tile is let go there, and the one added line stands beside `failedCoveringTerminals.clear()`. |
| D13 | `engine/src/stream.rs`, a request with an area | No setting of its own. | It runs with the optimiser `statistics_propagation` off, for rows whose stored bounds are NaN. | **Holds.** The suite's file has no NaN bound. That its tile query sends rows before it fails is read here and shown by R7a. |
```

**R3** — section 2.2, "The same on both", first line. NOT BLOCKING

OLD
```
- `onTerminal` of the session's manager, `relinquishFill`, `reissueUnrestricted`, `emitResidencyStatus`, the first look's `onTerminal`: every place the piece edits is there with the same lines around it;
```
NEW
```
- `onTerminal` of the session's manager, `relinquishFill`, `emitResidencyStatus`, the first look's `onTerminal`: every place the piece edits is there with the same lines around it (`reissueUnrestricted` is D12);
```

**R4** — section 4.2, the row F10. NOT BLOCKING

OLD
```
| F10 | A's [2] 8; T's [2, 3] 16; V's [7] 20; after the move 12 resident; V's [7, 8]: 20 | 24 | yes |
```
NEW
```
| F10 | A's [2] 8; T's [2, 3] 16, of which 12 stay, since row 2 is A's; V's [7] 16; after the move 12 resident; V's [7, 8]: 20 | 24 | yes |
```

**R5** — section 5, R6, its first paragraph. BLOCKING

OLD
```
**R6, the probe that showed the fault, made again (ADV-2026-12-24-21 item 7).** The commands, the recipe for the two probe files, the caps and the four hashes are those of twin 1's form, §5, R6. They are taken as they stand there. Both pairs are run on this twin's code commit. The files stay untracked and are removed after.
```
NEW
```
**R6, the probe that showed the fault, made again (ADV-2026-12-24-21 item 7).** The commands, the recipe for the two probe files, the caps and the four hashes are those of twin 1's form, §5, R6, with one correction of the recipe (ADV-2026-12-24-30 item 1): in the second file, leadC, the copyright line goes in as line 2 and the empty line stays below it. The hashes decide. Both pairs are run on this twin's code commit. The files stay untracked and are removed after. In C4 at caps 7 and 15 the over-budget event comes after each of the two camera changes (the same ruling, item 2); twin 1's own lines hold both.
```

**R6** — section 5, "On the pull request". BLOCKING

OLD
```
**On the pull request.** The Rust test file brings three jobs that twin 1 did not bring: `cargo test --workspace` on Windows, on Ubuntu and on macOS, beside the format check, and the governance checks the ADR brings too. The generator must compile on all three. They list it as ignored and do not run it. A result of the macOS job counts like any other. A macOS job that ends twice with no machine and no step run is the advisor's to judge at the merge check, as ADV-2026-12-24-21 item 3 has it for another pull request; nothing calls such a job green.
```
NEW
```
**On the pull request.** The Rust test file brings three jobs that twin 1 did not bring: `cargo test --workspace` on Windows, on Ubuntu and on macOS, beside the format check, and the governance checks the ADR brings too. The generator must compile on all three. They list it as ignored and do not run it. **The merge waits for the result of the macOS job,** because this twin brings a Rust file (the advisor's answer to question 7 of this form's draft). ADV-2026-12-24-21 item 3 is about another pull request and does not cover this one. A macOS job that ends with no machine and no step run is not a result: the merge goes on waiting, the advisor is told, and nothing calls such a job green.
```

**R7** — section 5, the stops 7 and 8. NOT BLOCKING

OLD
```
7. An existing test, or one of R8's suites, fails at the head. No bound is raised.
8. One of the stops of §4.2.
```
NEW
```
7. A test of the new file, an existing test, or one of R8's suites fails at the head. No bound is raised.
8. One of the stops of §4.2 or §4.4.
```

**R8** — section 5, the last line of R8. NOT BLOCKING

OLD
```
They show nothing broken. None is claimed to reach a failed tile.
```
NEW
```
The three read their fixtures from the fixed folder their files name, which is the main checkout's and not the worktree's; the files are checked to be there before the first launch. They show nothing broken. None is claimed to reach a failed tile.
```

**The script's output** (D:/wt-data/twin2-1224/r/w/pairs.mjs, over pairs.md in the same folder):
```
form sha256 d1bb1a3fce57e0dcae4cbef9e8e410bb0c8e1e4db4925476b38fc62164c695c6
R1 lines 51 once true together true in no other pair true OK
R2 lines 94 once true together true in no other pair true OK
R3 lines 97 once true together true in no other pair true OK
R4 lines 198 once true together true in no other pair true OK
R5 lines 272 once true together true in no other pair true OK
R6 lines 297 once true together true in no other pair true OK
R7 lines 308,309 once true together true in no other pair true OK
R8 lines 295 once true together true in no other pair true OK
pairs 8 bad 0 bytes after 35857
```

## For the advisor
- **Pair R6's last sentence.** What happens when the macOS job never gets a machine is my wording of the consequence: the merge goes on waiting and the advisor is told. The answer I was given says only that the merge waits for the result.
- **D13.** The engine's NaN setting for area requests is on main and not on the branch. It does not touch this twin. I did not check whether a limitation item of the branch names it.
- Questions 1 to 6 and 8: my answer is yes to each.

## Read
- The form, the eight questions, rulings 21, 27 and 30, approved-37 and twin 1's form.
- The piece's form with both amendments, the piece's test file, suite, generator and README entry.
- On the branch with twin 1: `candidateArmSession.ts`, `tileViewportStreamManager.ts`, `tileIngest.ts`, `tileResidentSet.ts`, `residencyStatus.ts`, the tile grid, the canvas functions concerned, `lib.mjs` (not its pixel helpers), the triggers of six workflows, rows L5 and L6, `fixture.rs` (the items called), `stream.rs` (constants and non-test differences).
- The two probe files' A and C cases with B1g, and both reports' printed lines.

## Not read
- B1's own steps in the first probe file. I rely on the fact that it sends no failure.
- The bodies of the three R8 suites, beyond their inputs and exits. Whether they pass on this branch is not said here.
- Twin 1's own R6 output and its amendment, neither of which I had. The first half of the existing tests that §4.3 names.
- `site/`, `docs/09` and `capabilities/` as files. The posture lines rest on the diff.

## Departures
- **The first model file was wrong in three places and stays as it ran:** `model.mjs` in D:/wt-data/twin2-1224/r/w showed F13 red at all three caps, and wrong sets for several mutations. The faults were the model's, against the session's own order: it cleared the per-plan record before asking, it read the latch when the fill came to rest, and it planned after a failed first look. `mk2.mjs` makes `model2.mjs` with those three put right. The caps' numbers did not change between the two. The tables above are the second model's.
- Several prints ran past about 200 lines. Two passed what the tool shows; each was cut and rerun, and no saved copy was opened.
- One command ended with exit 1, because `cmp` found the two ADR blobs of different length, which was expected.
- Small files of mine are in D:/wt-data/twin2-1224/r/w only. No repository or checkout was changed.

No call was refused.

---

*Filed by the custodian as it arrived, (20923 bytes, sha256 9b87dc3f95591a7adae1b8a84b56011f584ececcc5d6dbfad87cf472d68edc5c). The custodian's script finds each of the eight pairs once in the draft.*
