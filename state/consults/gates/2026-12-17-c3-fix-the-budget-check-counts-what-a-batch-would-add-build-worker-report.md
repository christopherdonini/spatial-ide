C-3 FIX: PUBLISHED 7b763cfd88be997cf8720d5a9c244c259ac0076f; base 9f33157d488451848276787c70d23fa52d7b5e86; first commit 853c53a0d655c5b7023261d49a71e296d1b0cb21; +364/-23 over 4 files; R2 as predicted; R1 as predicted; R3 exit 0; mutations as predicted; vitest exit 0; tsc exit 0; cites exit 0; mutation check exit 0; test claims exit 0

(Numstat from the base to the head per file: tileIngest.test.ts 112/1, tileIngest.ts 41/22, tileResidentSet.ts 5/0, candidateArmSession.realIngest.test.tsx 206/0.)

**Base check** (from D:/wt/c3fix, base = M = 9f33157d488451848276787c70d23fa52d7b5e86; E-1 merge 631693f7... is an ancestor of origin/main, rc=0): form's first command rc=0, second command rc=0. Porcelain empty after the tree (npm ci in bundle-viewer rc=0, npm ci in shell rc=0, npm run build rc=0; logs w-01..w-03).

**Facts F1-F10 (base, by symbol):** all confirmed by reading. ingestTileBatch counts batch.totalVertices (F1); TileResidentSet.knownIds/idOwner private, addBatch drop/suppressor/markTileResidentEmpty/ring-length add (F2); planTileEviction (F3); evictTile cascade (F4); trimBatchToVertexBudget (F5); the session symbols F6/F10 (ingestAndMaybeEstablishFrame, tileGenerationUntrimmed, untiled sink, manager.setOverBudget); F7 by code of the first-look terminal; F8 WorkingCanvas.wiring.test.tsx real mount with FakeDeck; F9 seam mark present at base. I read F6/F7/F10 only in the parts the test drives; I did not re-read handleViewportChange's body in full.

