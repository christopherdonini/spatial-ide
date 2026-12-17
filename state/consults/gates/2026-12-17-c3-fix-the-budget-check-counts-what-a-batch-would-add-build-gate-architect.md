BUILD GATE: PASS WITH NOTES — cut/c3-fix-the-budget-check-counts-what-a-batch-would-add @ 7b763cfd88be997cf8720d5a9c244c259ac0076f: the count, the plan and the trim keep ADR-028 and the ceiling, and no Correctness or Evidence finding; four Documentation findings, each must-fix before merge; constitution kept; section 8 0 of 10 not met; section 2 as asked; class 8 judged: within the test's own lines; strings stop not met; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) does not reach

Mapped to AUTONOMY §22: Correctness, closed. Evidence, closed by reading (I ran nothing; the runs belong to the worker and the reviewer). Documentation: D1 to D4 below, each must-fix before merge. None of them causes a re-gate.

## 1. The constitution against the build

- **ADR-028, Decision item 2 and clarification 2 (durable partiality): kept.**
  - `ingestTileBatch` (tileIngest.ts) still computes `trimmed = overBudget && toAdmit.ids.length < batch.ids.length` and calls `tileSet.addBatch(tileKey, toAdmit, trimmed)` as before. `addBatch` and `markTileResidentEmpty` are unchanged, and `partial` stays sticky.
  - By reading, when `overBudget` is true the trim always cuts a row. On the grid path the verdict is `totalResidentVertices + unowned > max`. On the no-grid path it is `total + incomingNew > max` with nothing evicted. Either way the unheld cost exceeds `remaining`, and held rows cost 0, so the prefix must break at an unheld row. So `trimmed` equals `overBudget`, and every cut marks the batch's tile partial.
  - When `overBudget` is false, `toAdmit` is the whole batch and nothing is cut. No completeness claim can now cover a cut row.
- **ADR-028, Decision item 3 and clarification 3 (never evict a protected tile; the dedupe-owner cascade is the declared exception): kept.**
  - `viewportTileKeys` still goes to `planTileEviction` and to `evictTile(key, viewportTileKeys)`. `evictTile` is unchanged (tileResidentSet.ts hunk `@@ -152,6 +152,11 @@` adds `ownerOf` only).
  - The `residentTileKeys` filter (net > 0) only removes candidates. It cannot add a protected one.
- **ADR-010: not touched.** No frame, origin or coordinate code changed. The distance ordering (`tileDistanceToPoint`, `parseTileKey`, `RESERVED_TILE_KEYS`) is unchanged.
- **docs/01:**
  - Principle 7 and the derived rule "Never block the canvas": the ingest gains one O(rows + rings) pass per batch, and up to two more when over budget. That is the same order as `addBatch`'s own row loop, and it adds no await, lock or I/O.
  - Principle 8: the meaning of `overBudget` in `traceTileIngest` changes. That change is stated in `TileBatchIngestResult.overBudget`'s doc (form §2.5), and the trace is unchanged.
  - The derived rules on CRS, plain text and undo (ADR-006) are not touched. Residency is view state, not a workspace mutation.
- **docs/08 (08_Testing.md, the budgets):**
  - The frame budget and the VRAM ceiling: the resident-vertex ceiling is the guard here, and it still holds.
    - Under the cap, the add is exact: `knownIds` and `idOwner` share one key set, so `addBatch` admits exactly the rows that `ownerOf` reports as unowned, which is `incomingNew`.
    - When trimmed, the admitted unheld cost is at most `remaining`.
  - No performance claim is made (form §6).
- docs/README (lower-number-wins): no conflict between these four.

## 2. Section 8, item by item

