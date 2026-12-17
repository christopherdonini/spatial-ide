BUILD GATE: PASS WITH NOTES — cut/c3-fix-the-budget-check-counts-what-a-batch-would-add @ 7b763cfd88be997cf8720d5a9c244c259ac0076f; base commands 0 0; R2 as predicted; R3 pass; M1 as predicted; M3 as predicted; class 8 judged: within the test's own lines; strings stop not met; posture (a) changes-nothing (b) changes-nothing (c) changes-nothing (d) no

Nothing blocks. There are no Correctness or Evidence findings. The three Documentation findings below are must-fix before the merge.

## Runs

| id | command (in frontends/shell, inside a shared hold) | bound | start (date -u) | end (date -u) | exit | log |
|---|---|---|---|---|---|---|
| R2 | `npx vitest run src/canvas/tileIngest.test.ts src/residency/candidateArmSession.realIngest.test.tsx`, with tileIngest.ts and tileResidentSet.ts checked out at 9f33157d | timeout 600 | 2026-12-17T10:46:43Z (taken before the hold; includes about 13 min queued behind another hold of this project) | 2026-12-17T11:00:06Z | 1 | gate-rev/r2.log (hold: m-01-hold.txt) |
| R3 | the same, at the head | timeout 600 | 2026-12-17T11:00:21Z | 2026-12-17T11:00:28Z | 0 | gate-rev/r3.log (m-02-hold.txt) |
| M1 | the same, with M1 applied | timeout 600 | 2026-12-17T11:00:45Z | 2026-12-17T11:00:51Z | 1 | gate-rev/m1.log (m-03-hold.txt) |
| M3 | the same, with M3 applied | timeout 600 | 2026-12-17T11:15:28Z | 2026-12-17T11:15:37Z | 1 | gate-rev/m3.log (m-04-hold.txt) |

- The gate-rev folder is D:/wt-data/c3fix-build-1217/gate-rev.
- Disk before the first run (MB free): C: 98066, D: 187648. After the last: C: 98042, D: 187640.
- No run reached its bound, and none was repeated.
- None of the four logs contains "unhandled".
- One departure from the hold shape: in R2's call, a `date -u` ran before the `cd`, so that run's start time includes the wait for the hold. The R3, M1 and M3 times are taken inside the hold.

### R2 (red on the base)

- The checkout of the two files at 9f33157d exited 0.
- Restore: `checkout HEAD --` exited 0, porcelain was empty, and the tileIngest.ts sha256 was 808bde15…1e95 again.
- The log shows 6 failed and 25 passed, out of 31. The six failures, with their assertion lines verbatim from r2.log:
  1. The seam test: `AssertionError: no tile is let go while the distinct data fits: expected [ '9:9' ] to deeply equal []`. §5 predicts this.
  2. 2b: `AssertionError: ids 6 to 9 fit the 400 vertices left and are admitted: expected +0 to be 4 // Object.is equality`. Predicted: rowsAdmitted, 0 received.
  3. 2c: `AssertionError: no tile is let go: the rows are held, so nothing is added: expected [ '9:9' ] to deeply equal []`. Predicted.
  4. N2: `AssertionError: only the tile that frees something is let go; 9:9 owns the batch's held rows and frees nothing net: expected [ '9:9', '5:5' ] to deeply equal [ '5:5' ]`. Predicted: [9:9, 5:5] received.
  5. R: `AssertionError: ids 1 to 4 are held by this tile and cost nothing; ids 5 and 6 fit: expected true to be false // Object.is equality`. Predicted: overBudget, true received.
  6. The session test: `AssertionError: no candidate-over-budget status is sent over the whole run: expected [ { …(5) }, { …(5) }, { …(5) } ] to deeply equal []`. Predicted: the no-over-budget assertion. Its drained check, the "at least one tile" assertion and the total assertion held first, as Amendment 1 item 2 says.
- Nothing else fails. The falsification condition (the seam test passing at the base) is not met.

### R3 (the head)

- Test Files 2 passed (2); Tests 31 passed (31).

### M1

- How it was made: an anchored node script, gate-rev/mut.mjs. Each anchor had to occur exactly once. It changed:
  - `incomingNew += owner === undefined ? vertices : 0;` to `incomingNew += vertices;`
  - `unowned += tileSet.ownerOf(batch.ids[i]) === undefined ? vertexCountOfRow(batch, i) : 0;` to `unowned += vertexCountOfRow(batch, i);`
  - heldByOwner and isHeld were left untouched.
