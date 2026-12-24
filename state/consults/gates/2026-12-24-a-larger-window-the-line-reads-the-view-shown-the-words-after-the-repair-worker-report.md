VIEW SHOWN WORDS: PUBLISHED 0583e0a42b18f7b5d6fe4695cee23233651511b8; words WORDS-OK; code lines unchanged yes; every clause of the two sentences borne yes (two points to read, below); whole shell exit 0; typecheck exit 0; verify-cites exit 0; product 59 of 72, tests 1032, in all 1101, stop 1150

**Model:** Sonnet 5.5 (claude-sonnet-5-5). I used no override. I received no handoff and produced none.

## Step 1: before
- HEAD of D:/wt/lwin-build-1224 was fedc2b08c076ef65f061a2044ba12f793c518816 with an empty status. The floor check printed "/c above floor" and "/d above floor".
- The three files of a hashed as you gave, by sha256sum and stat:
  - ADV-2026-12-24-10.md: 5771 bytes, 3928c43ae8f5512bdb32b1e5e69cf4e092b8dc6daa1ace63c7fc07c3ac99c8af.
  - plan-lwin.json: 16302 bytes, 214ae253313626373f4a48391787b7e47839a233f43d7da1c402c552fa20d23f.
  - k-words.mjs: 2978 bytes, b9434a56be7c388056016bb182c5621f5c467ba23e8904370b1d65ac8bc2e216.
- I read the ruling whole.

## Step 2: the words
- **Check run:** `node .../k-words.mjs ... check` ended "CHECKED, NOT WRITTEN", rc=0 (log w-01-check.log). Every line was PASS. That covers the ruling's bytes and sha256, all 5 fences with their bytes and hashes, and each edit's old text standing once and new text standing 0 times before and once after. The undo check also passed for all five files.
- **Write run:** the same with `write` ended "WORDS-OK", rc=0 (log w-02-write.log). It printed no FAIL.
- **Last lines of the write log** (hashes it printed):
  - ADR-028 read back: e14b35e659590e850989c1fff7eeabff5fe9f9624a96085e2903921debaad6b2. This matches yours.
  - KNOWN-LIMITATIONS.md read back: 6d51845a1473e2955a1edefb19ff553fb3522e3fb1759cc5402714e7c0d28543. This matches yours.
  - candidateArmSession.ts: 94c04b240e72d8ecbf58f8daeb411eb93dc2ca01c84967c153b37b4e7bacb388.
  - App.tsx: bc2ff6bfd49b79713db547e76c5aa6f8f9e34a96f948bda3779c68d8eb6f238a.
  - residencyStatus.ts: 6d7d341c323a890ab8a9c902b8d369b45350804b71508881ffaeb87842a6cbd8.
- **By hand, in `residency/candidateArmSession.viewShown.test.tsx` only, comments alone:**
  - Two OBSERVED lines, made by w/edit-test-comments.py. It copies the message from the logs w-04-M20 and w-04-M21 of my repair run, cut in the other tests' form. Each is `// OBSERVED AT fedc2b08c076ef65f061a2044ba12f793c518816 (mutation M20 or M21): AssertionError: the larger map reads not loaded: expected 'Showing all features in view. 1 featu…' to be 'Filling has finished for this view — …' // O … Reverted after observing.` They sit directly under the RECORDED lines of V20a and V20b.
  - The file's top comment said the row limit is 2 and the cap lowered only in V11 and V18. Both were untrue since V20. It now says the limit "is 2 here except in V20a and V20b, which raise it to 10", and the vertex cap "is the shipped one except in V11, V18 and V20b".

## Step 3: the whole diff, read once
The diff of the six files is 16 insertions and 16 deletions for the script's five files, plus 4 insertions and 2 deletions in the test file.

- **F5:**
  - The session file has four section numbers changed from 2.1 to 2.2: the doc line of `viewShown`, the doc of the three variables, the doc line of `shownViewIsPlanned`, and the comment before `settled-partial`.
  - App.tsx's comment above `tellSession` now says 2.3.
  - residencyStatus.ts's "A third cause" now says 2.7.
