VIEW SHOWN BUILD: PUBLISHED 16237d748113a09d46638430b85f4e6b774b0293; base ec2a4f0; commits 5; product 53 of 72, in all 1044 of 1076; facts of 0 holding 12 of 12; set-ups all; R1 as predicted yes; new tests green yes; whole shell exit 0; typecheck exit 0; mutations red as named 19 of 19 (two only after one correction each, see M12 and M18 below); strings changed none; note and item byte for byte yes; cites exit 0; quotes exit 0; test-claims exit 0; verify-mutation exit 0

Branch cut/the-line-reads-the-view-shown in D:/wt/lwin-build-1224. `git ls-remote` shows 16237d748113a09d46638430b85f4e6b774b0293 on refs/heads/cut/the-line-reads-the-view-shown, and `git status` is empty and in step with origin. I ran no app and opened no pull request. Model: Sonnet 5.5 (claude-sonnet-5-5), no override. One context handoff (an automatic summary) happened mid-task, after R1's run and before commit 1. Logs and scripts are in D:/wt-data/lwin-build-1224/w. "Summary file" below means w-22-r3-summary-all.txt, unless I name the rerun file w-22-r3-summary-head-m1-m9-m12-m18b.txt.

**Pre-gate self-check (the four classes)**
- Cross-module interface actually exposed: yes. `viewShown` is on the CandidateArmSession interface and in the returned object. Its product caller is `App.tsx`, in the `onViewShown` and `onViewportWithinLastQuery` handlers. A1 to A4 go through the real App, the real canvas and the real session.
- Completion claims point to existing evidence: yes, the logs named below.
- User-facing messages describe implemented behaviour: no string changed. The only text change is a doc comment in `residencyStatus.ts`.
- Required tests reach their intended assertion, not only setup: yes for 24 of 25. V18 is the exception (see the M19 observation).

**Step 1: the 12 facts of section 0 hold at the base, 12 of 12, each by symbol.**
1. `lastQueriedRef` is written only by `reportViewport`.
2. `viewportAfterResize` returns `query`, `within` or `none`.
3. `onResize` takes no arguments and a size of zero tells nothing.
4. `showBox` in App writes `viewBox` and the session was told nothing.
5. `isFillComplete` loops over `lastCoveringTileKeys` only.
6. `emitResidencyStatus` runs in the order over budget, failed, not loaded, not at rest, complete. `settledState` takes `hasPlanned`, no pending change, no tracked tile and no running look.
7. The look's terminal marks `INITIAL_TILE_KEY` partial at the row limit.
8. A reissue passes the last box. I confirmed the `reissueUnrestricted(bbox, ...)` signature and its use in App. I did not trace the `applyFilter` path further.
9. `relinquishFill` sets `hasPlanned = false`.
10. `coveringIndexRanges` uses half-open cells.
11. A sink throw in `adapterWs` ends the stream with a non-Completed terminal.
12. `candidateSessionRef.current = session` is set before the first look, and is null on the baseline arm.

The floor check before step 1 passed. I built the shell in a hold (w-01-build.log, rc 0).

**R0 and R1 beside section 4.4**
- R0 took three correction rounds, of four allowed. Two of my own faults, both in my tests:
  - V17 held a head-only setup assertion and then moved to a view already inside the open's cover. It now moves to `FAR`.
  - V18's cut batch fell inside the wait of the fitted view's plan, which cleared the over-budget flag. It now waits for that plan first.
- R1 was re-run on the committed files (w-10-r1.log, exit 1 as expected, 16 failed and 46 passed). `node w-09-r1check.mjs` printed "ids seen 25 of 25; mismatches 0".
- Red as predicted: A1 to A4, V1, V3, V4, V6, V7, V8, V13, V15, V16, V19, U1, U2. Each A and V test fails at its last-sentence assertion: the complete sentence where the not-loaded one is expected, or the event list for V15. U1 and U2 fail with `TypeError: coverContains is not a function`.
- Green as predicted: V2, V5, V9, V10, V11, V12, V14, V17, V18.