**Changed code (numstat vs §7):** tileIngest.ts 63 (<=70), tileResidentSet.ts 5 (<=15), tileIngest.test.ts 113 (<=129), realIngest test 206 (>200 by 6), total 387 (<=414). Class 8 (budget overrun, §7 not edited): candidateArmSession.realIngest.test.tsx 206 against 200. Product change: ownerOf(id) accessor; ingestTileBatch one pass computing incomingNew and heldByOwner, plan fed incomingNew / net tileVertices / filtered resident keys, verdict recomputed on unowned rows after eviction, trim called with isHeld; local helper vertexCountOfRow (a refactor of the trim's inner loop; same arithmetic); trimBatchToVertexBudget gained optional isHeld, with separate cost and totalVertices (Amendment 1 item 17); doc comment per §2.5 as amended (items 10-12) and the overBudget field doc. Full hunks: `git -C D:/wt/c3fix diff 9f33157d488451848276787c70d23fa52d7b5e86 HEAD` (not pasted whole for length; test-file excerpt above shows the seam edit: mark removed, mark-removed line added, M1 RECORDED line, OBSERVED line).

**R2** (log w-07-r2.log, 10:20:25 to 10:20:40 UTC, rc=1; 6 failed | 25 passed): exactly as predicted:
- seam: "no tile is let go while the distinct data fits: expected [ '9:9' ] to deeply equal []"
- 2b: "ids 6 to 9 fit the 400 vertices left and are admitted: expected +0 to be 4"
- 2c: "no tile is let go: the rows are held, so nothing is added: expected [ '9:9' ] to deeply equal []"
- N2: "only the tile that frees something is let go; ...: expected [ '9:9', '5:5' ] to deeply equal [ '5:5' ]"
- R: "ids 1 to 4 are held by this tile and cost nothing; ids 5 and 6 fit: expected true to be false"
- session: "no candidate-over-budget status is sent over the whole run: expected [ { …(5) }, { …(5) }, { …(5) } ] to deeply equal []" (third assertion; first two held).

**R1** (log w-09-r1.log, 10:21:22 to 10:21:26 GMT, vitest status 1; tileIngest.test.ts only; 1 failed | 25 passed): only the seam test, "Error: Expect test to fail". sha256 before b8a932d6c8928f7c39e032c77444bab07348a892ab2435579a902f3ad5c8e8c1; base text 83191c7c124147b82d54ffc60ff674b7520f2b959928d82986cf50f030696bf8; after b8a932d6...8c1 RESTORED-OK.

**R3** run 1 (w-11-r3.log, 10:21:47 to 10:21:53, rc=0): 2 files, 31 tests passed. R3 run 2 after the observed lines (w-20-r3b.log, 10:25:47 to 10:25:53, rc=0): 31 passed. Session test tile queries: 140 issued, 64 received the row (from a throwaway probe copy, w-18-probe.log, run at head; the probe file was deleted, never staged) — equals the form's reading, no deviation.

**Mutations** (script w-12-mutate.mjs; each tileIngest.ts sha256 before = after = 808bde15e11aedb88451400a4688f0cd9e1946a17040a2cbce4a84d9391a1e95, RESTORED-OK; post-run `git diff --exit-code HEAD -- tileIngest.ts` rc=0 printed after M1 and M3; for M2 that foreground output was lost in a call-order slip, rc=0 shown on a later check, and the script's own sha check is OK):
- M1 (w-12-m1.log, 10:22:03-10:22:09): 5 failed: seam ("the batch is not over budget while the distinct data fits: expected true to be false"), 2c ("expected [ '9:9' ] to deeply equal []"), N2 ("the one new row fits once 5:5 is gone: expected true to be false"), R ("ids 1 to 4 are held...: expected true to be false"), session (the no-over-budget assertion). 2b passed. As predicted.
- M2 (w-13-m2.log, 10:22:19-10:22:25): 1 failed: 2b "expected +0 to be 4". As predicted.
- M3 (w-14-m3.log, 10:22:32-10:22:38): 1 failed: N2 "expected [ '9:9' ] to deeply equal [ '5:5' ]". As predicted.

**Whole shell** (w-15-vitest-all.log, 10:22:50-10:24:24, rc=0): 142 files passed, 1776 passed | 1 expected fail (1777) (the one expected-fail is not from this piece; the seam mark is off). tsc --noEmit (w-16-tsc.log, 10:24:32-10:24:44, rc=0).

**Checks at the second commit:** verify-cites PASS rc=0 (w-22); verify-mutation --base 9f33157d... --head HEAD PASS "all 6 new test(s) have a recorded mutation naming them" rc=0 (a self-check of the names, not an observation); verify-test-claims PASS rc=0 (w-24).

**Publish:** pushed once; `git ls-remote origin refs/heads/cut/c3-fix-...` = 7b763cfd88be997cf8720d5a9c244c259ac0076f. Porcelain after: empty. df (MB free): D: 188399 at start, 187839 at end; C: 98106 at start, 98085 at end (floors 30720 / 35840 held). No PR opened.

**Mutation record lines:** seam, 2b, 2c, N2 (M1 and M3), R and session each carry a RECORDED MUTATION line and OBSERVED AT lines naming 853c53a0d655c5b7023261d49a71e296d1b0cb21 with vitest's message byte-copied from the logs (mutation label added in the form "(mutation Mx)").

**Files read:** the form; tileIngest.ts, tileResidentSet.ts; tileIngest.test.ts; WorkingCanvas.wiring.test.tsx; candidateArmSession.refillKeepsView.test.ts; parts of candidateArmSession.ts, tileViewportStreamManager.ts, testUtils/attributeBatchIpc.ts, tileGrid.ts, limits grep, verify-mutation.mjs grep; the run logs in w.

**Paths needed and not given:** none.

**Departures from brief/form:** (1) class 8 overrun, session test 206 vs 200 (§7 not edited; the record line is the custodian's). (2) In two hold calls (R2, R1) a `cat > script <<EOF` ran in the same Bash call before the hold command, though the hold line itself had none; later runs used the files. (3) The seam test got one added history line ("The mark was removed by the C-3 fix piece...") per §4.2; its existing lines are unchanged. (4) The session test's mount uses FakeDeck without recording props (the wiring test's recording is not needed). (5) M2's restore-check output was lost to a call-order slip (see above); the restore is proven by the script's sha256 and a later rc=0 check. (6) Placeholders for the OBSERVED lines were token strings, replaced by script. No fact failed; no invalidator, stop on strings, or 450 stop was met; no block-on-sight item was met by my own work (the C-3 "fails" marks in other files of the shell are untouched).

REPORT PATH: state/consults/gates/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-build-worker-report.md

No call was refused.