| # | Met | What I read |
|---|---|---|
| 1 | met | tileIngest.test.ts hunk `@@ -653,9 +653,12 @@`: `{ fails: true }` is removed. No `.fails`, `skip` or `todo` appears in any added line (diff, both test files). |
| 2 | met | The only hunk touching existing tests is `@@ -653,9 +653,12 @@`, which holds the mark and the comment lines. The appended describe block is `@@ -679,3 +682,111 @@`. I read the build file whole: the eleven tests named in §4.2 are as at the base. |
| 3 | met | numstat: the product files are tileIngest.ts and tileResidentSet.ts only. The tileResidentSet.ts hunk adds `ownerOf` only. `planTileEviction`, `addBatch`, `evictTile` and the mark methods are untouched, and no mutator is added. |
| 4 | met | `ingestTileBatch`: the untrimmed path is bounded by `projected = total + incomingNew <= max`, or by the post-eviction verdict being false. The trimmed path is bounded by the `isHeld` prefix cost being at most `remaining`. `isHeld` and the verdict read `ownerOf` after eviction, and nothing mutates between the trim and `addBatch`. |
| 5 | met | `residencyStatus.ts`, `candidateArmSession.ts`, `App.tsx` and `KNOWN-LIMITATIONS.md` are not in the numstat. No string literal shown to the operator is in the diff. |
| 6 | met | None of E-1's four files is in the numstat. The base 9f33157d is on main, so nothing goes to `release/v0.2`. |
| 7 | met | `traceStreamBatch` and `traceTileIngest` live in WorkingCanvas.tsx (`pushTileBatch`, read) and are not in the diff. |
| 8 | met | candidateArmSession.realIngest.test.tsx mocks `@deck.gl/core` (`Deck` only), `../skp/client`, `../streaming/dataPlaneClient`, `../streaming/adapterWs`, `../instrument/residencyInstrument` (through `importOriginal`), `../diagnostics/log` and `../canvas/limits` (through `importOriginal`, set to 7). These are refillKeepsView's set plus §4.3's own two. It never calls `ingestTileBatch`. |
| 9 | met | `TileResidentSet.ownerOf`: its product caller is `ingestTileBatch` (the count, the verdict and the `isHeld` lambda). `trimBatchToVertexBudget`'s new `isHeld?` parameter: its product caller is `ingestTileBatch`'s trim call. `vertexCountOfRow` is not exported. |
| 10 | met | The doc comments and test text claim nothing beyond §1. No line calls a `verify-mutation` run an observation; each OBSERVED AT names a mutation applied to 853c53a0. |

Cross-module seam (the session test): written to the real shapes.
- `startCandidateArmSession`'s required deps are `dataset`, `crsUnit`, `canvas` and `columns` (`CandidateArmSessionDeps`).
- `session.manager.gridFrame` and `activeLevel` are getters on `TileViewportStreamManager`.
- `startStream({ url, subprotocols, ticketHandle, sink })` is in `mintAndStart`.
- The tile query's bbox is `toWireBbox(tileBbox(frame, level, key))`, made of `encodeHexF64` fields in xmin, ymin, xmax, ymax order. The test's `wireOf` mirrors that.
- `getResidentCounts` and `isTileCompleteInCandidateSet` are on `WorkingCanvasHandle`.
- `MAX_RESIDENT_VERTICES` is read from `canvas/limits` by both WorkingCanvas.tsx and candidateArmSession.ts.
- A wrong wire shape would fail "at least one tile received the row" rather than pass silently.

## 3. Section 2 as amended, place by place