- sha256 before 808bde15e11aedb88451400a4688f0cd9e1946a17040a2cbce4a84d9391a1e95; mutated 93f89d58…20e3f0.
- The log shows 5 failed and 26 passed. The failures, verbatim from m1.log:
  1. The seam test: `AssertionError: the batch is not over budget while the distinct data fits: expected true to be false // Object.is equality`
  2. 2c: `AssertionError: no tile is let go: the rows are held, so nothing is added: expected [ '9:9' ] to deeply equal []`
  3. N2: `AssertionError: the one new row fits once 5:5 is gone: expected true to be false // Object.is equality`
  4. R: `AssertionError: ids 1 to 4 are held by this tile and cost nothing; ids 5 and 6 fit: expected true to be false // Object.is equality`
  5. The session test: `AssertionError: no candidate-over-budget status is sent over the whole run: expected [ { …(5) }, { …(5) }, { …(5) } ] to deeply equal []`
- 2b passes. Both the failures and the 2b pass are as §4.4 predicts.
- Restore was by the same script (revert). The sha256 is 808bde15…1e95, equal to the one recorded, and `git diff --exit-code HEAD -- frontends/shell/src/canvas/tileIngest.ts` exited 0.

### M3

- How it was made: the same script. It changed:
  - `residentTileKeys: tileSet.residentTileKeys().filter((k) => netVertices(k) > 0),` to `residentTileKeys: tileSet.residentTileKeys(),`
  - `tileVertices: netVertices,` to `tileVertices: (k) => tileSet.tileVertexCount(k),`
- sha256 before 808bde15…1e95; mutated 71d32cc9…35e0.
- The log shows 1 failed and 30 passed. The one failure is N2: `AssertionError: only the tile that frees something is let go; 9:9 owns the batch's held rows and frees nothing net: expected [ '9:9' ] to deeply equal [ '5:5' ]`. Everything else passes, as §4.4 predicts.
- Restore: the sha256 equals the one recorded, and `diff --exit-code HEAD` exited 0.

At the end, HEAD is 7b763cfd88be997cf8720d5a9c244c259ac0076f and porcelain is empty, as it was at the start.

## Free checks, in order

1. **Merge base.** `git -C D:/wt/c3fix merge-base HEAD origin/main` resolved to 9f33157d488451848276787c70d23fa52d7b5e86. 631693f7 is an ancestor of it (`merge-base --is-ancestor` exited 0).
2. **§5's base commands.**
   - `git diff --quiet 7ccfab00… 9f33157d… --` over the six named files exited 0.
   - `git diff --quiet 631693f7cb646574565695faaa4299a8011f4598 9f33157d… --` over candidateArmSession.ts and residencyStatus.ts exited 0.
3. **numstat against §7 as amended** (insertions plus deletions):
   - tileIngest.test.ts: 113, limit 129.
   - tileIngest.ts: 63, limit 70.
   - tileResidentSet.ts: 5, limit 15.
   - candidateArmSession.realIngest.test.tsx: 206, limit 200. This is an overrun of 6.
   - In all: 387 over 4 files, limit 414. The stop past 450 is not met.
   - The overrun is only lines of the one test §4.3 names: the mocks of §4.3's set plus the Deck stand-in, the mount, the drive and the assertions. Nothing in it goes beyond the form's claims.
   - The test does make two guard assertions besides §4.3's four:
     - the total is 4 after the first look's batch;
     - "the drive ended with no tile query outstanding", which is Amendment 2 item 2's drive rule made checkable.
   - Neither changes what is claimed. §7 is not edited, and no form file is in the diff.
4. **The full diff against §2 as amended, place by place.**
   - §2.1: one pass computes `incomingNew` and `heldByOwner` through `TileResidentSet.ownerOf`; `projected = total + incomingNew`; a batch at or under the cap goes to `addBatch` whole.
     - The count is exact against the unchanged `addBatch`. It drops exactly the ids in `knownIds`, which has the same key set as `idOwner`.
     - It adds the kept rows' ring lengths. `decodeBatch`'s `totalVertices` is the same sum, so `vertexCountOfRow` reproduces it.
     - Duplicate new ids within one batch are counted twice and admitted twice: `knownIds` is updated after the loop. So the count stays exact.
     - `ownerOf` is read-only, and its one product caller is `ingestTileBatch`. No mutator was added.
   - §2.2:
     - `incomingVertices: incomingNew`.
     - `tileVertices` is the net figure, and `residentTileKeys` is filtered to keys with a net above 0.
     - `planTileEviction` is not changed.
     - Eviction goes through `evictTile(key, viewportTileKeys)`, as before.
     - The verdict is retaken after eviction, with each owner read afresh.
     - The no-grid branch still sets `overBudget = true`. It is reached only when the new rows do not fit.
   - §2.3: `trimBatchToVertexBudget` has an optional `isHeld`, and held rows cost 0 in the prefix.
     - The returned `totalVertices` is the kept rows' full sum, as Amendment 1 item 17 says.
     - Its callers are tileIngest.ts and its test only.
     - The ceiling holds: the prefix's cost is at most `remaining`, and the held rows are dropped by `addBatch`.
   - C2 holds by the arithmetic: with `overBudget` true, the sum of the unowned rows exceeds `remaining`, so the prefix must break at an unowned row.
   - §2.5:
     - The doc of `TileBatchIngestResult.overBudget` was changed as prescribed, and the trim's doc names the new parameter.
     - The comment carries §2.5's words as amended by items 10 and 11, checked by script. It also has one extra sentence; see finding D1.
     - No trace changed.
   - §8:
     - No `fails`, `skip`, `todo` or `only` was added.
     - The seam test lost only its mark, and gained two comment lines. The eleven tests of §4.2 are not touched.
     - No product file other than the two is in the diff.
     - `planTileEviction`, `addBatch`, `evictTile` and the mark methods are not edited.
     - No E-1 file, docs, src-tauri, kernel, engine or protocol path is in the diff.
