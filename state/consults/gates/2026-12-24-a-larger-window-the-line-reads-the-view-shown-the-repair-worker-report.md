VIEW SHOWN REPAIR: PUBLISHED fedc2b08c076ef65f061a2044ba12f793c518816; the finding holds yes; V20a and V20b red before yes, green after yes; whole shell exit 0; typecheck exit 0; mutations red as named 2 of 2; product 59 of 72, tests 1030, in all 1099, stop 1150; verify-mutation exit 0

REPORT PATH: state/consults/gates/2026-12-24-a-larger-window-the-line-reads-the-view-shown-the-repair-worker-report.md

(Custodian: file this message there. I did not write that file.)

**Model:** I ran as Sonnet 5.5 (claude-sonnet-5-5), with no model override. I received no handoff and produced none.

## Step 1: before, and the finding

- The form copy has sha256 d7bc0a9746db481968fa301b8d62549c4ad0c1f26a5c4f7cf7371536ad7dd96d and 43153 bytes, as the brief says.
- The worktree was at 16237d748113a09d46638430b85f4e6b774b0293 on cut/the-line-reads-the-view-shown, with an empty status. The floor check printed "/c above floor" and "/d above floor".
- I read the form's Amendment 2 whole, sections 2.2 to 2.4, 3, 4 and 7, and the gate's F1 to F5. I read the code by symbol: `shownViewIsPlanned`, `ingestAndMaybeEstablishFrame`, the look's terminal, `reissueUnrestricted`, `ingestTileBatch`, `planTileEviction`, `addBatch`, `markTileResidentEmpty` and `evictTile`.
- **The finding holds as written.**
  - `evictTile` deletes the look's entry, and its partial mark with it.
  - The next look batch reaches `addBatch`. That calls `markTileResidentEmpty`, which makes a new entry with `partial: false` and empty `lostIds`.
  - `untiledRowsSeen` still counts every row.
  - `isTileComplete` then answers true.