**Commits** (numstat; ceilings from section 7)
1. 2bc90465b569d1a52504b98dd130827c8f73b3b5 `test: shell: the status line and the view shown, red on the base (...)`. App.viewShown.test.tsx 321/0, candidateArmSession.viewShown.test.tsx 594/0, tileGrid.test.ts 15/0. This commit alone fails `tsc`, because `coverContains` does not exist yet. The other tests use casts and typecheck on the base.
2. 710c099ec2d8a473f06464c8c0c5fb47d8b52091 `fix: shell: the status line is judged by the view shown (...)`. App.tsx 7/2 (ceiling 12), tileGrid.ts 10/0 (14), candidateArmSession.ts 29/1 (42), residencyStatus.ts 3/1 (4). Product total 53 of 72.
3. de8db9d060717795b9b69c99938ee579d807336d `test: shell: V6 judges the plan the wait ended with, not a second resize (...)`. Session test file 2/1. This is the one strengthening, see M12.
4. 422b01060596d776ac93715da0f3e27e703e614a `docs: shell: the recorded mutations of the view-shown tests`. App test file 8/0, session test file 38/0, tileGrid.test.ts 4/0.
5. 16237d748113a09d46638430b85f4e6b774b0293 `docs: ADR-028, a dated note, and a known limitation on a larger map`. KNOWN-LIMITATIONS.md 5/0 (ceiling 6), ADR-028 5/0 (ceiling 8).

Numstat at the head against the base (`ec2a4f0...HEAD`), against the section 7 ceilings:

| File | Insertions/deletions | Ceiling |
|---|---|---|
| App.viewShown.test.tsx | 329 | 340 |
| tileGrid.test.ts | 19 | 30 |
| candidateArmSession.viewShown.test.tsx | 633 | 620 |
| Tests total | 981 | 990 |
| In all (9 files) | 1044 | 1076 |

- **The one overrun is the session test file, 633 against 620, by 13 (class 8).** It comes from the 38 comment lines of commit 4. Past 85 product lines or 1150 in all is not reached. No file outside the table is in the diff.
- Commit 1's message says "the predicted tests are red and the others green, as section 4.4 says". Commit 3's message ends with a sentence that is inexact ("The first observation of M12 is in the form's section 4.5"). I cannot amend it.

**The change, by symbol**
- `canvas/tileGrid.ts`: new exported `coverContains(frame, level, planned, shown)` beside `coveringIndexRanges`. It is four "is inside" comparisons on the two cell ranges, with no loop. NaN fails every comparison, so a non-finite shown box answers false.
- `residency/candidateArmSession.ts`:
  - New state `plannedBox`, `shownBox`, `lookDeliveredAll`.
  - New reader `shownViewIsPlanned()`, as the form gives it: cover containment, then the exemption `lookDeliveredAll && (isTileCompleteInCandidateSet(INITIAL_TILE_KEY) || (untiledRowsSeen === 0 && !isTileResidentInCandidateSet(INITIAL_TILE_KEY)))`.
  - `isFillComplete` returns false on `!shownViewIsPlanned()`, before its loop over tiles.
  - `viewShown(bbox)` is on the interface and the returned object. It returns at once when stopped or `sessionEnded`, stores `shownBox`, and calls `emitResidencyStatus()` only when `hasPlanned` and the answer changed.
  - `handleViewportChange` stores `plannedBox = bbox` after a planned outcome.
  - `onViewportChanged` sets `shownBox = null`.
  - `onTerminal` sets `lookDeliveredAll`, only when `wasCurrent`, to `bbox === null && terminal.kind === "Completed" && untiledRowsSeen < UNTILED_FIRST_LOOK_ROW_LIMIT`.
  - `reissueUnrestricted` sets `lookDeliveredAll = false`.
  - Two comments name the new cause.
- `App.tsx`: a new `tellSession` beside `showBox`, behind the same dataset guard. `onViewShown` and `onViewportWithinLastQuery` call it. `showBox` is unchanged, and the "and nothing else" comment now says "and tells the session".
- `residencyStatus.ts`: three added comment lines and one reworded. A script printed: string-literal tokens base 421, head 421, identical sequence true; the 4 changed lines are all comment lines.

