V0.2 TWIN 1 BUILD: STOPPED at step 7 (R6): two points of §5's stops 3 and 4 need a ruling before step 8; nothing is published. Local head 3ff6f1cca712c5a98266fdf2b7106508ed5987ea; base 514f9e11; commits 2; files 5 at the local head; lines added plus removed 739 (the ADR-028 note, 18 more, is not yet in); product lines the piece's yes; R1 red as named yes; R2 exit 0; mutations run 8 of 8, red as named 8 of 8; K0 as predicted, K1 as predicted; R4 not run, R5 not run; R6 cases as predicted 15 of 16 (P1 C4 prints two extra lines where the form says one); steps 8 to 12 not done.

**Why I stopped (two points; both are yours to rule on)**
1. **Stop 4 of §5, the probe file leadC.** I first built it as the form's words say, replacing the empty line 2 of the second `tsx` fence by the copyright line. Its sha256 was 4d4013bd…, and the form's table says 98a3ba0b…. That is stop 4. I then ran a no-write diagnosis (w-13-leadc-variants.mjs, in D:/wt-data/twin1-build-1224/w). Only one reading gives the form's hash: the copyright line is inserted as line 2, and the fence's empty line stays as line 3. leadsAB matched the first time. With the inserted reading, leadC matched the table for both pairs. Both hashes were checked by script before each run, and the on-disk sha256sum of the P1 pair matched too. I used that reading for the runs. Departure: the form's words and its hash disagree, and the hash won. If you read stop 4 as binding anyway, the R6 runs are void and must be redone after a ruling.
2. **Stop 3 of §5, "any other line that differs from the table is reported before the next step".** At caps 7 and 15 the form says C1, C3 and C4 each print one line more than P1 (the over-budget event of the camera change, count 1). C1 and C3 print one more. C4 prints two more: the camera-change event, and `LEADS|C4|event after the small change: {"kind":"candidate-over-budget","residentFeatureCount":1,...}`, which P1 does not have. It is the same kind of line, from the second camera change of C4. It is still not "one line more". No case shows the complete sentence with a delivered row missing, so the first sentence of stop 3 is not met.

I did not choose between these readings for you. Steps 8 to 12 (the ADR note commit, R4, R5, §7 and §8 at the head, the publish) are not done. The branch is not pushed. ls-remote for it returns nothing. The worktree D:/wt/twin1-1224 holds commits 1 and 2 with status empty, so a worker can resume at step 8.

**Other departures and points that could be read another way**
- **OBSERVED lines in tileResidentSet.test.ts.** §4.1 says that file "ends as main's blob, eca3a8224". §0.2 and §8 item 9 say the OBSERVED lines are made new on the branch and none is copied from main. The brief says main's OBSERVED lines are not kept. I took the brief, §0.2 and §8.9, and removed main's three OBSERVED lines from that file as well as the ten in the new file. Commit 2 writes new ones at bbb3f4d6. So that file differs from blob eca3a8224 by exactly its three OBSERVED lines. This is a conflict inside the form.
- **The cap getter** is on one line, as the form's line 2 reads: `return { ...actual, get MAX_RESIDENT_VERTICES() { return cap.value; } };`.
- **The header** (§4.2 item 5) now names the twin's form beside the piece's. It drops the name `candidateArmSession.realIngest.test.tsx`, which is absent on the branch. It gives both caps and the reason. The new file is 621 lines. The form expects 622 and allows 660.
- **The revert after each mutation** was `git checkout -- frontends/shell/src`, not file by file. The status was empty after each, and it was empty before each (the script stops otherwise).
- **M6's text** is mine. The form gives it only in words, "returns before clearing the partial mark while a loss stands".
- **verify-cites and the header.** I have not run R5. The header names two form files that are on main and not on the branch, so verify-cites may fail on them. I did not check.

**Commits** (both `-s`, with the trailer)
- bbb3f4d62958b0fbfb288c3cc284b9ba98052c1c: `fix: shell: a tile that loses rows reads incomplete, on release/v0.2 (twin-v0-2-a-tile-that-loses-rows-reads-incomplete)`. It holds the 3 product files and the 2 test files.
- 3ff6f1cca712c5a98266fdf2b7106508ed5987ea: `docs: shell: the recorded mutations of the tests on a tile that loses rows, on release/v0.2`. It holds 13 OBSERVED lines made from my runs, naming bbb3f4d6.

**Numstat, 514f9e11...HEAD, added plus removed, against §7**