- **§2.1:** asked for one pass for each row's vertices and its owner, `incomingNew`, `heldByOwner`, `projected`, and nothing planned at or under the cap; plus a read-only `ownerOf`. Built as asked (hunk `@@ -136,14 +130,23 @@`; the `ownerOf` hunk). The "exact" claim holds: duplicates inside one batch are admitted by `addBatch` and counted by `incomingNew` alike.
- **§2.2:** asked for `incomingVertices: incomingNew`, net `tileVertices`, keys filtered to net > 0, the other arguments unchanged, `evictTile` as before, the verdict recounted after eviction, and `true` with no grid. Built as asked (hunks `@@ -136,14 +130,23 @@` and `@@ -160,7 +163,11 @@`).
- **§2.3 with Amendment 1 item 17:** asked for an optional `isHeld`, passed as an owner test read after eviction, with `totalVertices` the kept rows' ring lengths, held rows included. Built as asked (`@@ -168,7 +175,7 @@`, `@@ -202,19 +220,20 @@`). The trim's per-row sum moved into `vertexCountOfRow`, shared with §2.1's pass. That is §2.1's "the arithmetic the trim uses", not an addition.
- **§2.4:** 2b, 2c and R are carried as tests, and row 34 is left out. As asked.
- **§2.5 with Amendment 1 items 10 and 11:** the comment, `overBudget`'s doc and the trim's doc. Built, with one extra sentence in the comment (D3). No trace is changed.
- **§2.6:** no string, no line builder and no status module in the diff. As asked.
- **§2.7 and §2.8:** C-3's four files only; nothing goes to v0.2. As asked.
- **Anything in the diff that no place asks for:** nothing beyond D3's sentence and the session test's `drained` guard (section 4).

## 4. Sections 4.1 to 4.3 by reading

- **Names.** The five test names and the describe name match §4.1 and §4.3 character for character.
- **Steps and assertions:**
  - 2b: the setup is as §4.1. `rowsAdmitted` 4 is asserted first, then dup 5, `overBudget` true, `0:0` partial, total 900, and the cap.
  - 2c: as §4.1 with Amendment 1 item 20. `evictedTileKeys` [] is asserted first, then `0:1` not partial, false, `9:9` resident, 700, and the cap.
  - N2: as §4.1 with Amendment 1 item 21. [`5:5`] is asserted first, then false, 1, `9:9` resident, 900, and the cap.
  - R: as §4.1, including the two setup assertions. `overBudget` false is asserted first, then [], 4, 2, 600, still partial, and the cap. It does not call `markTileComplete`.
  - The session test: the default level, a 400 × 300 mount, routing by `tilesCoveringBbox(frame, activeLevel, ROW_BOX)` (Amendment 1 items 1 and 2), and the drive ending when no query is outstanding (Amendment 2 item 2). The four assertions come in the listed order.
  - The session test also has one guard assertion, `drained`, made before the four. It serves Amendment 2 item 2's drive rule and claims nothing beyond §1. It is a note, not a finding.
