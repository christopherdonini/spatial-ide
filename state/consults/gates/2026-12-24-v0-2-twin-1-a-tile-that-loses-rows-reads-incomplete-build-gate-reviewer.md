VERDICT: PASS WITH NOTES — v0.2 twin 1 at 3f61158ee, reviewer: own bounds check OK; product lines the piece's yes; R1 red as named yes; mutations 7 of 7 as named; R6 second pair as predicted 7 of 7 (the form's table has 7 cases, not 8); orders tried 120,000 in my model and the 34 of S8 on the product, that end complete with a row missing 0; untrue clauses: the note 0, item 98 1, row L5 0; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: `cut/v0-2-a-tile-that-loses-rows-reads-incomplete @ 3f61158eeb835db821d16206af1f80a1315cf0b2`, the whole range from 514f9e11f640ec9a53b3dcfa6528020263ee4bed.
**One ordered check did not come out as ordered:** my whole-suite run ended 1, not 0. One untouched test ran past its 30 s limit (check 5, finding E1). I did not run it again. By the letter of the form's section 5, stop 5, this goes to the advisor.

Text in quotation marks from the tree is byte-copied. Everything else is my paraphrase.

## Check 1. Bounds, by my own script
`node D:/wt-data/twin1-bgate-1224/r/r-05-bounds.mjs`: exit 0, every line OK, last line `BOUNDS: OK`.

| File | Added + removed | At most |
|---|---|---|
| ADR-028 | 18 + 0 = 18 | 18 |
| `WorkingCanvas.tsx` | 11 + 7 = 18 | 20 |
| `tileResidentSet.test.ts` | 51 + 0 = 51 | 53 |
| `tileResidentSet.ts` | 25 + 9 = 34 | 36 |
| `candidateArmSession.lostRows.test.tsx` | 621 + 0 = 621 | 660 |
| `candidateArmSession.ts` | 8 + 7 = 15 | 17 |
| In all, 6 files | 757 | 820 |

- HEAD is as named, the merge base is BASE, and there are three commits with one parent each.
- No skip, todo, fails or only was added. No lockfile, workflow, Cargo, Rust or capabilities file is touched.
- These are the same object at BASE and HEAD: `protocol`, `engine`, `kernel`, `renderer`, `.github`, `src-tauri`, `src/skp`, `src/streaming`, `residencyStatus.ts`, `App.tsx`, `tileIngest.ts`, `limits.ts`, KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md.
- String literals of the three product files are equal at BASE and HEAD (5, 103, 84). No shown string changed.
- ADR-028: the 48,481 bytes before the note are unchanged. The note is 3,421 bytes, sha256 47d26c835058a19267d262abaadf9fc9f8a96f0399e0a35f1094cad2d86ed342, as ruled.

## Check 2. The product lines are the piece's
Yes. Compared line for line with main's piece range:

- `tileResidentSet.ts` 34 of 34, `WorkingCanvas.tsx` 18 of 18, `candidateArmSession.ts` 15 of 15, ADR-028 18 of 18.
- One code line differs in `candidateArmSession.ts`: `standingWithinBudgetComplete = false;` became `standingWithinBudgetComplete = true;`, in the settled-partial branch.
- `tileResidentSet.test.ts` differs from main's only in OBSERVED lines.
- The new test file differs only by its header (8 diff lines), the `cap` holder (1), the getter (2), `cap.value` (5) and OBSERVED lines (20). Its names and assertions (65 lines) equal main's.
- The 13 OBSERVED lines name bbb3f4d62, and the product files are the same there as at HEAD.

## Check 3. Section 2.2 again, and C1 to C6

| Row | Holds | By |
|---|---|---|
| D1 | yes | `ingestTileBatch` counts the whole batch, held rows included. `evictTile` records the loss whichever check let the owner go |
| D2 | yes | one `onCameraChange` per camera change |
| D3 | yes | `untiledLookGeneration` is absent; item 68 stays as it is |
| D4 | yes | `onCameraChange` cancels, then drains the queue, then takes candidates. So `clearTile` sees the last plan's protection |
| D5 | yes | the header does not name the absent test file |