- **F4:** `shownViewIsPlanned`, with its doc line, now stands after `isTileWhole` and before the P4 comment. The long doc comment of `isFillComplete` stands over `isFillComplete` again. The two comments at about line 853 that point to "`isFillComplete`'s own doc comment" are read correctly again.
- **The note's new sentence.** I checked each clause against the repaired code.

| Clause | Borne by |
|---|---|
| "the complete sentence at rest" | `isFillComplete` via `emitResidencyStatus` and `settledState`. |
| "over a view that needs a cell outside the last plan's cover" | `coverContains(manager.gridFrame, manager.activeLevel, plannedBox, shownBox)` false, in `shownViewIsPlanned`. |
| "the rows of that generation's first look are not all held" | `canvas.isTileCompleteInCandidateSet(INITIAL_TILE_KEY)` (partial mark, `lostIds`, missing entry), plus `lookRowsLetGo` through its two checks in `ingestAndMaybeEstablishFrame`, which keep `lookDeliveredAll` false. See step 9 for the one order this does not cover. |
| "or that look asked for an area" | `bbox === null` in the terminal. |
| "was stopped" | `wasCurrent`. A Cancel or a reissue means the look is not current, and `reissueUnrestricted` resets `lookDeliveredAll` and `lookRowsLetGo`. |
| "failed" | `terminal.kind === "Completed"`. |
| "reached its row limit" | `untiledRowsSeen < UNTILED_FIRST_LOOK_ROW_LIMIT`. |

- **The comment's new sentence.**
  - "where the first load's features were let go to make room": borne by `ingestTileBatch`'s eviction. This is the `evictedTileKeys` check 2, and the entry-gone check 1 in `ingestAndMaybeEstablishFrame`.
  - "and tiles have since brought every one of them back": borne. The exemption reads the look's own entry and `lookRowsLetGo`, not whether a tile holds the row.
  - "or with a tile that was stopped": borne where the look's entry is not protected. `onTileSuperseded` calls `canvas.clearTile`, which calls `evictTile`. Its cascade lets the look's entry go as a suppressor, so the entry is gone and `lookRowsLetGo` follows.
  - **Point to read:** where the look's key is protected, a cascade only adds the id to the look's `lostIds`. `isTilePartial` reads `knownIds`, so once tiles bring that row back the look's entry reads whole again, and the sentence does not show. The comment says "can still show". It does show in the let-go case, so I judge it borne, but not in that protected sub-case. I changed no ruled word.
- **Other comments cited or speaking before the repair.**
  - The wrong-section kind: I found none. A grep for "view-shown form" in the product files showed comments at lines 328, 498, 669 and 865 of the session file, in App.tsx and in residencyStatus.ts. All now cite a right section. Line 745 cites the form without a section. The tests' headers cite sections 3, 4.1, 4.2 and 4.5, and those are right.
  - **A comment from before the repair that I did not change:** the doc comment of `lookDeliveredAll`, at the three variables (line 498), says "whether the first look delivered every row". It reads as before the repair. After it, `lookDeliveredAll` is also false when rows were let go (`lookRowsLetGo`). The words commit may refine it. It is not wrong in kind, and I did not touch it.
  - **A second comment:** the doc line above `shownViewIsPlanned` says "or the first look held every row". It is consistent with the repair.

## Step 4: code lines
- w/same-code.mjs compares the code tokens of the three files before (`git show HEAD:` copies in w/before) and after, using the TypeScript parser. Comments and doc comments are not tokens. The function `shownViewIsPlanned` is cut out of both sides and compared on its own. The log is w-03-same-code.log, rc=0, last line CODE-SAME.
- Per file:
  - candidateArmSession.ts: 4179 tokens before and after, the same outside the function (4097) and inside (82).
  - App.tsx: 12906 tokens, the same.
  - residencyStatus.ts: 797 tokens, the same.