| File | Count | §7 expected / at most |
|---|---|---|
| tileResidentSet.ts | 34 | 34 / 36 |
| WorkingCanvas.tsx | 18 | 18 / 20 |
| candidateArmSession.ts | 15 | 15 / 17 |
| tileResidentSet.test.ts | 51 | 51 / 53 |
| candidateArmSession.lostRows.test.tsx | 621 | 622 / 660 |
| Total | 739 | 768 / 820, with the ADR's 18 still to come |

**R0.** `npm ci` in renderer/bundle-viewer, then in frontends/shell, then `npm run build`: all exit 0, in one hold (w-01-r0.log). The status after was empty, so no lockfile changed.

**Steps 2 to 4**
- `git apply --check` passed for all six parts. The base blobs match the patch's index lines (ADR eb6d02a93, tileResidentSet.test.ts 84137028d).
- After applying part 3 the test file's blob was eca3a8224, before I removed the OBSERVED lines.
- The comparison script (w-05-compare.sh) printed `OVERALL: SAME`. The per-file counts are 15, 18 and 34 changed lines, each equal line for line to the piece's.
- The changed code lines of candidateArmSession.ts are added=1, removed=1: `standingWithinBudgetComplete = false;` became `= true;`.

**R1** (w-03-r1.log, exit 1; both test files on the base product code). 12 failed and 49 passed. Red: U1, U2, U3, B1 (S1), B2 (S2), C1 (S3), C3 (S5), C4 (S6), the finished tile (S7), the pan back (S9), the refused tile (S10) and the walk (S8). S4 (C2) passed. This is the form's set. The messages (w-04-r1-red.txt):
- U1: `AssertionError: T lost row 2 with A, and the clean end of its stream does not make it complete: expected true to be false`
- U2: `TypeError: set.isTileCutShort is not a function`
- U3: `AssertionError: T lost row 2 and nothing has brought it back: expected true to be false`
- S1 and S2: `AssertionError: the status line says some areas were not loaded: expected 'Showing all features in view. 3 featu…' to be 'Filling has finished for this view — …'`
- S3: the same words, `expected 'Showing all features in view. 2 featu…'`
- S5: `AssertionError: row 3 is resident at once, after the camera change: expected [ 1 ] to include 3`
- S6: `AssertionError: the status line says some areas were not loaded: expected 'Showing all features in view. 2 featu…' to be 'Filling has finished for this view — …'`
- S7: `AssertionError: row 3 is resident: expected [ 1 ] to include 3`
- S9: `AssertionError: the status line says the view is complete: expected 'Filling has finished for this view — …' to match /^Showing all features in view\. \d+ f…/`
- S10: `AssertionError: the status line shows nothing while T is fetched: expected 'Filling has finished for this view — …' to be '(the status line shows nothing)'`
- S8: `AssertionError: order [a1 a2 t1 M t2 t3] after t3: the complete sentence shows with rows missing: expected [ 2 ] to deeply equal []`

**R2** (w-06-r2.log). Exit 0. Test Files 2 passed, Tests 61 passed (61).

**R3, mutations.** Each ran on head bbb3f4d62958b0fbfb288c3cc284b9ba98052c1c and was reverted, with the status empty after each. Logs are w-09-<id>.log, the changed lines are w/mut-<id>.diff, and the applier is w-07-mutate.mjs. Test names are the new file's `it` titles, with the form's S numbers beside them.