**Trying to break it, by reading.** Every row a tile delivered is one of these: owned by that tile, or the tile is a recorded suppressor of a resident row, or the id is in its `lostIds`, or the tile is marked partial. Each path that removes a row (`evictTile`, `clearTile`, trim) keeps this. A batch that throws becomes a failed stream, which is A2's class.

**By script.** `r-06-orders.mjs` puts a model of session, manager and ingest around the REAL `TileResidentSet` and `planTileEviction`. It is not the product. It includes stops, reissues, trims, the queue bound and look batches beside tiles. Each run ended exit 0.

| Run | Runs | Events | Complete at rest | Of those, a row missing |
|---|---|---|---|---|
| HEAD, seed 1 | 60,000 | 2,129,220 | 403,137 | **0** |
| HEAD, seed 2 | 60,000 | 2,130,527 | 401,197 | **0** |
| Control: BASE | 20,000 | 711,455 | 135,114 | 155 |
| Control: HEAD with a failing stream | 20,000 | 714,908 | 128,135 | 913 (A2's class) |

- Both controls find the fault, so the script can see it. HEAD lost rows 5,741 and 5,658 times.
- Limit: the script's recovery branch never ran, so it says nothing on recovery. S6 and S8 cover that.
- Beside a failed stream I found no order that ends at rest on the complete sentence with a delivered row missing. C1 to C6 stand.
- In A2 itself the missing row was never delivered (the probe prints `row 2 (undelivered)`).

## Check 4. My own runs
Each ran as `bash <script>` under a shared hold from `frontends/shell`. After each, the diff against HEAD was exit 0 and porcelain 0.

| Run | vitest exit | Result |
|---|---|---|
| R1, three product files from BASE | 1 | 61 tests, 12 red: U1 U2 U3 S1 S2 S3 S5 S6 S7 S8 S9 S10; S4 green. AS NAMED |
| R2, HEAD | 0 | 61 passed |
| M1 | 1 | U1 U2 U3 S1 S2 S3 S5 S6 S7 S8 S9. AS NAMED |
| M2 | 1 | S3 S5 S6 S7 S8 S9. AS NAMED |
| M3 | 1 | S3 S5 S6 S7 S9. AS NAMED |
| M4 | 1 | U3 S9. AS NAMED |
| M7 | 1 | U3. AS NAMED |
| M8 | 1 | S6 S10. AS NAMED |
| K0 | 1 | S3 S5 S6 S7 S8 S9. AS NAMED |
| R6, second pair | 0 | 7 passed, 2 skipped; A1 A2 A3 C1 C2 C3 C4 each AS PREDICTED |

- The changed lines are the `sed` expressions in `r-04-mut.sh` below. Anchor counts were 1 each, and 4 for K0. The messages match the OBSERVED lines.
- R6: both probe files equal the form's table: leadsAB 22,678 bytes de580e5dde1ec42bb24696541d9b722672781ff58df87fbf3c522736a0960fb2; leadC 26,887 bytes fdd78e34b0c991d11c14b74dcba90bac267c22c4418f91a827ed59fd2ebfe851. Their own TMP folder was empty before, and the files were removed after.
- A2 still shows the complete sentence with row 2 missing, as the form says.

## Check 5. The whole suite
`bash D:/wt-data/twin1-bgate-1224/r/r-08-whole.sh`, 13:36:56Z to 13:38:03Z:
```
npx vitest run exit=1
files 125 tests 1589 passed 1588 failed 1 pending 0 todo 0
npx tsc --noEmit exit=0
after diff --exit-code HEAD = 0
after porcelain lines = 0
```
The one failure is in `frontends/shell/src/notices/noticeDeterminism.test.ts`, "produces byte-identical output across two independent runs, including two real cargo calls": `Error: Test timed out in 30000ms.` at 30,065 ms. No assertion failed.

**What I know:**
- The test runs real cargo calls twice. The twin touches nothing under `src/notices` or `scripts`.
- My log holds 39 lines saying cargo waited for the package cache's file lock. The worker's holds 27.
- Three sibling notice tests that also read the crate set took 18 to 20 s in my run.
- The worker's run at this same HEAD ended 0 (125 files, 1,589 tests), with `tsc` 0.

**What I infer, not proven by a run:** the time went to the cargo lock, not to the twin. I cannot say whether the new file's S8 (23.9 s in my run, own limit 600 s) adds to the crowding.

**Read from the worker's logs:**
- M5 red: S3 S4 S5 S6 S7 S9, as predicted.
- M6 red: U2.
- K1 red: S6 alone, with no stream found for T.
- R6 first pair: 9 passed, exit 0, both hashes match. B1g shows "not loaded" with row 2 missing, not the complete sentence.

## Check 6. Clause tables

**ADR-028's note: 0 untrue.**

| Paragraph | True | By |
|---|---|---|
| Trigger | yes | the record on main; both causes are true of BASE's `markTileComplete` and `clearTile` |
| Completeness | yes | `lostIds`, `isTilePartial`, `isTileComplete` |
| Protection | yes | `clearTile` passes the last plan's view, except the named tile, to `evictTile` |
| The latch | yes | `isTileCutShort` through `anyPartialInView`; M3 |
| What is left | yes | a tile let go is a candidate in the same plan; the two limits stated hold |
| Consequences | yes | the "not loaded" words, cleared through `emitResidencyStatus`; M8, S6, S10 |
| Reopen | yes | a condition; it promises nothing about the second fetch |

**Item 98, the three proposed sentences: 1 untrue.** The wording is the advisor's, not the human's. It is not in the diff yet, so it does not block this commit.

| Sentence | Finding |
|---|---|
| 1. The line does not say all are shown | **True.** `evictTile`, then `lostIds`, `isTilePartial`, `isFillComplete`; S1, S3, my model |
| 2. A later pan or zoom asks for that tile again | **Untrue as it stands, in both cases asked** (below) |
| 2, its clause on item 97 | True: the over-budget flag without headroom stops candidates |
| 3. Taken only in part, and the line then says so | **True.** Trim, then the over-budget flag, then the latch; K1. "Again" is loose: the tile need not have been taken in part before |

- **A tile still loading: sentence 2 is not true.** `onCameraChange` skips a tracked tile (`if (this.tileState.has(tileKey)) continue;`). It is asked for again only at a camera change after its stream has ended.
- **A view that needs more tiles than can be asked for at once: sentence 2 is not true.** `onCameraChange` sorts candidates by distance and cuts them at `capacity`; above `MAX_COVERING_TILES` the covering set itself is cut. The tile can be left out.

Words that would be true, for sentences 2 and 3:

> If the view still shows the area of the tile that lost it, the first pan or zoom after that tile has finished loading asks for it again, though not while the map has stopped asking for tiles (item 97). When the view needs more tiles than the app can wait for at once, the app keeps those nearest the centre of the view, so that tile may have to wait for a later pan or zoom. Near the budget that tile can then be taken only in part, and the status line then says that parts of the view are not drawn.

| Clause of my words | Code |
|---|---|
| the view still shows its area | candidates come from the covering tiles only |
| the first pan or zoom after it has finished loading | `tileState` no longer holds it, and `isTilePartial` makes it incomplete, so it is a candidate |
| not while the map has stopped asking | the over-budget flag without headroom |
| more tiles than the app can wait for; nearest the centre kept | the sort by distance and the cut at `capacity` |
| taken only in part, and the line says so | `ingestTileBatch` counts the whole batch and trims; flag; latch |

**Row L5's clause: true, 0 untrue.** The settled-complete and settled-partial branches both set `standingWithinBudgetComplete`, and the silent branch then sends one `candidate-fill-progress`. String 6 is `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`. Proof: M8, S6, S10.

**Other items and rows.** I read items 7, 39, 64, 68, 97, 101, 102 and rows K3, K7, L1, L2, L6, M7, M15, M16. None becomes untrue. Until the words commit, row L5 is incomplete, not false for the operator.

## Check 7. Amendment 1's three rows
All three are right, whole and harmless.

1. **The leadC recipe.** My own files, made by the amended recipe, gave the table's hashes.
2. **C4's second over-budget event.** `handleViewportChange` calls `emitResidencyStatus` at every plan, which sends `candidate-over-budget` each time while the flag stands. The form miscounted; there is no other cause.
3. **The OBSERVED lines.** They are the only added difference in the test files beyond section 4.2's list.

## Check 8. Sights 1 to 13
All clear.

- 1 to 3 (the record, form and evidence): commits, bounds and hashes as in checks 1 and 2.
- 4 to 7 (product, strings, protocol): the piece's lines only; no shown string; `protocol` is the same object.
- 8 to 10 (tests, caps, mutations): two cap values, no third; the red sets are as named.
- 11 (item 98 and row L5): not on the branch; held for the advisor.
- 12 and 13 (claims): no speed claim, and no "the false sentence is gone" or its like in any commit message or added line. Each commit carries one trailer and one sign-off.

**Section 9, item 6, the words for the pull request's body:** true. As a complete account of what is left I would add two facts, neither blocking:
- a filter changed while a load is finishing can still end under the complete sentence (item 68);
- a lost feature stays off the map until a pan or zoom after its tile has finished loading.

**Seams.** `isTileCutShort` has a product caller (`WorkingCanvas.tsx`, the latch). The end-to-end proof from the real shape is the new test file: real decode, ingest, set, canvas, manager and session.

## Check 9. The human's three rules of 2026-12-17
1. **Operations and buttons:** kept. The twin touches none.
2. **Controls and scrolling:** kept. The twin touches none.
3. **Tools and the map's movement:** kept. The camera is read, never written.

## Check 10. Posture
Posture (a) changes nothing: no file or rule that docs/09 governs is touched.
Posture (b) changes nothing: the data plane admits a consumer as before (ADR-019, ADR-020), under the same limits. A tile may be queried again through the same path.
Posture (c) changes nothing: the page calls the same commands, and `capabilities/` is untouched.

## Findings

**Blocking: none.**

**E1. Evidence, not blocking in my judgement; for the advisor.** The whole suite did not end 0 in my run (check 5).
- By its letter, section 5's stop 5 covers it: an existing test fails at the head, and no bound is raised.
- I do not block because the test and its inputs are untouched, no assertion failed, and the same HEAD was green for the worker.
- My run is no evidence that the suite is green. That rests on the worker's log alone.
- Proposed answer: the merge check cites a green run of this suite at the merge head, from product-ci-shell or one more run. The test's limit is not raised here.

**D1. Documentation, must be fixed before the merge.** The header of `D:/wt/twin1-1224/frontends/shell/src/residency/candidateArmSession.lostRows.test.tsx` misstates why the cap is 24.
- It says "so T's second fetch of 8 counts 12 on 12". Twelve is rows 2, 3 and 4, not 8.
- "where a second fetch of T must fit" leaves out S3, S5, S7 and S9, which need 24 for T's first batch.
- This is not the human's wording. It is a comment only, so the worker applies it with no re-gate.

Replace from "It is 24 where a second" to "which fits at 24." with:

> It is 24 where the scene tests a camera change and must not meet the budget: on this branch the budget check counts a whole batch on top of what is resident, rows it already holds included (limitation item 98), so T's first batch of 8 on 12 counts 20, and T's second fetch of rows 2, 3 and 4 counts 12 on 12, which fits at 24.

| Clause | Check |
|---|---|
| tests a camera change, must not meet the budget | the 24 is set in `runC1`, in the two other scenes that move the camera, and in S8's recovery; K0 turns S3 S5 S6 S7 S8 S9 red |
| counts a whole batch, held rows included | `ingestTileBatch` |
| 8 on 12 counts 20 | two rows of 4 vertices on rows 1, 2 and 5 |
| 12 on 12 fits at 24 | S6; K1 at 20 turns S6 alone red |

**D2. Documentation, for the advisor.** Item 98's second sentence is untrue in both cases asked (check 6, with words).

**Suggestions:** the two additions to the pull request's body (check 8).

**Note:** the verdict line asks for R6 "of 8"; the form's second pair has 7 cases, since B1 and B1g are skipped.

## For the advisor, in one place
1. E1: my whole-suite run ended 1 on a time limit in an untouched test. Does stop 5 apply, and is a green run at the merge head the answer?
2. Item 98: rule on my words for sentences 2 and 3.
3. Row L5's clause: true as proposed.
4. The two additions to the pull request's body.

## My scripts
In `D:/wt-data/twin1-bgate-1224/r/`. Too long to print, by name:

| Script | Bytes | sha256 |
|---|---|---|
| r-01-set.mjs | 1962 | aac88892508f294c7c3c19da401232e77bc3763776ee9730402cde9d2e470e11 |
| r-05-bounds.mjs | 8074 | 086a5348ad1a6b2670c83cd0b6e4bd91f78cf078be039f56e2fe3284ad3c5a25 |
| r-06-orders.mjs | 8801 | 24627d6be673cfdb96cfa92d00672395d45bd5913d72cead50a4302107a4db26 |
| r-07-probes.mjs | 2056 | 2af08f7b54d52c6be664c277ada736011f353363373375a5c8a02ccdae56ec68 |
| r-07-compare.mjs | 3143 | 66f6cbf9a30c5afd324bef9ab500c368b76cf15758e721cdbb25f57ca7856c6d |

r-01-lib.sh (1011, 4a5c835d10cfa8541b481dda39a6ab957680f0564481c953ec23959dc48998cd), whole:
```
# Shared by the run scripts. One vitest run of both test files; the failing set printed by r-01-set.mjs from vitest's own JSON report.
R=D:/wt-data/twin1-bgate-1224/r
G=D:/wt/twin1-1224
BASE=514f9e11f640ec9a53b3dcfa6528020263ee4bed
F=frontends/shell/src/canvas/tileResidentSet.ts
W=frontends/shell/src/canvas/WorkingCanvas.tsx
S=frontends/shell/src/residency/candidateArmSession.ts
L=frontends/shell/src/residency/candidateArmSession.lostRows.test.tsx
both() { # $1 = name of the run
  TMP=D:/wt-data/twin1-bgate-1224/tmp TEMP=D:/wt-data/twin1-bgate-1224/tmp npx vitest run src/canvas/tileResidentSet.test.ts src/residency/candidateArmSession.lostRows.test.tsx --reporter=json --outputFile="$R/r-out-$1.json" > "$R/r-out-$1.log" 2>&1
  echo "$1 vitest exit=$?"
  node "$R/r-01-set.mjs" "$1" "$R/r-out-$1.json"
}
clean() { # the tree equals HEAD
  git -C "$G" diff --exit-code HEAD > /dev/null; echo "$1 diff --exit-code HEAD = $?"
  n=$(git -C "$G" status --porcelain | wc -l); echo "$1 porcelain lines = $n"
}
```
r-04-mut.sh (1588, aedab577a587965b2a73e3ba6597422ddebf23817dfea020b6cb3f5bca189dbb), whole:
```
. D:/wt-data/twin1-bgate-1224/r/r-01-lib.sh
date -u
clean before
one() { # name, file, expected count, anchor text, sed expression
  c=$(grep -c -F "$4" "$G/$2"); echo "$1 anchor count=$c wanted=$3"
  if [ "$c" != "$3" ]; then echo "$1 NOT RUN: the anchor is not as expected"; return; fi
  sed -i "$5" "$G/$2"
  git -C "$G" diff HEAD -U0 -- "$2" | grep -E '^[-+][^-+]'
  both "$1"
  git -C D:/wt/twin1-1224 show HEAD:$2 > $G/$2
  clean "$1 restored"
}
one M1 $F 1 'this.tiles.get(t)?.lostIds.add(id);' 's/this\.tiles\.get(t)?\.lostIds\.add(id);/this.markTilePartial(t);/'
one M2 $W 1 'evictTile(tileKey, { has: (k: string) => k !== tileKey && inView.has(k) });' 's/evictTile(tileKey, { has: (k: string) => k !== tileKey && inView\.has(k) });/evictTile(tileKey);/'
one M3 $W 1 '(k) => tileSet.isTileCutShort(k),' 's/(k) => tileSet\.isTileCutShort(k),/(k) => tileSet.isTilePartial(k),/'
one M4 $F 1 'for (const id of entry.lostIds) if (!this.knownIds.has(id)) return true;' 's/for (const id of entry\.lostIds) if (!this\.knownIds\.has(id)) return true;/if (entry.lostIds.size > 0) return true;/'
one M7 $F 1 'if (lostIds.size > 0) for (const id of batch.ids) lostIds.delete(id);' 's/if (lostIds\.size > 0) for (const id of batch\.ids) lostIds\.delete(id);/for (const other of this.tiles.values()) for (const id of batch.ids) other.lostIds.delete(id);/'
one M8 $S 1 '      standingWithinBudgetComplete = true;' 's/^      standingWithinBudgetComplete = true;$/      standingWithinBudgetComplete = false;/'
one K0 $L 4 'cap.value = 24;' 's/cap\.value = 24;/cap.value = 19;/'
clean end
date -u
```
r-08-whole.sh (736, deac2847b373086b9fe261a77162863aca213de00ff68bb3345c729f89880890), whole:
```
. D:/wt-data/twin1-bgate-1224/r/r-01-lib.sh
date -u
clean before
TMP=D:/wt-data/twin1-bgate-1224/tmp TEMP=D:/wt-data/twin1-bgate-1224/tmp npx vitest run --reporter=json --outputFile="$R/r-out-whole.json" > $R/r-out-whole.log 2>&1
a=$?; echo "npx vitest run exit=$a"
node -e 'const j=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"));console.log("files",j.testResults.length,"tests",j.numTotalTests,"passed",j.numPassedTests,"failed",j.numFailedTests,"pending",j.numPendingTests,"todo",j.numTodoTests)' $R/r-out-whole.json
TMP=D:/wt-data/twin1-bgate-1224/tmp TEMP=D:/wt-data/twin1-bgate-1224/tmp npx tsc --noEmit > $R/r-out-tsc.log 2>&1
b=$?; echo "npx tsc --noEmit exit=$b"
clean after
date -u
[ $a -eq 0 ] && [ $b -eq 0 ]
```
Three short ones stay in the folder: r-02-r1.sh (513, caecdca35429eacb6a552a434604f11fbc59d3f1f2df3f4e51cc5e120c20e531), r-03-r2.sh (93, 0e56b53bbdb48fad25939302bb41cd26b59344a34c92fd6d38738caeee5a047a), r-07-r6.sh (759, 7329e6e66574d5b06182d377d0f0bacca191c7226c1e95170b9404c02bffb8b8).

## Files read
- **In `D:/wt/twin1-1224`:** the six changed files; `canvas/tileIngest.ts`, `streaming/tileViewportStreamManager.ts`, `residency/residencyStatus.ts`, `notices/noticeDeterminism.test.ts`; by search `streaming/adapterWs.ts`, `canvas/decodeBatch.ts`, `tileGridConstants.ts` and the workflow files.
- **In `D:/wt/read-v02-514f9e11`:** ADR-028's earlier notes; the items and rows named in check 6.
- **In `D:/wt/read-main-1341f694`:** the twin's form with Amendment 1; the piece's form; rulings ADV-2026-12-24-21, -27 and -30; both worker reports; the first 14,000 bytes of each of the two form-gate reports, not their ends; the two-leads probe report.
- **The worker's logs** under `D:/wt-data/twin1-build-1224`.

**One slip of mine:** the call that printed my scripts for this report began with a `cd` into my own folder, outside a hold line. It only read files there.

## Floor and final state
- Start: `/c above floor`, `/d above floor`, exit 0. The same two lines stood in each of the five holds, and at the end, exit 0.
- All five holds were released. Nothing of mine still runs.
- Final: HEAD 3f61158eeb835db821d16206af1f80a1315cf0b2; `status --porcelain` empty; `diff --exit-code HEAD` exit 0.

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as it arrived, (21629 bytes, sha256 842a84de1c1e2fb5c1b74a6dd9be787d705cc26c518e83c5f9d3914e5971e119). Finding E1, the whole-suite run that ended 1 on the time limit of one untouched test, went to the advisor before any second run of that suite. No word of the twin changes by this record: the words for item 98 and for the test file's header are proposals, and the architect's gate gives others for the same places.*