- Two ways in were confirmed by reading:
  - A batch's own `ingestTileBatch` can evict the look's entry. `planTileEviction` offers a reserved key as the last resort, and the eviction runs only when a frame exists, because the `grid` branch needs one. The batch then fits, `trimmed` is false, and `addBatch` re-creates the entry. The look's key is among `outcome.evictedTileKeys`.
  - Something else (a cascade, `clearTile`, or a tile batch's eviction) removes the entry between two look batches.
- Only the current look's batches reach `ingestAndMaybeEstablishFrame` under `INITIAL_TILE_KEY`. The guard in the sink's `onBatch` drops batches of a superseded look.

## Step 2 and 3: the tests, and the red run

The file is `residency/candidateArmSession.viewShown.test.tsx`: 51 insertions and 2 deletions in this commit.

- **Row limit:** the file's one mock of `canvas/tileGridConstants` now has a getter, `UNTILED_FIRST_LOOK_ROW_LIMIT`, which returns `limit.raised ?? 2`. `beforeEach` resets `limit.raised` to null. Every other test still runs with the limit of 2.
- **Shared ending:** a helper, `endLetGoLookAndEnlarge`, ends the look and settles. It then asserts four setup lines, enlarges (`enlarge`'s own setup lines still run), and asserts the not-loaded sentence. The four setup lines are:
  - the complete sentence stands at the first size;
  - the look ended clean below its row limit and the map holds an entry for it, not marked partial (`isTileCompleteInCandidateSet` is true);
  - `rig.ids()` equals `[2]`, so the entry holds row 2 and not the earlier row 1;
  - no `candidate-over-budget` event was raised.
- **V20a** has the limit raised to 10, `applyView` to a view beside row 1, look batch [ROW1], then `clearTile(INITIAL_TILE_KEY)`, then batch [ROW2].
- **V20b** has the limit raised to 10 and runs `settledOpen`. `moveTo(FAR)` follows, then a drain. A setup assertion says the last plan does not meet ROWW's box, so the look's key is unprotected. After a reissue and `applyView` it sets `cap.lowered = 7`, then sends batch [ROW1] and batch [ROW2].
- The comments above them read `// RECORDED MUTATION (M20, this form, Amendment 2): ...` and `// RECORDED MUTATION (M21, this form, Amendment 2): ...`. I wrote no OBSERVED lines; they are for the words commit.
- **Red run:** command `PREFIX timeout 1200 npx vitest run src/residency/candidateArmSession.viewShown.test.tsx --reporter=verbose`, exit 1, log w-01-red.log.
  - Summary: "Tests 2 failed | 19 passed (21)". V1 to V19 were green.
  - Both new tests passed every setup line and failed at the last sentence, with the complete sentence standing. The assertion message for each was: `AssertionError: the larger map reads not loaded: expected 'Showing all features in view. 1 featu…' to be 'Filling has finished for this view — …' // Object.is equality`.
  - I made no correction round to my own tests.

## Step 4: the repair, whole diff of the product file

This is `frontends/shell/src/residency/candidateArmSession.ts`, 7 insertions and 1 deletion:

```diff
@@ -498,6 +498,8 @@
   let shownBox: AuthoritativeBbox | null = null;
+  /** Rows of the running first look were let go (Amendment 2 of the view-shown form): its next batch started an entry that would read whole. Set where a batch of the look is taken in, cleared by `reissueUnrestricted`. */
+  let lookRowsLetGo = false;
   let lookDeliveredAll = false;
@@ -1180,7 +1182,10 @@
     if (!canvas) return;
+    // The look's earlier rows were taken in and its entry is gone (a cascade): the map starts a new entry with this batch.
+    if (tileKey === INITIAL_TILE_KEY && untiledRowsSeen > 0 && !canvas.isTileResidentInCandidateSet(INITIAL_TILE_KEY)) lookRowsLetGo = true;
     const outcome = canvas.pushTileBatch(tileKey, streamHandle, _batchSeq, payload, filter);
+    if (tileKey === INITIAL_TILE_KEY && outcome.evictedTileKeys.includes(INITIAL_TILE_KEY)) lookRowsLetGo = true; // this batch made the map let the look's entry go
@@ -1517,7 +1522,7 @@
-        if (wasCurrent) lookDeliveredAll = bbox === null && terminal.kind === "Completed" && untiledRowsSeen < UNTILED_FIRST_LOOK_ROW_LIMIT;
+        if (wasCurrent) lookDeliveredAll = bbox === null && terminal.kind === "Completed" && untiledRowsSeen < UNTILED_FIRST_LOOK_ROW_LIMIT && !lookRowsLetGo;
@@ -1869,6 +1874,7 @@
       lookDeliveredAll = false;
+      lookRowsLetGo = false;
```

- "Earlier rows of that look were taken in" is read as `untiledRowsSeen > 0`, as the brief says.
- I put `tileKey === INITIAL_TILE_KEY` on both checks. The gate's own line has no such condition on the second check.
  - This follows Amendment 2's text, "where a batch of the running look is taken in".
  - A tile batch that evicts the look's entry is caught by the first check at the look's next batch.
  - I judge this equivalent in effect, but it is a departure from the gate's sample line.
- No string literal was changed. The only string on a changed line is the existing "Completed", which is unchanged.
- I touched only this one product file.

## Step 5: green runs

All were run inside holds, each with exit 0:
- **Three piece files:** `src/App.viewShown.test.tsx src/residency/candidateArmSession.viewShown.test.tsx src/canvas/tileGrid.test.ts`, log w-02-green3.log. "Test Files 3 passed (3)", "Tests 64 passed (64)". V20a and V20b are ✓.
- **Whole shell:** `PREFIX timeout 1800 npx vitest run`, log w-03-whole.log. "Test Files 150 passed (150)", "Tests 1866 passed | 1 expected fail (1867)", exit 0. No existing test turned red.
- **Typecheck:** `PREFIX timeout 1200 npx tsc --noEmit`, log w-03-tsc.log, exit 0, no output.

## Step 6: the commit

- fedc2b08c076ef65f061a2044ba12f793c518816, one commit. Its subject is exactly the one the brief gave.
- I staged the two files by path and committed with `git commit -s -F <file of w>`. The message body ends with the Co-Authored-By trailer.
- `-s` added the Signed-off-by line from git's configured user. I did not type it.

## Step 7: mutations

Each was applied alone on fedc2b08c, by w/mutations.sh with w/mut.py. The script restores the file from a saved copy after each run. The status before and after each was empty (0 bytes), and it is empty now. All four ran in one hold, logs w-04-M20.log, w-04-M21.log, w-04-M10.log and w-04-M14.log, each with rc=1 and "Tests 1 failed | 20 passed (21)".

| # | Changed lines | Failing test, and only it | Assertion's own message |
|---|---|---|---|
| M20 | the first check line (before `pushTileBatch`) is deleted | V20a | `the larger map reads not loaded: expected 'Showing all features in view. 1 featu…' to be 'Filling has finished for this view — …'` |
| M21 | the second check line (after `pushTileBatch`) is deleted | V20b | the same message |
| M10 | in `shownViewIsPlanned`, the two-line `return canvas.isTileCompleteInCandidateSet(...) \|\| (untiledRowsSeen === 0 && ...)` becomes `return true;` | V8 | the same message |
| M14 | the line `lookDeliveredAll = false;` in `reissueUnrestricted` is deleted (the new `lookRowsLetGo = false;` stays) | V19 | the same message |

- No named test stayed green, so I did not strengthen any test.
- M10 turned only V8 red. V20a and V20b stayed green under it, because `lookRowsLetGo` keeps the exemption off by itself.
- The deleted or changed lines are in w-04-M20.diff.txt, w-04-M21.diff.txt, w-04-M10.diff.txt and w-04-M14.diff.txt.

## Step 8: at the head

- **numstat** (`git diff --numstat ec2a4f077c67397b238c3cdde7c926816d806e56...HEAD`, exit 0, log w-05-numstat.txt), insertions then deletions:
  - KNOWN-LIMITATIONS.md 5/0
  - ADR-028 5/0
  - App.tsx 7/2
  - App.viewShown.test.tsx 329/0
  - tileGrid.test.ts 19/0
  - tileGrid.ts 10/0
  - candidateArmSession.ts 35/1
  - candidateArmSession.viewShown.test.tsx 682/0
  - residencyStatus.ts 3/1
- **Sums** (insertions plus deletions), computed by awk over the numstat files:

| | At 16237d748 | At fedc2b08c |
|---|---|---|
| product | 53 | 59 (of 72; the repair adds 6) |
| tests | 981 (session file 633) | 1030 (session file 682; the repair adds 49 net) |
| in all | 1044 | 1099 |

  - Both counts are in w-05-numstat-before.txt and w-05-numstat.txt.
  - The tests passed their ceiling of 990 and the whole passed 1076, both of Amendment 2's class 8. The stop at 85 product lines or 1150 in all is not reached.
  - The session test file is 682 against its 620 line. This is the class 8 for that file; the §7 line is not edited.
- **verify-mutation** (`node .../verify-mutation.mjs --base ec2a4f077c67397b238c3cdde7c926816d806e56 --head HEAD`, exit 0, log w-06-verify-mutation.log): "verify:mutation PASS — all 27 new test(s) have a recorded mutation naming them." As the form says, it checks names only; I do not call it an observation.
- **String literals:** none changed in the product files. I checked the commit's added and removed lines by grep.

## Step 9: publish

- `git push -q origin cut/the-line-reads-the-view-shown` was run alone in its own call and gave no output.
- `git ls-remote origin cut/the-line-reads-the-view-shown` then gave `fedc2b08c076ef65f061a2044ba12f793c518816	refs/heads/cut/the-line-reads-the-view-shown`.
- The status is empty. The floor check after the push printed "/c above floor" and "/d above floor", exit 0.

## The order the brief asked me to name

- **Order:** an earlier look batch is cut whole, so `untiledRowsSeen` stays 0, and the map then lets the entry go.
  - A batch that `ingestTileBatch` trims to nothing reaches `addBatch` with an empty `toAdmit` and `partial = true`. It makes an entry that is partial, and `rowsAdmitted` and `duplicatesDropped` are 0.
  - Suppose a cascade or an eviction then lets that partial entry go. The look's next batch finds `untiledRowsSeen === 0`, so the first check does not fire.
  - It makes a fresh, non-partial entry. If the cut rows lay outside the view, `cutOnlyOutsideView` raised no over-budget flag.
  - A clean end below the limit then sets `lookDeliveredAll`, and the exemption holds. The cut rows are missing.
  - I found this by reading. I did not run it. The checks use the count of rows seen, as the gate's line has it. I changed nothing for it.
- **A tile batch's eviction of the look's entry** is caught by the first check at the look's next batch, but only when `untiledRowsSeen > 0`. At the count of 0 no entry from a look batch can exist yet.

## Departures and points readable another way

- **Second check's condition:** the `tileKey === INITIAL_TILE_KEY` condition on the second check, described above, is the only difference from the gate's sample lines.
- **Extra comments:** the product file carries two extra comment lines beyond "one doc line on the variable". One is a one-line comment above the first check. The second check has a trailing comment. They are inside the 10-line allowance, and 8 lines are added in all.
- **Test header comment:** I did not change the file's top doc comment, which still says the row limit is 2 (true except for V20). The words are a later commit.
- **Floor checks:** floor.sh ran inside each hold before the command: holds 01, 02, 03 and 04, all passing. It also ran after the mutations in hold 04, before the release, and again after the push. I did not run it after the other holds' commands.
- **Machine waits:** hold 01 waited behind another project's turn (about 55 MACHINE_WAITING lines). No exit code 96 to 99 came, no floor stop, and no hold was released early.
- **Log sizes:** the largest log is 1145272 bytes, under the 20 MB bound. I finished within the 3-hour limit, the holds' waits apart.
- **Worktree files:** my scripts and logs are in D:/wt-data/lwin-repair-1224/w (edit1.py, edit2.py, edit3-repair.py, mut.py, mutations.sh, commit-msg.txt, w-01 to w-06 logs, m-01 to m-04 hold files).
- **Off-scope, noticed and not done:** F4 (the doc comment of `isFillComplete` standing over `shownViewIsPlanned`), F5 (section cites) and F6 (the words of item 109) are for the later words commit. The comment above my new variable cites "Amendment 2 of the view-shown form" by name and not by a line.
- **Self-check, four classes:**
  - The change touches no cross-module interface. It reads `canvas.isTileResidentInCandidateSet` and `outcome.evictedTileKeys`, both of which the canvas handle really exposes. I read them in `WorkingCanvas.tsx` and `tileIngest.ts`.
  - Every completion claim above points to a named log.
  - No user-facing message changed.
  - Both new tests reach their last assertion and not only their setup, in both the red and the mutation runs.

No call was refused.

---

The custodian's note, not the worker's words: filed whole, as it arrived (14138 bytes, sha256 5a2d9a904c33624c04b0c83c2fad356cf19a88e954d45ca9eed97fd49ef8b8e2). The order it names last, a batch of the look cut whole and its entry let go, goes to both gates as an open question.