| # | Changed line (replaced by) | Red, by name | Message of the first assertion | As predicted |
|---|---|---|---|---|
| M1 | `evictTile`: `this.tiles.get(t)?.lostIds.add(id);` becomes `this.markTilePartial(t);` | U1 U2 U3 S1 S2 S3 S5 S6 S7 S9 S8 (11) | U1 as in R1; U2 `row 2 is still lost: expected false to be true`; U3 as in R1; S1 and S2 `…expected 'Showing all features in view. 3 featu…'…`; S3, S5 and S6 `…expected 'Showing 3 features — parts of this vi…'…` (S5 reads `Showing 2 features…`); S7 `no over-budget status: expected [ { …(5) } ] to deeply equal []`; S9 `…expected 'Showing 4 features — parts of this vi…' to match /^Showing all features…/`; S8 `order [a1 a2 t1 M t2 t3] after t3: …expected [ 2 ] to deeply equal []` | yes |
| M2 | `clearTile`: `evictTile(tileKey, {has…})` becomes `evictTile(tileKey)` | S3 S5 S6 S7 S9 S8 | S3 `…expected 'Showing all features in view. 2 featu…'…`; S5 `row 3 is resident at once, after the camera change: expected [ 1 ] to include 3`; S7 `row 3 is resident: expected [ 1 ] to include 3`; S8 `order [a1 t1 M t2 t3] after t3: the complete sentence shows with rows missing: expected [ 2 ] to deeply equal []` | yes |
| M3 | latch: `(k) => tileSet.isTileCutShort(k),` becomes `isTilePartial` | S3 S5 S6 S7 S9 (S8 green) | S3, S5 and S6 `…expected 'Showing N features — parts of this vi…'…`; S7 `no over-budget status: expected [ { …(5) } ] to deeply equal []`; S9 `…expected 'Showing 4 features — parts of this vi…' to match…` | yes |
| M4 | `isTilePartial`: the loop over `lostIds` becomes `if (entry.lostIds.size > 0) return true;` | U3 S9 | U3 `B delivered row 2: it is on the map, so T is complete: expected false to be true`; S9 `the status line says the view is complete: expected 'Filling has finished for this view — …' to match…` | yes |
| M5 | `clearTile`: `k !== tileKey && inView.has(k)` becomes `inView.has(k)` | S3 S4 S5 S6 S7 S9 | S4 `A is not resident: expected true to be false`; S3, S5 and S6 `…expected 'Showing all features in view. N featu…'…`; S7 `T is asked for in the same plan: two queries: expected 1 to be 2`; S9 `A is asked for again: two queries: expected 1 to be 2` | yes |
| M6 | `markTileComplete`: a guard line added, `if (entry && [...entry.lostIds].some((id) => !this.knownIds.has(id))) return;` | U2 | `the clean end cleared the trim: expected true to be false` | yes |
| M7 | `addBatch`: the delete runs over every tile (`for (const other of this.tiles.values())…`) | U3 | `B was let go with T protected: row 2 is missing again: expected true to be false` | yes |
| M8 | `settled-partial` branch: `standingWithinBudgetComplete = true;` becomes `= false;` | S6 S10 | S6 `the status line shows nothing while T is fetched again: expected 'Filling has finished for this view — …' to be '(the status line shows nothing)'`; S10 the same without "again" | yes |
| K0 | the four `cap.value = 24;` become `= 19;` | S3 S5 S6 S7 S9 S8 | S3 `…expected 'Showing 1 features — parts of this vi…'…`; S5 `row 3 is resident at once, after the camera change: expected [ 1 ] to include 3`; S9 `T is still in flight: one query: expected 2 to be 1`; S8 `order [a1 a2 t1 t2 t3 M]: complete after 2 small camera changes: expected 'Showing 3 features — parts of this vi…' to match…` | as predicted |
| K1 | runC1's `cap.value = 24;` becomes `= 20;` | S6 only; S3, S5, S7, S8 and S9 green | `Error: no stream started for undefined`, from `rig.end(...)` in S6 after T's second fetch | as predicted |

Test counts failed: M1 11, M2 6, M3 5, M4 2, M5 6, M6 1, M7 1, M8 2, K0 6, K1 1. No red outside the predicted sets. The 13 OBSERVED lines in commit 2 are written by script (w-11-observed.mjs) from these logs.

**R6** (w-15-r6.log; the probe runs are w-16-r6-p1.log and w-17-r6-p2.log, both exit 0; per-case compare in w/cmp6, script w-18-compare-r6.sh)
- The head was 3ff6f1cc, commit 2. TMP and TEMP were the empty folders D:/wt-data/twin1-build-1224/tmp/p1 and /p2.
- Hashes matched the form's table before each run: P1 3cb6669b… and 98a3ba0b…; P2 de580e5d… and fdd78e34…. The probe files were never staged, were removed by literal path after each pair, and the status is empty.
- P1 (caps 7 and 15, 9 passed):
  - A1, A2, A3, B1: lines equal P1's, as predicted.
  - B1g: T partial, not complete, ids 1, 3, 4, row 2 missing. The "not loaded" sentence with 3 features. `isFillComplete=false`. As predicted.
  - C1 and C3: T kept (resident=true), not complete, ids [1]. The over-budget words show count 1 in place of 2. One extra line, the camera-change event with count 1. As predicted.
  - C2: equal.
  - C4: as C1, and the queries for T stay at 2 (`T is asked for again: no (queries for it 2 -> 2)`). But it prints 2 extra lines against the form's one: the camera-change event, and `event after the small change` with count 1. This is the differing point.
- P2 (caps 11 and 19, 7 passed, 2 skipped):
  - A1, A3: equal.
  - A2: equal, and it still shows the complete sentence with row 2 missing, as the form says.
  - C1: ids [1,3] after the move, [1,3,4] at the end, the "not loaded" sentence with 3 features, row 2 alone missing.
  - C2: equal.
  - C3: ids [1,3] throughout, the "not loaded" sentence with 2 features, row 2 alone missing.
  - C4: as C1, then `T is asked for again: yes (queries for it 1 -> 2); streams started by the plan: 1`, one `candidate-fill-progress` event, and `status line shows nothing` after it.
  - All as predicted.