5. **§4.1 to §4.3, test by test.**
   - 2b, 2c, N2 and R: each name is byte-equal to the form's. The setups match, with 2c and N2 at 100 per Amendment 1 items 20 and 21. The expected values match, and each first assertion is the one the form names first. R has its two setup assertions. Each test asserts the total is at or under the cap.
   - The seam test's comment follows Amendment 1 item 8: the history lines stay, there is a line saying the mark was removed, and M1 is written as a new RECORDED MUTATION line.
   - The session test:
     - It starts the real session and manager at the default level, and mounts the real `WorkingCanvas` at 400 × 300 on the candidate arm, with only `Deck` replaced.
     - Its mocks are exactly refillKeepsView's kernel-boundary set (skp/client `viewportQuery` and `cancel`, dataPlaneClient, adapterWs), plus residencyInstrument and diagnostics/log through importOriginal, and limits through importOriginal with `MAX_RESIDENT_VERTICES` set to 7. The session and the canvas both read the cap from that one module.
     - Routing follows Amendment 1 item 1: the tiles in `tilesCoveringBbox(gridFrame, activeLevel, ROW_BOX)` are matched by the wire bbox, which is built as the manager's `toWireBbox` builds it.
     - Its four assertions come in the form's order.
     - The §4.3 alternative was not taken.
   - The 160-query stop: the test does not record the number of queries, so this gate could not confirm the 140 / 64 reading (see finding D3).
   - RECORDED MUTATION and OBSERVED AT lines:
     - One RECORDED MUTATION line per test, naming M1 for the seam test, 2c, R and the session test; M2 for 2b; and M1 and M3 for N2.
     - Each OBSERVED AT line names 853c53a0, the first commit, as Amendment 1 item 5 requires.
     - The second commit, 7b763cfd, changes only those 7 placeholder lines. They match by `diff --stat` and by content.
     - Each M1 and M3 message on those lines matches this gate's logs character for character.
     - The word "mutation" stands within 500 characters of each name, as verify-mutation.mjs at the base reads it (it is case-insensitive).
     - M2 was not repeated by this gate. Its recorded line rests on the worker's run.
6. **ADR-004.** The session test's `JSON.stringify` builds a lookup key from a control-plane query bbox. That is test-only and on no data path.

## The three statements (§9's "Both build gates")

1. No word of a status string changed. The diff touches no string literal shown to the user; its product changes are arithmetic and doc comments in tileIngest.ts and tileResidentSet.ts.
2. No code that builds a shown line changed. `residencyStatusText`, `emitResidencyStatus` and App.tsx's status render are not in the diff.
3. `residencyStatus.ts`, the status module, and `candidateArmSession.ts` are not in the diff. The diff is four files: tileIngest.ts, tileResidentSet.ts, tileIngest.test.ts and candidateArmSession.realIngest.test.tsx.

§5's stop on strings is not met:
- None of residencyStatus.ts, candidateArmSession.ts or App.tsx is in the diff.
- The over-budget sentence and the two suffixes now show only when a row not yet held was cut (C2, proven by 2b, R and the session test).
- The within-budget complete sentence follows `markTileComplete`, which the session test shows is reached for every tile that received the row.
- I found no moment where a string is now shown untrue that was not shown before.

## Posture