- String literals: 122, 408 and 87, the same lists.
- A control with one token changed was seen failing.
- **Correction of my own script:** its first run counted doc comments as tokens and FAILed. I added the rule that skips JSDoc nodes, then ran again and it passed. I did not edit a failing check of the repository's.

## Step 5: runs, in one hold (hold file m-01-hold.txt)
- Hold line: `hold shared -Project SpatialIDE -What "view shown words: three test files, whole shell suite, typecheck, verify-cites" -Minutes 40 -MaxWaitMinutes 240`. It printed MACHINE_HOLD, then MACHINE_RELEASED, with exit 0. It waited about 50 lines first.
- Floor checks: before the runs, and again after them before the release, both "/c above floor" and "/d above floor". There was no exit 95.
- The runs were by w/run5.sh, with the log paths in w/:
  - Three piece files, with `--reporter=verbose`: exit 0, "Test Files 3 passed (3)", "Tests 64 passed (64)" (w-04-green3.log).
  - Whole `PREFIX timeout 1800 npx vitest run`: exit 0, "Test Files 150 passed (150)", "Tests 1866 passed | 1 expected fail (1867)" (w-05-whole.log).
  - `PREFIX timeout 1200 npx tsc --noEmit`: exit 0, no output (w-06-tsc.log).
  - `timeout 1500 node scripts/plan/verify-cites.mjs`, no --files: exit 0. "verify:cites PASS — every rooted (in-tree) path:line reference across 6539 file(s) resolves. (339 loose reference(s) advised above.)" (w-07-verify-cites.log).
- **The 339 loose references** are advisories and not findings. I grepped them for this branch's changed files, and none names them. The matches are in `state/consults` and `state/drafts`, from earlier work.

## Step 6: the commit
- 0583e0a42b18f7b5d6fe4695cee23233651511b8, one commit with the subject you gave. The six files were staged by path.
- I used `git commit -s -F` with a file of w. The message ends with the Co-Authored-By trailer, and git added the Signed-off-by line.
- After the commit the status was empty. The hashes of ADR-028 and KNOWN-LIMITATIONS.md are still e14b35e6... and 6d51845a....

## Step 7: numstat and verify-mutation
- Numstat of `ec2a4f077c67397b238c3cdde7c926816d806e56...HEAD` (exit 0, w-09-numstat.txt), insertions then deletions:
  - KNOWN-LIMITATIONS.md 5/0
  - ADR-028 5/0
  - App.tsx 7/2
  - App.viewShown.test.tsx 329/0
  - tileGrid.test.ts 19/0
  - tileGrid.ts 10/0
  - candidateArmSession.ts 35/1
  - candidateArmSession.viewShown.test.tsx 684/0
  - residencyStatus.ts 3/1
- By insertions plus deletions, the product files total 59 of 72. Tests are 329+19+684 = 1032, past the 990 ceiling; this is the class 8 and the §7 line is not edited. In all, 1101 against 1076 and below the stop at 1150. The words commit added only 2 test lines against the repair commit's 1099.
- Both stops (85 product lines, 1150 in all) are not reached.
- verify-mutation (`--base ec2a4f07... --head HEAD`): exit 0, "verify:mutation PASS — all 27 new test(s) have a recorded mutation naming them." (w-10-verify-mutation.log). It checks names only; it observes nothing.

## Step 8: publish
- `git push -q origin cut/the-line-reads-the-view-shown` was run alone, with no output.
- Then `git ls-remote origin cut/the-line-reads-the-view-shown` returned `0583e0a42b18f7b5d6fe4695cee23233651511b8	refs/heads/cut/the-line-reads-the-view-shown`.
- The status is empty. The floor check after it printed "/c above floor" and "/d above floor", exit 0.

## Step 9: can an entry of the look that holds no row be let go in today's code
I read; I ran nothing for this. The answer is no in the product code I could find, with one caveat.