- **Existing tests:** unchanged beyond §8 item 2's allowance.
- **RECORDED MUTATION lines** (Amendment 1 item 9's mapping): the seam test, 2c, R and the session test name M1; 2b names M2; N2 names M1 and M3. Each comment ends on the line directly above its `it(`.
- **OBSERVED AT lines:**
  - Each names 853c53a0d655c5b7023261d49a71e296d1b0cb21, the first commit (Amendment 1 item 5), and each ends "Reverted after observing."
  - Each failing point matches §4.4's prediction. I re-derived each one by hand: the seam test fails at `overBudget` under M1 (`9:9` has net 0 and is filtered out); 2c at [`9:9`]; N2 at `overBudget` under M1 and at [`9:9`] under M3; R at `overBudget`; the session test at no-over-budget; 2b at +0 under M2.
- **The seam test's old record lines** stay as history (Amendment 1 item 8). See D2 for the words of the line placed among them.
- **Open item, not a finding.** I could not resolve one point by reading: Amendment 1 item 9 requires "the word MUTATION … within 500 characters of the test's name, as `scripts/plan/verify-mutation.mjs` at `<base>` reads it". For N2, the upper-case word ends about 700 characters before the name, because two OBSERVED AT lines sit between them; only "(mutation M3)" in lower case is nearer. Whether that passes depends on the script, which is outside my three places. The custodian resolves it from the exit code of §5's `verify-mutation` run at 7b763cfd.

## 5. Section 7

- numstat:
  - tileIngest.ts: 63 lines, ceiling 70;
  - tileResidentSet.ts: 5 lines, ceiling 15;
  - tileIngest.test.ts: 113 lines, ceiling 129 (Amendment 1 item 18);
  - candidateArmSession.realIngest.test.tsx: 206 lines, ceiling 200;
  - in all: 387 lines, ceiling 414.
- The overrun is 6 lines, in the session test only: class 8.
- It is only lines of the test §4.3 names. The file holds that one test and nothing else: the licence header, §4.3's mocks, a mount as in `WorkingCanvas.wiring.test.tsx`, the drive Amendment 2 item 2 orders, and the two record lines Amendment 1 item 18 places inside the 200. Nothing in it goes beyond the form.
- The stop past 450 is not reached (387).
- §7 is not edited at 84b31138. The class 8 record is D1.

## 6. The three statements (form §9, "Both build gates")

1. No word of a status string changed.
2. No code that builds a shown line changed: `residencyStatusText`, `emitResidencyStatus` and `App.tsx`'s status render are not in the diff.
3. `residencyStatus.ts`, the status module, and `candidateArmSession.ts` are not in the diff.

Ground: the numstat's four files, and the diff read whole.

§5's stop on strings is **not met**:
- No status code is in the diff.
- The flag is now raised only when a row the set does not hold is cut (section 1 above).
- Every cut still marks its tile partial, so no completeness or within-budget sentence can show over a cut row.
- The strings in §2.6 and Amendment 1 item 14 show only when what they say is so.

## 7. Posture

Posture (a): changes nothing. docs/09 (its posture, capability grants, threats, local sockets, predicate admission and telemetry, read at the build checkout) covers nothing these four shell TypeScript files touch.
Posture (b): changes nothing. The change is ingest arithmetic after decode; no data-plane attach, ticket, subprotocol or origin admission (ADR-019, ADR-020) is in the diff.
Posture (c): changes nothing. No Tauri command and no file under capabilities/ is in the diff.
Posture (d): the change does not reach an integration binary. It is shell TypeScript only (no Rust, no crate test); it goes into the shell's frontend bundle only.

## 8. Findings

None is Correctness, Evidence or Architecture. None of the words below is the human's: the worker applies them with no re-gate, and the PR body lists them. All are comments, not visible to an operator.

**D1 — Documentation (record), must-fix before merge.**
- The session test's 206 lines against its 200 must be recorded as class 8 in the form's closing amendment, with §7 not edited.
- I found no such record on the form at 84b31138, which ends with the line of record. The worker's report is not mine to read; if it records the overrun, the closing amendment cites it by reference.

**D2 — Documentation, must-fix before merge.** tileIngest.test.ts, the seam test's comment.
- The new line says "the lines above stay as history". But the seam piece's old RECORDED MUTATION line, and its OBSERVED AT 5c01a53a line, sit below it and are history too (Amendment 1 item 8).
- Old: `  // The mark was removed by the C-3 fix piece (its form, section 4.2); the lines above stay as history.`
- New: `  // The mark was removed by the C-3 fix piece (its form, section 4.2); the lines above and the next two (the seam piece's RECORDED MUTATION and its OBSERVED AT 5c01a53a) stay as history.`
- Clause check against the file at 7b763cfd:
  - "the lines above" is RECORDED EXPECTED FAILURE, OBSERVED AT 5c01a53a (run without the mark), and "The fix piece removes the mark.";
  - "the next two" is the old RECORDED MUTATION line and its OBSERVED AT 5c01a53a line;
  - M1's lines follow after them.
- This is a comment line, so §8 item 2 allows it. It adds no line, and it does not move M1's record relative to the test's name.

**D3 — Documentation, must-fix before merge.** tileIngest.ts, `ingestTileBatch`'s doc comment.
- The comment carries one sentence beyond §2.5's prescribed words: Amendment 1 item 12's §2.1 sentence, inserted before "Before this fix". The sentence is true by the code.
- (i) The PR body records it as a deviation from §2.5, naming its source as Amendment 1 item 12.
- (ii) "its tile" can be read as the owner's tile, which is not marked.
  - Old: `and its tile is then marked partial.`
  - New: `and the batch's tile is then marked partial.`
- Clause check:
  - "kept in the batch, not filtered out" holds: the whole batch goes to the trim and to `addBatch`.
  - "records a suppressor only for a held row it sees" holds: see `addBatch`'s `knownIds.has` branch.
  - "cut with it" holds: the trim takes a prefix `slice(0, count)`.
  - "the batch's tile is then marked partial" holds: `addBatch(tileKey, toAdmit, trimmed)` reaches `markTileResidentEmpty(tileKey, true)`.

**D4 — Documentation, must-fix before merge.** candidateArmSession.realIngest.test.tsx, the header doc.
- "Only the kernel's boundary is mocked" leaves out the session log and the residency instrument, which are also mocked.
- Old: `Only the kernel's boundary is mocked, with the mock set of`
- New: `Only the kernel's boundary, the session log and the residency instrument are mocked, with the mock set of`
- Clause check:
  - the kernel's boundary is `../skp/client`, `../streaming/dataPlaneClient` and `../streaming/adapterWs`;
  - the session log is `../diagnostics/log`;
  - the residency instrument is `../instrument/residencyInstrument`;
  - refillKeepsView's `vi.mock` set is exactly these five modules.
- The header already names `Deck` and the cap. The fix fits the same line, so the line count is unchanged.

## 9. Files read

- **D:/wt/read-main-1217c:**
  - governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md, whole (lines 1 to 615, in three parts).
  - state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-31-c3-fix-the-worker-may-start-once-base-at-or-after-the-e1-merge-both-build-gates-full.md, whole.
  - state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-39-c3-fix-draft-taken-no-string-to-the-human-point-4-the-alternative-the-form-committed-now-a-lead-for-row-34.md: whole (34 lines); I relied on items 2 to 4 only.
- **D:/wt-data/c3fix-build-1217/arch:** c3fix-diff-9f33157d-7b763cfd.diff, whole (1 to 483); c3fix-numstat-9f33157d-7b763cfd.txt, whole.
- **D:/wt/read-c3fix-1217, the four changed files:**
  - frontends/shell/src/canvas/tileIngest.ts, whole;
  - frontends/shell/src/canvas/tileResidentSet.ts, whole;
  - frontends/shell/src/canvas/tileIngest.test.ts, whole;
  - frontends/shell/src/residency/candidateArmSession.realIngest.test.tsx: lines 1 to 12 at the checkout, and the whole file through the diff (a new file, all 206 lines).
- **D:/wt/read-c3fix-1217, the rest:**
  - WorkingCanvas.tsx: `pushTileBatch` (the part with `ingestTileBatch` and the traces), plus a Grep for `MAX_RESIDENT_VERTICES`, `getResidentCounts` and `isTileCompleteInCandidateSet`;
  - candidateArmSession.ts, by Grep: the deps fields, `manager`, `reissueUnrestricted` and the limits import;
  - tileViewportStreamManager.ts: `mintAndStart`'s head, plus a Grep for `toWireBbox`, the `gridFrame`/`activeLevel` getters and the `startStream` call;
  - skp/client.ts: `viewportQuery`'s signature, by Grep;
  - candidateArmSession.refillKeepsView.test.ts and WorkingCanvas.wiring.test.tsx: their `vi.mock` lines, by Grep;
  - residencyStatus.ts: the `candidate-over-budget` kind, by Grep;
  - the non-test imports of `limits`, by Grep;
  - docs/01_Principles.md, lines 1 to 26;
  - docs/08_Testing.md, lines 1 to 12, plus a Grep;
  - docs/09_Security_and_Privacy.md, its headings;
  - docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md, lines 40 to 94, plus a Grep;
  - the file names of ADR-019 and ADR-020, by Glob.
- **Needed and not given:** scripts/plan/verify-mutation.mjs at the base, for the open item in section 4.

REPORT PATH: state/consults/gates/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-build-gate-architect.md

No call was refused.