**Runs** (every run in a shared hold, exit codes from the logs)
- R2 (w-16-r2.log, hold m-06): `npx vitest run src/canvas src/residency src/App`, exit 0, 56 files and 919 tests passed plus 1 expected fail. All 25 new ids passed. The log is about 4.98 MB.
- R4 (w-17-full.log and w-18-tsc.log, hold m-07): full `npx vitest run`, exit 0, 150 files, 1864 passed and 1 expected fail. `npx tsc --noEmit`, exit 0.
- Head, after commit 5 (hold m-10): the three files (w-32-head3.log) exit 0, 3 files and 62 tests. The full run (w-33-headfull.log) exit 0, 150 files, 1864 passed and 1 expected fail. `tsc` (w-34-headtsc.log) exit 0.
- Existing tests: none edited, none red.

**R3: the mutation table** (each alone, on a clean tree, reverted by `git checkout -- <file>`; the driver checked the status empty after each, and all 20 runs printed "empty")

Changed lines per mutation are in w-21-<tag>.diff. For M1, M9 and M12 the files hold the rerun, which has the same edits; see the disclosures below. The "failed" column lists the tests that failed. The first-run results are the commit 2 run, in the summary file; "rerun" means commit 3, in the rerun file named above.
- **M1** (the `if (!shownViewIsPlanned()) return false;` line removed from `isFillComplete`), rerun. Failed: A1 A2 A3 A4 V1 V3 V4 V6 V7 V8 V13 V15 V16 V19, the 14 named, none beyond. Message of A1: `the larger map reads not loaded: expected 'Showing all features in view. 2 featu…' to be 'Filling has finished for this view — …'`.
- **M2** (the `emitResidencyStatus` line in `viewShown` replaced by `void before;`). Failed: A1 A2 A3 A4 V1 V3 V4 V7 V8 V15 V16 V19, exactly the 12 named.
- **M3** (`if (hasPlanned) emitResidencyStatus();`). Failed: V2 V5 V9 V15. Named V5 and V15 are red. V2 and V9 are beyond the column, recorded: `V2: no status was sent: expected 3 to be 2`, and `V9: no status was sent: expected 5 to be 4`. V5 reads `expected 5 to be 4`. V15 reads `expected ['partial','partial','complete'] to deeply equal ['partial','complete']`.
- **M4** (`onViewShown={showBox}`). Failed: A1 A2 A3, as named.
- **M5** (the `tellSession` call removed from `onViewportWithinLastQuery`). Failed: A4, as named.
- **M6** (`if (!lookDeliveredAll) return false;` replaced by `return false;`). Failed: V2 V9, as named.
- **M7** (`bbox === null &&` removed). Failed: V7, as named.
- **M8** (`terminal.kind === "Completed" &&` removed). Failed: V16, as named.
- **M9** (the row-limit term removed, and the partial mark's `if` made `if (false)`). Failed: V1 V3 V4 V5 V6 A1 A2 A3 A4 V13 V15. The 10 named plus V5 beyond; the rerun gives the same 11.
- **M10** (the exemption's final return replaced by `return true;`). Failed: V8, as named.
- **M11** (the "no row" disjunct removed). Failed: V9, as named.
- **M12** (`shownBox = null;` added after `plannedBox = bbox;`). First run on commit 2: nothing failed, so V6 was "named but green". See the corrections below. Rerun on commit 3: V6 failed, as named. Message: `the plan was filled and the line reads not loaded: expected 'Showing all features in view. 2 featu…' to be 'Filling has finished for this view — …'`.
- **M13** (`shownBox = null;` removed from `onViewportChanged`). Failed: V17, as named.
- **M14** (`lookDeliveredAll = false;` removed from the reissue). Failed: V19, as named.
- **M15** (`if (stopped) return;`). Failed: V14, as named.
- **M16** (`coverContains` compares `xmin/xmax/ymin/ymax`). Failed: U1 V5, as named. U1 message: `inside the cells: expected [ true, false, false, false, true ] to deeply equal [ true, true, true, true, true ]`.
- **M17** (`!(s.cols[0] < p.cols[0]) && !(p.cols[1] < s.cols[1]) && ...`). Failed: U2, as named. Message: `a NaN and an infinite coordinate: expected [ true, true, false, false ] to deeply equal [ false, false, false, false ]`.
- **M18**, first run (the emit line replaced by a send guarded by `hasPlanned &&`): V10 V11 V13 V15 failed and V12 stayed green. See the corrections. **M18b** (the same without the `hasPlanned` guard, which is what the table says), on commit 3: V10 V11 V12 V13 failed, as named, plus V15 beyond. Messages: V10 `the failed-load sentence stands: expected 'Filling has finished for this view — …' to be 'Filling has finished for this view, b…'`; V11 `the over-budget sentence stands: ... to match /^Showing \d+ (of ~\d+ )?features — /`; V12 `no status was sent: expected 4 to be 3`; V13 `no status was sent while tiles were loading: expected 2 to be 1`.
- **M19** (M1 plus the first-look M10). Failed: the 14 of M1 plus V18. The 14 are beyond the column only because M1 is inside M19.
- Full messages are in the two summary files, and each log is w-21-<tag>.log (about 1.1 MB each). The "named but green" and "beyond the column" fields are printed by the driver's comparison with the section 4.5 column.

**What the M19 observation showed**
- The first-look M10 alone (`hasAutoFitRef.current && viewReplacedRef.current !== "replaced"` reduced to `hasAutoFitRef.current`, in `WorkingCanvas.tsx`) turned V18 **red, not green as predicted.**
- The message is `setup: the cut batch raised the over-budget status: expected [] to include 'candidate-over-budget'`. It is a setup line of V18, not the last sentence.
- M19 fails V18 at the same setup line.
- Under M1 alone V18 stays green.
- So in this order, without that guard's second half, the cut batch does not raise the over-budget status. This agrees with the form's own words that the guard "still brings the over-budget sentence, which S9 asserts". V18 therefore does not isolate the last sentence under either mutation.
- I did not change V18. The evidence for section 2.11 is not as predicted, and I leave the ruling to you. The log is w-21-obsflm10.log.

**Corrections and breaches I owe**
- M12 was green on V6 on commit 2, because V6 ended with a second `enlarge` that stored the larger box again after the plan. I strengthened it once, in its own commit (de8db9d): a setup assertion that the shown view needs a cell outside the filled plan's cover, and no second resize. The M12 rerun is red, and a no-mutation run on the same commit (the driver's `HEAD` entry) is green.
- M18's first run was my own fault: I kept a `hasPlanned &&` guard that the table's "whenever the answer is no" does not have. Without the guard V12 is red, as named (M18b). No test was changed for it. The first run's log is w-21-m18.log and the rerun's is w-21-m18b.log.
- **Log overwrite.** The rerun driver reused the tag names, so w-21-m1.log, w-21-m9.log and w-21-m12.log, and the matching w-21-*.diff files, were overwritten by the rerun on commit 3. The first-run results for those three are kept in the summary file, and the edits are the same.
- The one fault in my own test files was V6. The "OBSERVED AT" comments name 710c099 for the first-run mutations and de8db9d for M1, M12 and M18, whose observations come from the rerun.

**Section 8, each of the ten**
1. A request, a plan or a camera write added by a change of size: no. `viewShown` only stores a box and may send a status.
2. A string changed, or a word of the human's in items 39 or 64: no. The script printed identical literals, and the KNOWN-LIMITATIONS.md diff holds only added lines at the end.
3. A file of the not-edited list in the diff, or an existing test changed: no. The diff holds exactly the nine files of the table, and `tileGrid.test.ts` has 0 deletions.
4. The exemption decided anywhere but in `shownViewIsPlanned`: no. The reading is there. The flag `lookDeliveredAll` is stored at the look's terminal, as section 2.1 prescribes.
5. A loop over tiles before the new check, or in `viewShown`: no.
6. `lastQueriedRef` kept across a refill: no. The canvas is untouched.
7. The guard of the first-look piece, S9 or M10 changed: no. M10 was a working-tree edit only, reverted.
8. `viewShown` without its caller in `App.tsx`, or A1 to A4 with a stand-in for the canvas or the session: no. A1 to A4 render the real `App`. A thin `vi.mock("./canvas/WorkingCanvas")` wrapper renders the real canvas and captures its props and handle. The session is the real one. Only deck.gl's `Deck` is a FakeDeck.
9. A claim beyond section 1, or a claim of speed: no.
10. A `verify-mutation` run called an observation: no.

**Documents and the checks**
- `w-36-bytes.log`, printed by a script from its comparison:
  - ADR-028: head equals base plus one blank line plus note.txt (2450 B): true.
  - ADR-028: base is a byte prefix of head: true.
  - KNOWN-LIMITATIONS: base is a byte prefix of head: true.
  - KNOWN-LIMITATIONS: head starts with base plus a blank line plus limitation.txt (1566 B): true.
  - After the limitation, exactly one indented comment line follows and ends the file: true (1148 B).
- The note and the item are the custodian's two files, byte for byte, and no line of either file changed. The item is number 109, the next free at the base. I did not take main in, since I may not fetch or merge.
- The source comment of item 109 is written as section 2.9 and ruling item 4 say. It names the form and ADV-2026-12-24-01 (item 4) and says the wording is the advisor's under the delegation of 2026-11-13, and that the sentence it quotes is the human's and unchanged. It gives the case on ground that is in fact loaded and the orders, and it names the two cases the text leaves out. It says items 39 and 64 are not touched.
- Checks, each to a log with its exit code:
  - `verify-mutation.mjs --base ec2a4f0... --head HEAD` (w-37-vmut.log): exit 0, "all 25 new test(s) have a recorded mutation naming them". This checks names only, and I did not call it an observation.
  - `verify-cites.mjs` (w-38-cites.log): exit 0. The call went to the background at the tool's 120 s default, because I did not set the tool timeout on it. It ran under `timeout 600` and I read its log after its notice. Meanwhile I started `verify-test-claims.mjs` in a second call. It reads files only and is a different command.
  - `verify-test-claims.mjs` (w-39-claims.log): exit 0, 1457 claimed tests across 412 files.
  - `verify-quotes.mjs` on the nine changed files (w-40-quotes.log): exit 0, "2 checked, 2 verified". It also printed advisories about stale baseline entries and two unbound hash references in other files.

**Hold lines**
- Ten holds, m-01 to m-10 in w, each with one MACHINE_HOLD line, then `/c above floor` and `/d above floor`, then MACHINE_RELEASED.
- m-01, m-02 and m-10 also have MACHINE_WAITING lines before the turn came.
- Hold exit codes 96 to 99: none.

**Floor checks:** before step 1, after step 5, after step 7, after the head checks and after the push. Each printed `/c above floor` and `/d above floor` with exit 0. No floor stop. Logs are all under 20 MB; the largest is about 4.98 MB.

**Audit log:** none of the hold files or run logs of mine names the path D:/wt-data/lwin-build-1224/audit/publish.jsonl or SPATIAL_IDE_AUDIT_LOG. A search for "audit" matched only repo file names in the cites and test-claims logs. None did.

**What the app-tester must know**
- The row limit and the cover are tested at limit 2 with a fake deck. The shipped limit (10,000), a real engine and a real window are met only in the app.
- The fixed behaviour is a larger map after an automatic fit: past the row limit the not-loaded sentence shows with no new request, and the first look's exemption (a look with no area, below the limit, with its rows whole) keeps the complete sentence.
- The sentence also shows when the map is enlarged past the edge of the data (item 109 says so).
- Going back to the earlier size brings the complete sentence back.

**Departures and points readable another way**
- V18 and the observation: see above.
- Commit 1 fails `tsc` alone, by design of tests first.
- The `mostTiles` set-up assertion in the App file is the cover size of the last plan (computed in `expectOutsideCover`), not a per-plan maximum.
- The A4 test uses `resize(200,150)` then `resize(400,300)` to reach the `within` path.
- Product comments name the form by words ("the view-shown form, section 2.1"), not by path.
- A reference in the source comment of item 109 is one contiguous path with no line number.

REPORT PATH: state/consults/gates/2026-12-24-a-larger-window-the-line-reads-the-view-shown-build-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole, as it arrived (19865 bytes, sha256 177ec15f2c35acccfcd08b559a79019d64362a61ec86123b413194bf2aa87d97).
