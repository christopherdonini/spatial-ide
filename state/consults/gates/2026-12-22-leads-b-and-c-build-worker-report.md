LOST ROWS BUILD: STOPPED at step 9: an earlier coordinator message told me to start nothing new and change nothing, so verify-test-claims, the publish (step 10) and the final floor check (step 11) were NOT run; head bed07fd1f286ae8adca07930bd3ce436e4f50d53 is committed locally and NOT pushed; base b5c0c7c9d; commits 3; files 6 (5 product/test + ADR); lines 716 of 744 (five files; the ADR's 18 not counted); code lines of candidateArmSession.ts changed 1 (one removed, one added); R1 red set as predicted yes; unit tests green yes; walk orders 34; mutations red as named 8 of 8; note bytes equal yes; note clauses untrue 0; tsc exit 0; verify-mutation exit 0; cites exit 0; quotes exit 0; test-claims exit NOT RUN

State at HEAD bed07fd1f; worktree D:/wt/bc-repair-1222 clean; no fetch, merge or rebase. Nothing was run for this report.

## Commits (base b5c0c7c9d)
1. f9c9b747b85d001e3b693c47b2ceff1b1ecb18ee "fix: shell: a tile that loses a row while its stream runs does not read complete (a-streaming-tile-that-loses-rows-still-reads-complete)"
2. ba9dd93fa7eddb49e42271cc2178b45ddf6f9e69 "docs: shell: the recorded mutations of the lost-rows tests" (comments only)
3. bed07fd1f286ae8adca07930bd3ce436e4f50d53 "docs: ADR-028: the appended note on a row lost with its owner (ADV-2026-12-22-33)"

Numstat (three-dot) against section 7 bounds: tileResidentSet.ts 21/7 = 28 (<=70); WorkingCanvas.tsx 10/6 = 16 (<=40); candidateArmSession.ts 4/4 = 8 (<=24); tileResidentSet.test.ts 51/0 = 51 (<=90); candidateArmSession.lostRows.test.tsx (new) 613/0 = 613 (row 520, over by 93, class 8, no stop); five files 716 (<=744); ADR-028 18/0 not counted. Section 7 not edited.

## Product change by symbol
- tileResidentSet.ts: new field TileEntry.lostIds: Set<bigint>; markTileResidentEmpty creates entries with an empty lostIds; isTileComplete = tiles.has && !isTilePartial; isTilePartial true for the partial mark or while a lost id is not in knownIds; new isTileCutShort (partial mark alone); addBatch deletes the batch's ids from the tile's own lostIds; evictTile's protected-suppressor branch does lostIds.add(id) in place of markTilePartial; markTileComplete doc only (it clears the partial mark alone).
- WorkingCanvas.tsx: clearTile calls evictTile with protect predicate k !== tileKey && inView.has(k), inView = currentViewportTileKeysRef.current (signature unchanged); the over-budget latch passes (k) => tileSet.isTileCutShort(k) to anyPartialInView; comments.
- candidateArmSession.ts: one code line in emitResidencyStatus, the settled-partial branch sets standingWithinBudgetComplete = true (was false); three comment edits.
- Tests: tileResidentSet.test.ts new describe with U1, U2, U3; candidateArmSession.lostRows.test.tsx new with S1..S10 (S8 = walk: 34 orders, at most two small camera changes, each order on a fresh mount). Commit 2 adds, above each of the 13 tests, a RECORDED MUTATION line and an OBSERVED AT f9c9b747b line.
- ADR-028: appended an empty line, the 3414-byte note and a LF; the old 48481 bytes are the new file's beginning; the fence's sha256 09e171f8db7d1982cffa282d940c18db0f244faa476bbfdd961afce49b3b8d31 was checked by script before writing. ADV-33 is not in my worktree's tree; I took the fence from my copy D:/wt-data/bc-repair-1222/in/adv-33.md.

## Runs (logs in D:/wt-data/bc-repair-1222/w; heavy runs under shared holds, hold output m-01..m-07-hold.txt, none exited 96-99)
- R1, base: `npx vitest run` on the two new test files; exit 1; w-02-r1.log; 12 failed, 49 passed (61); log about 700 KB.
- R2, head, same two files; exit 0; w-06-r2.log; 2 files, 61 tests passed; S8 passed all 34 orders.
- R4, before commit 1: full `npx vitest run` exit 0 (w-07-r4-vitest.log): 145 files passed; 1802 passed, 1 expected fail (1803, pre-existing); `npx tsc --noEmit` exit 0 (w-08-r4-tsc.log).
- Head: full `npx vitest run` exit 0 (w-17-head-vitest.log): Test Files 145 passed (145); Tests 1802 passed, 1 expected fail (1803); `npx tsc --noEmit` exit 0 (w-18-head-tsc.log).
- Changed-code script (w-19-codelines.mjs): non-comment changed lines of candidateArmSession.ts: 2 (-/+ standingWithinBudgetComplete = false; to = true;).
- verify-mutation (node scripts/plan/verify-mutation.mjs --base b5c0c7c9dab386e415b81835494516b2bfee50f4 --head HEAD) exit 0, w-20: "verify:mutation PASS - all 13 new test(s) have a recorded mutation naming them." A heuristic on names and comments, not an observation.
- verify-cites exit 0, w-21: "PASS - every rooted (in-tree) path:line reference across 6297 file(s) resolves. (338 loose reference(s) advised above.)" The loose ones are in state/drafts, none mine.
- verify-quotes exit 0, w-22: "PASS - 486 checked, 454 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 990 ruling cites resolved, 0 ruling-cite errors."
- verify-test-claims: NOT RUN.
- The brief's step list names R1 to R4 only (R3 = the mutations); there is no R5 in it and none was run.
Verify scripts ran from the worktree root, foreground, timeout 600000; the first two were moved to the background by the tool after 180 s, and I waited for their notices.

## R1 on the base
Failing set is exactly U1, U2, U3, S1, S2, S3, S5, S6, S7, S8, S9, S10; S4 passes; as predicted.
- U1: "T lost row 2 with A, and the clean end of its stream does not make it complete: expected true to be false"
- U2: TypeError: set.isTileCutShort is not a function
- U3: "T lost row 2 and nothing has brought it back: expected true to be false"
- S1 (B1): "the status line says some areas were not loaded: expected 'Showing all features in view. 3 featu...' to be 'Filling has finished for this view - ...'"; S2 (B2) same words, 3 features; S3 (C1) same words, 2 features
- S5 (C3): "row 3 is resident at once, after the camera change: expected [ 1 ] to include 3"
- S6 (C4): the words, 2 features, at its first status words
- S7 (finished tile): "row 3 is resident: expected [ 1 ] to include 3"
- S8 (walk): "order [a1 a2 t1 M t2 t3] after t3: the complete sentence shows with rows missing: expected [ 2 ] to deeply equal []"
- S9 (pan back): "the status line says the view is complete: expected 'Filling has finished for this view - ...' to match /^Showing all features in view.../"
- S10: "the status line shows nothing while T is fetched: expected 'Filling has finished...' to be '(the status line shows nothing)'"

## Mutations (R3), applied at f9c9b747b, each reverted by git checkout, status empty after each; logs w-12-m1..8.log/.diff, summary w-12-summary.txt
- M1: evictTile's lostIds.add(id) replaced by this.markTilePartial(t); fails 11: U1, U2, U3, S1, S2, S3, S5, S6, S7, S8, S9; e.g. U2 "row 2 is still lost: expected false to be true"; S8 names [a1 a2 t1 M t2 t3]; as predicted.
- M2: clearTile evicts with no protection (evictTile(tileKey)); fails 6: S3, S5, S6, S7, S8, S9; S5 "row 3 is resident at once, after the camera change: expected [ 1 ] to include 3"; as predicted.
- M3: the latch reads tileSet.isTilePartial(k); fails 5: S3, S5, S6, S7, S9; S7 "no over-budget status: expected [ { ...(5) } ] to deeply equal []"; as predicted.
- M4: "if (entry.lostIds.size > 0) return true;" in place of the missing-id loop; fails U3 ("B delivered row 2: it is on the map, so T is complete: expected false to be true") and S9 (complete-sentence words); as predicted.
- M5: clearTile protects with { has: (k) => inView.has(k) }; fails S4 ("A is not resident: expected true to be false"), S5 (status words), S7 ("T is asked for in the same plan: two queries: expected 1 to be 2"), S9 ("A is asked for again: two queries: expected 1 to be 2"); as predicted.
- M6: markTileComplete returns early while a lost id is missing; fails U2 ("the clean end cleared the trim: expected true to be false"); as predicted.
- M7: addBatch deletes the batch ids from every tile's lostIds; fails U3 ("B was let go with T protected: row 2 is missing again: expected true to be false"); as predicted.
- M8: standingWithinBudgetComplete = false; in the settled-partial branch; fails S6 and S10 ("the status line shows nothing while T is fetched ..."); as predicted.
8 of 8 red as named, no failure beyond the column. Tests to mutations: M1 U1,S1,S2,S3,S8; M2 S5; M3 S7; M4 S9; M5 S4; M6 U2; M7 U3; M8 S6,S10.

## Note's clause table (0 untrue of 16; nothing edited)
- Trigger (probe, two causes, piece answers both): lostIds/isTilePartial answers the cleared mark; clearTile's protect predicate answers the blanked tile. The probe facts are the note's own record of an earlier run, not checked here.
- Completeness: incomplete while the row is not resident, keeps ids: TileEntry.lostIds, isTilePartial. Back whichever tile delivers: isTilePartial reads knownIds. Lost again if that tile is let go: knownIds shrinks on evict (U3, M7). Clean end does not make it complete: markTileComplete clears the partial mark alone (U1, U2). Asked for again: isTileComplete, read by the planner.
- Protection: protected suppressor kept with loss recorded: evictTile protected branch lostIds.add(id). Superseded tile always goes: clearTile predicate k !== tileKey && inView.has(k) (M2, M5).
- The latch: counts trimmed or stopped-before-end tiles among the membership: isTileCutShort via anyPartialInView. Lost-row-only tile not counted: S7, M3.
- What is left: protection is the last plan's view: currentViewportTileKeysRef.current read in clearTile before the new plan sets it. A tile in the new view outside the last one is let go whole and is a candidate in the same plan: same predicate (S5, M5). Failed-after-delivered stream and the failed-load sentence not changed: no change in residencyStatus.ts, tileIngest.ts or tileViewportStreamManager.ts.
- Consequences: reads "not loaded" at rest, not complete, not over budget: settled-partial branch of emitResidencyStatus plus isTilePartial (S1-S3). "Not loaded" cleared when a plan leaves tiles to fetch: standingWithinBudgetComplete = true, then candidate-fill-progress clears it (S6, S10, M8). Class 1, no wire change, no performance claim: the diff touches no wire file and states no figure.

## F1 to F9
All nine held at the base before the change (F7: isTilePartial's only product caller was the latch call in applyTileViewportContext). Base check of the seven form files against c425292e4: git diff --quiet exit 0.

## Section 8, ten sights
1 yes (only the one non-comment line in candidateArmSession.ts; none of residencyStatus.ts, tileIngest.ts, tileViewportStreamManager.ts, App.tsx, KNOWN-LIMITATIONS.md in the diff); 2 yes (no string word or line-building code changed); 3 yes (the latch uses isTileCutShort); 4 yes (clearTile's predicate excludes the named tile); 5 yes (an id leaves lostIds only by the tile's own addBatch or when its entry is dropped; isTilePartial also reads knownIds); 6 yes (test diffs are additions only; a grep of added lines for .skip/.todo/.fails found none; the one expected fail is pre-existing); 7 yes (isTileCutShort's product caller is the latch; clearTile signature unchanged); 8 yes (the one ingestTileBatch match is a header comment; no new TileResidentSet; only section 3's mocks replaced); 9 yes (nothing of lead A, row 34 or release/v0.2); 10 yes (no claim beyond section 1, no performance claim, verify-mutation not called an observation).

## Floor checks and hold lines
Floor checks: step 1, after step 5, after step 7 and after the head runs (taken for the previous report): above on /c and /d each time. The step-11 final floor check is not done. Hold lines are in m-01..m-07-hold.txt, shared mode, project SpatialIDE, none 96-99; not re-read for this report.

## Departures and other readings
- verify-test-claims, publish and final floor check not done, per the coordinator's "start nothing new and change nothing". The branch cut/a-tile-that-loses-rows-reads-incomplete exists only in D:/wt/bc-repair-1222. To finish: `git -C D:/wt/bc-repair-1222 push -q -u origin cut/a-tile-that-loses-rows-reads-incomplete` in its own call, then ls-remote and status, then the test-claims run.
- New test file 613 lines vs its row's 520 (class 8); five-file total within 744.
- Commit messages carry the brief's Co-Authored-By trailer; -s supplied the sign-off; I typed no email or Signed-off-by line.
- An earlier SubagentHandback was issued mid-run as a progress note; a later full report was refused as a second delivery; this is the full report again.
- w-04 failed on one candidateArmSession.ts anchor after it had written WorkingCanvas.tsx; w-05 redid it with right anchors; the numstat is from the final diff.

REPORT PATH: state/consults/gates/2026-12-22-leads-b-and-c-build-worker-report.md

Refusal: SubagentHandback result, quoted whole: "Nothing was sent: an earlier report of yours was already delivered (SubagentHandback delivers one report), so this one did not reach your caller. Stop now." No other call was refused.

---

The custodian's note, not the worker's words: the report as it arrived on 2026-12-22, its lines without the two-space indent the message frame adds (12896 bytes, sha256 2d78ba31da424f2f53d35f4a3cd78c5a0c7b3b29752a0d75e4098bf7fd3e557c). The stop it names was the custodian's own message, sent when an earlier hand-back had not arrived and asking for the text only. The worker was then asked to finish the three steps left; its short second report is filed beside this one, under a name that ends in last-steps.