- **What a cut-whole entry is.** When a look batch is cut whole, `ingestTileBatch` hands `addBatch` an empty batch with `partial = true`. `addBatch` then creates an entry through `markTileResidentEmpty` with `vertices` 0 and no ids. Its loop over the batch's ids runs zero times, so no suppressor record is made for that entry.
- **In `ingestTileBatch`.** The list given to `planTileEviction` is `tileSet.residentTileKeys().filter((k) => netVertices(k) > 0)`, where `netVertices` is `tileVertexCount(k)` minus what the batch's rows hold. The empty entry has 0 vertices, so it is never offered and cannot be evicted there.
- **In the canvas's own budget check.**
  - `applyTileViewportContext` calls `planTileEviction` with `residentTileKeys: tileSet.residentTileKeys()` unfiltered and `incomingVertices: 0`. So the empty entry is offered there, as a reserved key in `reservedEvictable`, the last resort, unless the plan protects `INITIAL_TILE_KEY`.
  - `planTileEviction` returns `{ evict: [] }` at once while `currentTotalVertices + incomingVertices <= maxResidentVertices`. It evicts only when the resident total is already over the ceiling. `ingestTileBatch` trims each batch to `max - total`, so by that arithmetic the total does not pass the ceiling.
  - **That is the caveat:** the only place I found that can offer the empty entry needs a total over the ceiling. I did not construct such a state in product code and did not prove the invariant. A test with a lowered cap could do it.
  - It protects the key when `firstLookRunningExtent` meets the plan's box. A cut-whole look has admitted no row, so that extent is null and the key is not protected.
- **`evictTile`'s cascade.** It needs a tile that is a suppressor of an id owned by the evicted tile: an id in `suppressorsOf`, recorded in `addBatch` for a row the tile tried to deliver and lost to an owner. A cut-whole entry has no ids and no suppressed ids, so no cascade can reach it. A look entry of all duplicates does hold suppressor records, so it can be cascaded away. But there `untiledRowsSeen` counts the duplicates (`rowsAdmitted + duplicatesDropped`), so the first check in `ingestAndMaybeEstablishFrame` fires.
- **Callers of `clearTile`.** The product caller is `onTileSuperseded` at line 1031 of the session file, and it passes the manager's tile keys. The look's `INITIAL_TILE_KEY` is never tracked by the manager, as the comment at the over-budget branch says. So no product caller clears the look's key. Only the tests (V8, V20a) do. The other mid-look clears of the whole set are `clearAllTiles` at line 1169 (the session ends) and line 1858 (reissue). Those start or end a generation, with `untiledRowsSeen` reset.
- **So:** by reading, today's code lets a look entry holding no row go only through the canvas's own plan check with a resident total over the ceiling. I found no product order that reaches that. I changed nothing for it.

## Departures and points readable another way
- The brief said "four in residency/candidateArmSession.ts" for F5 and the script changed four; I counted them in the diff. A fifth place, the comment at line 745, cites the form with no section number, and the plan did not change it.
- My step 4 script is a token comparison, not a line comparison. The brief said "the same code lines". Moved lines are checked as a token sequence for that one function.
- I saved the before copies of the three product files with `git show HEAD:` after the check run and before the write run.
- I did not make the OBSERVED lines' commit hash anything but fedc2b08c...: the commit the mutations ran on. The words commit is a later commit.
- Logs: the largest is 1145286 bytes, under the 20 MB bound. I stayed inside the 90 minutes, the hold's wait apart.
- My files are in D:/wt-data/lwin-words-1224/w (edit-test-comments.py, same-code.mjs, run5.sh, commit-msg.txt, w-01 to w-10 logs, m-01-hold.txt).

REPORT PATH: state/consults/gates/2026-12-24-a-larger-window-the-line-reads-the-view-shown-the-words-after-the-repair-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole, as it arrived (14932 bytes, sha256 db5fdbe09f1a7c4ef534f40b07a0994e2cc20e11abbd3b9ccfb953ef41e2e0f2). Its two points to read, and its reading of an empty entry of the look, go to both gates.
