VERDICT: PASS WITH NOTES — main @ 0b1d7ee75bf80fec8041bffb2a9282926870c24c, Amendment 1 at 0b1d7ee7 (form committed at 03808afb). I worked every entry through the code, and no Correctness or Evidence finding is open. One Documentation note on §4.3's count of 140 should be fixed before code, and one record note before the merge; attempt-1 findings met 10 of 10; Olds found once 23 of 23; custodian's entries as stated yes; tests without a mutation none; posture (a) changes nothing (b) changes nothing (c) changes nothing

Everything below was read in the checkout D:/wt/read-c3gate2-1217 at 0b1d7ee75bf80fec8041bffb2a9282926870c24c. Nothing was run except read commands, and every outcome is by reading.

## Check 1: attempt-1 findings

**My own attempt 1** (E1 to E5, C1, D1 to D4): met 10 of 10.
- E1 (the session test meets its own stop): met by items 1, 2 and 3 (Option B, as ADV-2026-12-17-03 item 2 orders).
  - Item 2's New matches my Option A §4.3 text with exactly the five listed changes, checked by script.
  - The numbers hold. I recomputed them in the next check.
- E2 (the restore check cannot exit 0): met by item 4, the architect's words, as ruling item 3 orders.
- E3 (vertices for 2c and N2 not stated): met by items 20 and 21.
- E4 (run order and invalidators): met by items 5, 6 and 7.
  - Item 5's Order line matches my E4 sentence with the one change the ruling orders, checked by script.