Posture (a): changes nothing. docs/09 (capability grants, local sockets, predicate admission, telemetry), read on the branch, covers nothing this diff touches.
Posture (b): changes nothing. No protocol, streaming or data-plane file is in the diff, so how ADR-019 and ADR-020 admit a consumer is unchanged.
Posture (c): changes nothing. No Tauri command and no file under capabilities/ is in the diff (src-tauri diff exit 0).
Posture (d): the change reaches no integration binary. It is shell TypeScript in frontends/shell/src only.

## Findings

No Correctness, Evidence or Architecture findings. I checked:
- the ceiling (C4);
- the exactness of the count against `addBatch`;
- C2;
- the plan's net model (the cascade is outside that model, and the recomputed verdict covers it);
- product callers for `ownerOf` and `isHeld`.

**D1 — Documentation, must-fix before the merge.** The rewritten doc comment of `ingestTileBatch` (the "The count (C-3's fix)" paragraph) is §2.5's words as amended by Amendment 1 items 10 and 11, plus one sentence inserted before the last one.
- The inserted sentence is Amendment 1 item 12's New for §2.1, checked equal by script: "Held rows are kept in the batch, not filtered out before it, because `addBatch` records a suppressor only for a held row it sees; a held row after the trim's cut is cut with it, as today, and its tile is then marked partial."
- It is true of the code: `addBatch` records suppressors only for the rows it sees, and a cut delivering tile is marked partial through `trimmed`.
- But §2.5 says the paragraph "is replaced by these words".
- The fix: record the departure in the PR body (the sentence is the form's own, Amendment 1 item 12). Or, if §2.5's words are to stand exactly, remove it. Old: that sentence and the space after it. New: nothing.
- These are the worker's words, not the human's.

**D2 — Documentation, must-fix before the merge.** The session test file is 206 against its 200 in §7. The record and the PR body must state this as class 8 (budget overrun, §7 not edited).
- Totals: 387 of 414 over 4 files, with the stop past 450 not met.
- The overrun is the one test's own lines, including the two guard assertions named in free check 3.
- Nothing in the diff records it yet.

**D3 — Documentation, must-fix before the merge.** Amendment 1 item 3 makes a query count other than 140 a recorded deviation, with a stop past 160. The test does not record the count, and this gate could not observe it without changing the test.
- The PR body must give the worker's observed number of tile queries and rows received at the head, and say how each was observed.
- If the count is not 140 / 64, it must also record the deviation.

## Files read, with the part read

- D:/wt/read-main-1217c/governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md: whole.
- D:/wt/read-main-1217c/state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-31-c3-fix-the-worker-may-start-once-base-at-or-after-the-e1-merge-both-build-gates-full.md: whole.
- D:/wt/read-main-1217c/state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-39-c3-fix-draft-taken-no-string-to-the-human-point-4-the-alternative-the-form-committed-now-a-lead-for-row-34.md: whole. I relied on items 2 to 4.
- The branch diff 9f33157d..HEAD, whole, and 853c53a0..7b763cfd.
- D:/wt/c3fix/frontends/shell/src/canvas/tileIngest.ts: at HEAD, the head, the result interface, `ingestTileBatch`, `vertexCountOfRow` and `trimBatchToVertexBudget`.
- D:/wt/c3fix/frontends/shell/src/canvas/tileResidentSet.ts: `addBatch` and `markTileResidentEmpty`, plus a grep of its owner bookkeeping.
- D:/wt/c3fix/frontends/shell/src/canvas/decodeBatch.ts: the `ResidentBatch` doc and the `totalVertices` sums.
- D:/wt/c3fix/frontends/shell/src/residency/candidateArmSession.realIngest.test.tsx: whole.
- D:/wt/c3fix/frontends/shell/src/residency/candidateArmSession.refillKeepsView.test.ts: the mock block and grep lines.
- D:/wt/c3fix/frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx: the Deck mock, the limits mock and `beforeEach`.
- D:/wt/c3fix/frontends/shell/src/streaming/tileViewportStreamManager.ts: `toWireBbox` and `mintAndStart`'s head.
- By grep only: candidateArmSession.ts (the cap import, the tile grid level), WorkingCanvas.tsx (`MAX_RESIDENT_VERTICES` uses), tileGridConstants.ts (`DEFAULT_TILE_GRID_LEVEL`) and scripts/plan/verify-mutation.mjs (the mutation window).
- D:/wt/c3fix/docs/09_Security_and_Privacy.md: headings, plus a term count.
- My own logs and scripts under D:/wt-data/c3fix-build-1217/gate-rev: r2, r3, m1 and m3 logs and times; this project's lines of m-01 to m-04-hold.txt; mut.mjs; cmpcomment*.mjs.

REPORT PATH: state/consults/gates/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-build-gate-reviewer.md

No call was refused.