**The two clause tables, from the code at my head, by symbol**

Item 98's proposal:

| Clause | What makes it true or untrue |
|---|---|
| Sentence 1: when a feature goes from the view and no tile in the view brings it back, the line does not say that all features are shown | **True.** `TileResidentSet.evictTile` adds the id to the protected suppressor's `lostIds`. `isTilePartial` is then true while that id is not in `knownIds`. `isTileComplete` reads it. `WorkingCanvas.isTileCompleteInCandidateSet` feeds the loop over `lastCoveringTileKeys` in `candidateArmSession.isFillComplete`, which returns false, so the `settled-complete` path of `emitResidencyStatus` is not reached. S1, S3 and P1 B1g show this. Limits: only tiles in `lastCoveringTileKeys` count. A failed stream (P2 A2) still ends complete, which is twin 2's. |
| Sentence 2, first half: a later pan or zoom that still shows the tile's area asks for it again | **Not true as written in two cases.** (a) A tile still loading: in `TileViewportStreamManager.onCameraChange`, the loop over the covering tiles does `if (this.tileState.has(tileKey)) continue;`. A tracked tile is never a new candidate, so it is not asked again until its stream has ended. After the end it is asked, because `isTileResident` is wired to `isTileCompleteInCandidateSet` (S6, S7, P2 C4). (b) A view that needs more tiles than the map can ask for at once: `capacity = freeSlots + availableQueueRoom`. If `newCandidates.length > capacity`, the candidates are sorted by distance and the farthest are cut (`coveringTruncated`). A lost-row tile can be among the cut, and then it is not asked at that change. `isFillComplete` returns false meanwhile, because of `lastCoveringTruncated`, so the false sentence does not show, but the tile is not asked again. |
| Sentence 2, second half: not while the map has stopped asking (item 97) | **True.** In `onCameraChange`, `if (this.overBudgetFlag && !headroomDespiteOverBudget) continue;`. The session's `handleViewportChange` runs the one plan before it sets `manager.setOverBudget(!fits, …)`. |
| Sentence 3: near the budget the tile can again be taken only in part, and the line says parts of the view are not drawn | **True only when eviction cannot make room.** `ingestTileBatch` counts `tileSet.totalResidentVertices + batch.totalVertices`, rows already held included. Only if `planTileEviction` returns `overBudget` does it trim with `trimBatchToVertexBudget`. `addBatch(..., trimmed)` then sets the partial mark. `overBudget` sets the session's flag. The latch (`isTileCutShort` in `applyTileViewportContext`) keeps it. Otherwise it evicts other tiles and the batch fits. K1 shows the trimmed case. |

Row L5's clause, "while the complete status or the partial one (string 6) it sent last is still standing":
- **True.** `emitResidencyStatus` sets `standingWithinBudgetComplete = true` in the `settled-partial` branch (the one changed code line) and in the `settled-complete` path.
- The silent branch (`settled !== "settled-complete"`) sends `candidate-fill-progress` when the flag is true, and `nextResidencyStatus` reduces it to no status. S6 and S10 observe it.
- "String 6" is `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`, which the walkthrough already calls string 6.
- The rest of the L5 sentence about truncation was not checked.

**Holds.** There were five: m-01 to m-05-hold.txt, in D:/wt-data/twin1-build-1224/w. Each shows `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF …`, the floor script's `/c above floor` and `/d above floor`, then `MACHINE_RELEASED project=SpatialIDE …`. No exit code 95 to 99 occurred.

**Floor checks, all passed:** before step 1; inside m-01 before and after the build; after R1, the mutations and R6 (the scripts' own floor lines, `rc_floor_end=0`, `floor_rc=0`); after step 6; and at the end of this work. The final one is not the post-publish check, since I did not publish.

**Not done:** §8's thirteen sights, the no-lockfile/workflow/Cargo/Rust/capabilities check, `git diff --check`, R4, R5, the note of ADR-028 (commit 3), the push and the second floor check after it. No KNOWN-LIMITATIONS or MANUAL-WALKTHROUGH file was touched.

**Refusals:** none.

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-build-worker-report.md

---

The custodian's note, not the worker's words: filed whole as it arrived, (17467 bytes, sha256 a6903755891355b2eaa7e6c95888bb155c501423d8af46ad3cfba4faa69c0f0b). The custodian counted the size with git, ran the worker's comparison of the probe file's hash again, and read the second event of case C4 in the run's own output; all three are as the worker says. The stop went to the advisor, who ruled it in `state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-30-the-first-v0-2-twin-the-stop-at-the-probe-runs.md`.