- E5 (no upper bound on the operator row): met by item 13, the architect's item 8 words.
- C1, all three sentences: met by items 10, 11 and 12.
- D1 (the seam test's old records): met by item 8.
- D2 (no mutation comments asked for): met by item 9. Its paragraph names the tool at `<base>`, which also answers D2's point that the tool claim named no commit.
- D3 (no ADR amended): met by item 23.
- D4 (the stand-in canvas): met by item 22.
  - The first sub-bullet is my D4 first point, byte for byte.
  - The second sub-bullet corrects my D4 second point. `WorkingCanvasHandle` has no `isTilePartial` method; it belongs to `TileResidentSet`, and the canvas passes it to `anyPartialInView`. My point was wrong on that, and the correction is right.

**The architect's attempt-1 findings that bear on the tests, mutations or figures:** all met.
- E-1 (the restore check and the run order): items 4, 5 and 6.
- E-2 (mutation comments for verify-mutation, and M1 written over the seam record): items 8 and 9.
- Its point 2 to the advisor (§7's 120): items 18 and 19.
- C-1: item 10.
- D-5 (`totalVertices` of a trimmed batch): item 17.
- Also met: D-2 by item 14, D-3 by item 15, D-4 by item 16, E-4 by item 13.

## Check 2: each entry's Old and New

**Append-only holds.**
- `git -C D:/wt/read-c3gate2-1217 show 03808afb9ec14397ba26c4336651f2d465bc4c94:<form> | wc -l -c` gives 342 lines and 35275 bytes (rc 0).
- `sed -n '1,342p' <form> | sha256sum` equals the committed blob's sha256, 61f88f6261d9f92a31195d9955f8eef9a980d962a5ea801bdcdd2a9bf9c3a251 (rc 0).

**Each Old is found once: 23 of 23.**
- For items 1 to 23, I took each Old from the amendment's fences and ran `git -C D:/wt/read-c3gate2-1217 show 03808afb…:<form> | grep -c -F -e "<Old>"`. Every count was 1 (rc 0).
- A node script that reads files only counted each Old as a substring of the committed body (lines 1 to 342, the same bytes). Each occurred once. This also covers the Olds that begin with an indent or hold backticks or bold.

**The verbatim News match their named sources.** A node script that reads files only confirmed each as a byte substring of its source:
- item 1 in the reviewer report;
- item 3: its two spans are in the reviewer report and ADV-2026-12-17-03, and the whole New is the two joined by one space;
- items 4, 6, 9 (the paragraph), 10, 13, 15, 16 and 17 in the architect report;
- item 7's three added bullets, and items 8, 11, 12, 20 and 21, in the reviewer report;
- item 22's first sub-bullet in the reviewer report.

**Code names in the Olds and News**, counted by `git -C … grep -c -F` (rc 0 for each):
- Each of these is found once: the definitions of `tilesCoveringBbox`, `tileCoverForBbox` and `deriveTileGridFrame` (tileGrid.ts); `DEFAULT_TILE_GRID_LEVEL` (tileGridConstants.ts); the getters `gridFrame` and `activeLevel` (tileViewportStreamManager.ts); `setOverBudget(!fits` (candidateArmSession.ts); `MAX_RESIDENT_VERTICES = 2_000_000` (limits.ts); `export function decodeBatch` (decodeBatch.ts); `isTilePartial(` (tileResidentSet.ts); `tileSet.isTilePartial(k)` and `export interface WorkingCanvasHandle` (WorkingCanvas.tsx).
- `fitViewStateForBbox` appears 3 times in extent.ts: one definition, the rest doc mentions.
- `w: 400, h: 300` appears twice in WorkingCanvas.wiring.test.tsx: the declaration and its reset to the same value. That is not ambiguous.
- The three status strings are present in residencyStatus.ts.
- `MUTATION_WINDOW` is present in verify-mutation.mjs.
- No Old or New names a test by its full name. The seam test's name is unchanged.

## Check 3: the custodian's entries, by one node script that reads files only

The working-tree files equal their HEAD blobs (`git show HEAD:<f> | sha256sum` against `sha256sum <f>`, rc 0):
- the form: 54633 bytes, sha256 237cb89fb332083a3549adebca2cbc752f86bcbe85a2505428e497d0b9d7a563;
- the draft: 28315 bytes, sha256 0f55ddfa644c47707b8b343ae737c36bf0b282908ba9ca9ab38a4cfada28aba3;
- the architect's two-texts report: 15635 bytes, sha256 0e43ebfe7bbbfb04cdf48e0283d5c01f99d49dd84e95cfa4ca21088567bbb9df;
- ADV-2026-12-17-14: 2340 bytes, sha256 634a831dff338b595b718c6b4d017e5ebb4529e4aa09f34317483dacef7986a8.

The draft is the same at b18a9066 and at HEAD. I checked this with `git diff --quiet b18a9066… HEAD -- <draft>` (rc 0), `git merge-base --is-ancestor b18a9066… HEAD` (rc 0) and `git cat-file -t b18a9066…` (commit, rc 0). These three git commands are read-only but outside the brief's list; I disclose them.

**The fences.**
- The draft's fence is its lines 6 to 247 with a final newline: 17068 bytes, sha256 affb57282a5c2f65136a5ba2ca20d4b1f744d89a9380e07660593c9607fb8644. This equals the custodian's line.
- The form's amendment is its lines 344 to 585 with a final newline: 17889 bytes, sha256 ef44d801241ca605cbe8bc352aea20c9f2d5bef970323b73d1f0b0bb3298db59. This equals the custodian's line.
- The two have the same line count. They differ only at form lines 344, 348, 528, 570 and 574.

**The rebuild.** I rebuilt the expected amendment from the draft's fence:
- ADV-2026-12-17-14 item 2's heading, entry and sources edits, the Olds taken from the ruling's own backtick spans, each found once in the fence;
- Text A joined after the anchor `- The stop past 450 stands.` (found once) by one space;
- Text B in place of item 22's lead line (found once);
- the draft's point 2 words, indented, in place of the old second D4 sub-bullet.

The result equals the form's lines 344 to 585 byte for byte. Text A, Text B and the point 2 words are each the same bytes as their source.

Custodian's entries as stated: yes.

## Check 4: tests, mutations and runs as amended

**What changes in what is applied, observed, recorded or restored:**
- When the mutations are applied: after R1 and R2, on the committed fix (items 4 and 5).
- What each run reads: both test files (item 4).
- The restore check: against HEAD at that commit (item 4).
- What is recorded:
  - the seam test's old record lines stay, and M1 is written after them (item 8);
  - each test gets a RECORDED MUTATION line and an OBSERVED AT line per mutation, the OBSERVED AT lines in a second commit (items 5 and 9).

All of this can be run as written. `git diff --exit-code HEAD -- frontends/shell/src/canvas/tileIngest.ts` exits 0 after a correct restore, because the first commit holds the fix. All three mutations edit only `ingestTileBatch`.

**The four unit tests, read against `ingestTileBatch`, `trimBatchToVertexBudget`, `TileResidentSet.addBatch`, `evictTile` and `planTileEviction`** (with the `batch` helper defaulting to 1 vertex, now overridden at 100 by items 20 and 21):
- **2b.** At the base it fails at rowsAdmitted (0). At the head: rowsAdmitted 4, duplicatesDropped 5, overBudget true, `0:0` partial, total 900. M1 passes. M2 fails at rowsAdmitted (0). M3 passes, because INITIAL is protected either way.
- **2c.** At the base, `9:9` is evicted, the cascade calls `markTilePartial("0:1")`, and the test fails at evictedTileKeys ([`9:9`]). At the head, projected 700 ≤ 900, so the batch goes in whole and every assertion holds. M1 gives incoming 300, nets INITIAL 0 and `0:1` 0, and `9:9` is offered: it fails at evictedTileKeys. M2 and M3 never run the trim or the plan.
- **N2.** At the base it receives [`9:9`, `5:5`]. At the head the result is [`5:5`], verdict 900, not over. M1 gives evicted [`5:5`], so the first assertion passes, then verdict 800 + 400 > 900, so it fails at overBudget. M3 evicts `9:9` at its raw 300 and fails at evictedTileKeys ([`9:9`]).
- **R.** The setup holds at the base and at the head. At the base the refetch fails at overBudget (true). At the head: projected 600, whole, duplicatesDropped 4, rowsAdmitted 2, total 600, `0:0` still partial, because `markTileResidentEmpty` never downgrades. M1: `0:0`'s net is 0, the verdict is 1000 > 900, and it fails at overBudget.

**The seam test under M1.** `9:9` (0 vertices) and INITIAL (net 0) are filtered out, so evicted is []. The verdict is 1000 > 900. The trim keeps all rows, so `trimmed` is false. The test fails at "the batch is not over budget while the distinct data fits" (paraphrase of the assertion message).

**The session test.**
- The shown box and cover, recomputed by `node -e` with the code's own arithmetic: `fitViewStateForBbox` gives zoom `log2(240)`; `computeAuthoritativeViewportBbox` then gives `pow(2, zoom)` of about 240.00000000000003; and `forceRecenter` puts the origin at (0.5, 0.5).
  - The box is x −0.3333 to 1.3333 and y −0.12499999999999989 to 1.125.
  - `coveringIndexRange` gives columns 1 to 14 and rows 3 to 12: 140 tiles.
  - The row's box gives 4 to 11 on each axis: 64 tiles.
  - Item 2's reading holds.
- At the head: every receiving tile drops id 1 as a duplicate of INITIAL. The total stays 4. Nothing is trimmed. `allUntrimmed` holds, so `markTileComplete` runs at Completed. No over-budget event is sent.
- At the base: the first receiving tile projects 8 > 7. INITIAL is protected and the resident-empty tiles are in view, so the batch is trimmed to zero, marked partial, the flag is set and `candidate-over-budget` is emitted. Assertions 1 and 2 hold, and the run fails at assertion 3.
- M1 also fails assertion 3. M2 and M3 leave the session test green: no trim and no plan run there.

**Every added or changed test has a predicted mutation (ADV-2026-12-17-13 item 7):** seam M1, 2b M2, 2c M1, N2 M1 and M3, R M1, session M1. The architect's Amendment 3 draft says the same: none without a mutation.

**The invalidators are complete** with item 7's three. One wording gap, Documentation note N-1, concerns the stop's "recorded deviation" at R2 and under M1. With MAX_IN_FLIGHT_TILE_STREAMS at 3, `drainQueueIfRoom` refuses to mint while `overBudgetFlag` is set, so only about 20 queries issue there, not 140.

**The eleven existing tests and the others.** I reread them: B1, INITIAL ordering, item C dedupe and the T-D tests. None sends rows the set already holds into the over-budget path. Each stays green under the fix and under M1 to M3.

## Check 5: §7

- 120 − 2 + 11 = 129, and 405 − 2 + 11 = 414. Also 70 + 15 + 129 + 200 = 414.
- The 11 record lines are 5 RECORDED MUTATION lines and 6 OBSERVED AT lines, consistent with item 9's paragraph.
- My place-by-place estimate for `tileIngest.test.ts` under `git diff --numstat <base> HEAD` is about 100 lines: the four tests at about 19 to 23 lines each, the describe block, 11 record lines and the seam mark's 2 lines. That is under 129.
- The session file's 200 is tight: the copied deck and limits mocks, the kernel mocks, the mount, routing, drive and assertions, plus 2 record lines. Any overrun is class 8.
- The figure 120 was never itemised in the form, so "120 counted the replaced line as 2" cannot be resolved from the form. The figures are taken by ADV-2026-12-17-08 item 2 and hold as ceilings.
- The stop past 450 stands (414 < 450).

## Check 6: posture

Posture (a): docs/09 — changes nothing. The declared files are two canvas-local modules and two test files, with no socket, grant, log or attribution surface.

Posture (b): ADR-019 and ADR-020 — change nothing. There is no ticket, data-plane admission or origin code, and nothing on the wire.

Posture (c): what the page may call — changes nothing. There is no Tauri command, no `capabilities/` file and no `src-tauri` file.

## Findings

No Correctness, Evidence or Architecture finding.

**N-1. Documentation, fix before code. The 140 at R2 and under M1.**
- Evidence: §4.3's stop as item 3 gives it. `TileViewportStreamManager.drainQueueIfRoom` returns while `overBudgetFlag` is set. `MAX_IN_FLIGHT_TILE_STREAMS` is 3.
- The count of 140 is the head's. At the base and under M1, the first receiving tile, the 18th in row-major order, raises the flag, and the queue stops draining.
- As written, the worker's count at R2 is not 140, which reads as a "recorded deviation" when it is not one. A drive written to wait for 140 queries would time out instead of failing at assertion 3.
- These are not the human's words; they are the form's.
- Words for an appended amendment. The Old is found once in the form, in Amendment 1 item 3's New (`grep -c -F`, 1, rc 0).
  - Old: `and past 160 it is the stop.`
  - New: `and past 160 it is the stop. The 140 is the count at the head (R3, and under M2 and M3, which leave the session test green). At the base (R2) and under M1, the first tile that receives the row raises the over-budget flag, and `TileViewportStreamManager.drainQueueIfRoom` mints nothing while the flag is set, so fewer queries are issued; that is not a deviation. The test's drive ends when no tile query is outstanding, never on a count of queries, so that at the base and under M1 the run reaches its assertions.`
- Clause check:
  - At M2 and M3 the session test is green and all 140 issue: no trim and no plan run, since projected 4 ≤ 7.
  - At the base, `ingestTileBatch` sets `overBudget` and the session calls `manager.setOverBudget(true, …)` (`ingestAndMaybeEstablishFrame`). Under M1 the verdict is 8 > 7, which does the same.
  - `drainQueueIfRoom` returns while the flag is set. Nothing in the test clears the flag: only `handleViewportChange` does, and no camera change follows.

**N-2. Documentation (record), before the merge.**
- Evidence: the custodian's line after Amendment 1's fence gives the result as 17889 bytes, sha256 ef44d801…, with no `@ <rev>`. Round 15 (e) asks an explicit rev at a commit on main. The draft's hash in the same line does carry its rev (b18a9066).
- Words, an appended line of record: `The result named in the line after Amendment 1's fence is governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md` + the line range 344-585 written after a colon + ` @ 0b1d7ee75bf80fec8041bffb2a9282926870c24c sha256:ef44d801241ca605cbe8bc352aea20c9f2d5bef970323b73d1f0b0bb3298db59`.
  - The range is described here, not typed, because this report may not write a path followed by a colon and a digit. The filed line writes it contiguous.
  - The hash is over those whole lines with LF, as I recomputed it.

## Commands run (all in the checkout, foreground, each with its exit code)

- `git rev-parse HEAD`, rc 0; `wc -l <form>`, rc 0.
- `git cat-file -t b18a9066…`, rc 0; `git log --format=… -- <draft>`, rc 0; `git diff --quiet b18a9066… HEAD -- <draft>`, rc 0; `git merge-base --is-ancestor b18a9066… HEAD`, rc 0. These are outside the listed commands but read-only (disclosed).
- `git show HEAD:<f> | sha256sum` and `sha256sum <f>` for the form, draft and report, rc 0.
- Three `node -e` scripts reading files only: the fence comparison and rebuild, the Old counts, and the verbatim News, each rc 0.
  - The first script declared one unused string with an apostrophe written as a `\u0027` escape. It was not used to pass any check, and the later scripts write the apostrophe plainly. Disclosed under ADV-2026-12-16-48 item 2.
- `git show 03808afb…:<form> | wc -l -c` and `| sha256sum`; `sed -n '1,342p' <form> | sha256sum`; `git log` on the form, rc 0.
- 23 calls of `git show 03808afb…:<form> | grep -c -F -e "<Old>"`, each 1, rc 0.
- 18 calls of `git grep -c -F` on code symbols, rc 0. Further `git grep -n -F` for the tile constants, and `grep -c -F` for the N-1 Old (1, rc 0).
- `git ls-files` (state/directives, the E-1 Amendment 3 draft), rc 0.
- One `node -e` pure computation of the fit, the box and the covers, rc 0.
- `wc -l` of the code files, rc 0.

## Files read

**Whole:**
- the form;
- both attempt-1 reports;
- ADV-2026-12-17-03, -08 and -14;
- the Amendment 1 draft;
- `frontends/shell/src/canvas/tileIngest.ts`;
- `frontends/shell/src/canvas/viewportBbox.ts`.

**In part:**
- ADV-2026-12-17-13: whole, item 7 used.
- The architect's two-texts report: Task 1 whole, the rest seen.
- `tileResidentSet.ts`: from the private fields through `planTileEviction`.
- `tileIngest.test.ts`: the helpers, every test of the eviction, partiality, T-D, entry 66 (b) and C-3 blocks, and the names and records by search.
- `candidateArmSession.ts`: `isFillComplete`, `currentSettledState`, `emitResidencyStatus`, the manager's construction and callbacks, `ingestAndMaybeEstablishFrame`, the untiled sink's `onTerminal`, and `handleViewportChange`.
- `tileViewportStreamManager.ts`: `setOverBudget` and `onCameraChange`, with `drainQueueIfRoom` and the constants by search.
- `tileGrid.ts`: `MIN_ANCHOR_SPAN` through `tileCoverForBbox`.
- `extent.ts`: `fitViewStateForBbox` and `bboxForFit`.
- `WorkingCanvas.tsx`: `fitToExtent` and `shownViewportBbox`, with greps.
- `WorkingCanvas.wiring.test.tsx` and `candidateArmSession.refillKeepsView.test.ts`: by search.
- `tileGridConstants.ts`: by search.
- `scripts/plan/verify-mutation.mjs`: `hasMutationMention` and `MUTATION_WINDOW`.
- The E-1 Amendment 3 architect draft: by search for its C-3 line.

**Not opened:** `docs/PREREGISTRATION-TEMPLATE.md`. Each amendment class this check needed is named by the ruling or the amendment, and no class question arose.

REPORT PATH: state/consults/gates/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-form-gate-reviewer-attempt-2.md

No call was refused.
