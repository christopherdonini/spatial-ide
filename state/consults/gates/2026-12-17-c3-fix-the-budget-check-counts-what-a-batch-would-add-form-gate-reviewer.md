VERDICT: FAIL — main @ 03808afb (read at 0455abfe, where the form is byte-identical). The four unit predictions and the three mutations hold. Four Evidence findings must be fixed before code: (1) the session test as declared meets the form's own stop at 64 tile queries, issuing 140 of them; (2) §4.4's restore check cannot exit 0 after a correct restore; (3) 2c's and N2's predictions rest on 100 vertices per row, which the form never states; (4) the run order and the invalidators are not declared in full. Olds and names found once 20 of 20; unit predictions hold 4 of 4; posture (a) changes-nothing (b) changes-nothing (c) changes-nothing (d) reaches-none

## Check 1: every Old and name the form gives, at the checkout
Commands: `git -C D:/wt/read-c3gate-1217 grep -c -F "<string>" -- <file>`, one call per string, rc=0. The checkout was confirmed at 0455abfe79e4b8c43a4f5e01ab6649383fbb81d2 by `git rev-parse HEAD`, rc=0.
- In `tileIngest.ts`: "Ordering note, disclosed" occurs once, inside the bold span `**Ordering note, disclosed:**` (also counted, 1). It is the paragraph in `ingestTileBatch`'s doc comment.
- In `tileIngest.test.ts`, each of these occurs once:
  - the seam test's name, which is also F9's name;
  - the seam test's own RECORDED MUTATION line (the file holds 4 RECORDED MUTATION lines; the seam test's prefix is unique);
  - the RECORDED EXPECTED FAILURE line;
  - the two OBSERVED lines, "OBSERVED AT 5c01a53a…, run without the mark" and "OBSERVED AT 5c01a53a…: the marked test FAILED";
  - `{ fails: true }`;
  - each of the eleven names §4.2 lists.
- In `candidateArmSession.test.ts`: F10's test name occurs once.
- Total: 20 of 20.
- The eleven names match the seam build reviewer's report (its "Mutation" paragraph: 12 failed, the seam test plus the same eleven).
- F5 holds: `trimBatchToVertexBudget` is called only in `tileIngest.ts` and `tileIngest.test.ts` (`git grep -n -F`, rc=0; a mention in `frontends/shell/RESULTS.md` is prose, not a caller).
- `ownerOf` does not exist yet (`git grep -n -F ownerOf -- frontends/shell/src`, rc=1).
- F2, F3 and F4 hold, read against `addBatch`, `markTileResidentEmpty`, `planTileEviction` and `evictTile` in `tileResidentSet.ts`.
- F7 and F8 hold, read against `protectionSetFor`, `anyPartialInView`, the untiled sink's `onTerminal` and the wiring test's `vi.mock` of `@deck.gl/core` and `./limits`.
- F10 holds, read against `ingestAndMaybeEstablishFrame`, `onTerminal` and `hasHeadroom`.

## Check 2: §4.1's four tests at the base and the head
`batch(ids, vpf)` gives every row one ring of `vpf` vertices (one `partsOfPolygons` ring, so `ring.length` is `vpf`). `baseParams` defaults: `GRID` (frame 0..100 metre, medium), view centre (0,0), viewport an empty Set. Every setup can be written with these as declared. The one exception is the vertex count for 2c's and N2's deliveries (finding E3).

- **2b.** INITIAL holds rows 1–5 (500). `0:0` delivers rows 1–11 at 100 (1100 vertices), cap 900, viewport {`0:0`, INITIAL}.
  - Base: projected 500+1100 = 1600 > 900. INITIAL is protected, so nothing is evicted and overBudget is true. The trim gets 400 and keeps rows 1–4. `addBatch` drops all four as duplicates, so rowsAdmitted is 0. R2's prediction "rowsAdmitted (0 received)" holds.
  - Head: incomingNew = rows 6–11 = 600, and heldByOwner = {INITIAL: 500}. Projected 500+600 = 1100 > 900. INITIAL's net is 500−500 = 0, so it is filtered out and nothing is evicted. The verdict is 500+600 > 900, so overBudget is true. The trim gets 400 with held rows free: it keeps rows 1–9 and breaks at row 10. `addBatch` drops 5 duplicates and admits 4 rows (400). Result: rowsAdmitted 4, duplicatesDropped 5, overBudget true, `0:0` partial, total 900. All hold.
- **2c** (rows at 100 assumed). Setup at cap 10,000: INITIAL holds rows 1–3 (300), `9:9` holds row 20 (400), `0:1`'s copy of row 20 is suppressed (`0:1` holds 0 vertices). Total 700. Then `0:0` delivers rows 1–3 at cap 900, viewport {`0:0`, `0:1`, INITIAL}.
  - Base: projected 1000 > 900. Only `9:9` is evictable; evicting it leaves 600, so overBudget is false. `evictTile`'s cascade marks `0:1` (protected) partial. Received evictedTileKeys [`9:9`]: R2's prediction holds.
  - Head: incomingNew is 0, projected 700 ≤ 900, and the batch goes to `addBatch` whole. Result: evicted [], `0:1` not partial, overBudget false, `9:9` resident, total 700. All hold.
- **N2** (rows at 100 assumed). Setup at cap 10,000: `9:9` holds rows 1–3 (300), `5:5` holds row 30 (100), `0:0` holds rows 40–44 (500). Total 900. Then `0:1` delivers rows 1, 2, 3 and 50 at cap 900, viewport {`0:0`, `0:1`}.
  - Distances from (0,0) on GRID (origin −50, cell 12.5): `9:9`'s centre is about 97.2 away, `5:5`'s about 26.5, so `9:9` is evicted first.
  - Base: projected 1300. Evicting `9:9` leaves 1000 > 900; evicting `5:5` leaves 900. Received [`9:9`, `5:5`]: R2's prediction holds.
  - Head: incomingNew = 100 (row 50), heldByOwner = {`9:9`: 300}. `9:9`'s net is 0, so it is filtered out. Projected 1000; evicting `5:5` (net 100) leaves 900. The verdict is 800+100 = 900, not over. `addBatch` drops 3 duplicates and admits 1 row. Result: evicted [`5:5`], overBudget false, rowsAdmitted 1, `9:9` resident, total 900. All hold.
- **R.** At cap 900, `1:1` holds rows 20–24 (500). `0:0` delivers rows 1–6 at 100, viewport {`0:0`, `1:1`}.
  - At both base and head: projected 1100, nothing evictable, overBudget true. The trim gets 400 and keeps rows 1–4, so `0:0` is partial. `evictTile("1:1")` (default protection) leaves a total of 400, under 810. Both setup assertions hold at the base and at the head.
  - Refetch, viewport {`0:0`}, base: projected 400+600 = 1000 > 900. The only resident tile is in view, so overBudget is true. The trim gets 500 and keeps rows 1–5. `addBatch` drops 4 self-owned duplicates (no suppressor is recorded) and admits row 5. Fails at `overBudget` (true received), asserted first: the base prediction holds.
  - Refetch, head: `0:0` owns rows 1–4, so incomingNew = 200 and projected = 600 ≤ 900; the batch goes in whole. Result: overBudget false, evicted [], duplicatesDropped 4, rowsAdmitted 2, total 600. `0:0` stays partial, because `markTileResidentEmpty` never downgrades. All hold.
- **The eleven tests (§4.2) at the head.** Each was worked through §2.1–§2.3. None has held rows, every net equals its vertices, and none holds 0 vertices. All stay green. The INITIAL-ordering test (not in the eleven) also stays green: evicted [`5:5`, INITIAL], verdict 0+100 ≤ 250.
- **The seam test at the head.** incomingNew 0, projected 500, and the batch goes in whole. Every assertion holds, so R1's "Expect test to fail" is right.

## Check 3: §4.3's session test
- **Mocks.** `candidateArmSession.refillKeepsView.test.ts` mocks `../skp/client` (through `importOriginal`: `viewportQuery`, `cancel`), `../streaming/dataPlaneClient`, `../streaming/adapterWs`, `../instrument/residencyInstrument` (fully replaced, 4 functions) and `../diagnostics/log`. The new file can take it. The form rightly takes `residencyInstrument` through `importOriginal` instead, because the real canvas imports more of it.
- **F8 holds.** `WorkingCanvas.wiring.test.tsx` replaces only deck's `Deck`. It mocks `./limits` through `importOriginal`. In RK-C it pushes `pushTileBatch(INITIAL_TILE_KEY, …)` on the candidate arm with `attributeBatchIpc` bytes, and it defines `clientWidth` and `clientHeight` as 400×300. That size is needed: `shownViewportBbox` returns null at size 0.
- **The batch.** `attributeBatchIpc([1n], [])` is one Polygon row with one ring `[[0,0],[1,0],[1,1],[0,0]]`: 4 vertices, encoding Polygon.
- **The cap of 7.** With `MAX_RESIDENT_VERTICES` at 7, the first look's 4 vertices fit (0+4 ≤ 7). One covering tile's held row brings today's count to 8. The session's `hasHeadroom` also reads 7 (4 < 6.3).
- **Assertions are writable.** The event list comes from `onResidencyStatusChange`, the total from `getResidentCounts`, and completeness from `isTileCompleteInCandidateSet`.
- **Red at the base.**
  - INITIAL is protected because `firstLookRunningExtent` (0..1 by 0..1) meets the shown box.
  - So the first tile that receives the row is trimmed to nothing and marked partial.
  - The session then calls `manager.setOverBudget(true)` and `cancelTile`, and `emitResidencyStatus` sends `candidate-over-budget`.
  - The first two assertions (the row was received; the total stays 4) hold at the base. The run fails at the third, provided the assertions are made in the listed order (finding E1).
- **Green at the head.** Every tile that receives the row records only a duplicate, so it is not partial. At `Completed` it is marked complete. Tiles with no batch are marked resident-empty. The settled status is within budget and complete.
- **The stop at 64 can be checked** by counting `viewportQuery` calls with a non-null bbox (refillKeepsView's `tileQueryCalls`).
- **The declared test meets that stop.**
  - The frame is derived from the extent (0,0)–(1,1): `deriveTileGridFrame`, metre floor 1, `PAD_FACTOR` 2, giving base span 2 at origin (−0.5,−0.5). The session's default level is medium (`DEFAULT_TILE_GRID_LEVEL`), so a cell is 0.125.
  - The auto-fit at 400×300 (`fitViewStateForBbox`, margin 0.1) gives 240 px/m. The shown box is x −0.333..1.333, y −0.125..1.125.
  - Its cover is columns 1–14 by rows 3–12: 140 tiles (`tileCoverForBbox`, no clamp to the frame).
  - The row's own box alone covers 64 tiles. Any aspect ratio gives at least 10×10 = 100 tiles at medium.
- **The fake-canvas alternative (ADV-2026-12-16-39 item 3.2)** is bounded as the ruling says: taken only after a quoted failure, a recorded departure, judged by the reviewer. Two gaps (finding D4): it does not say how the fake gets a `ResidentBatch` from the bytes, and it does not say that its other methods read the same `TileResidentSet`.

## Check 4: §4.4's mutations and §5's runs
- **M1, worked through the definitions above.**
  - Seam test: 9:9 (0 vertices) and INITIAL (net 0) are filtered out, so evicted is []. The verdict is 500+500 > 900, so overBudget is true. The trim with held rows free keeps all rows, so trimmed is false. It fails at "the batch is not over budget while the distinct data fits".
  - 2c: incomingNew 300, projected 1000, `9:9` is offered. Fails at evictedTileKeys ([`9:9`]).
  - N2: evicted [`5:5`] passes. The verdict is 800+400 > 900. Fails at overBudget.
  - R: `0:0`'s net is 0, so nothing is evicted. The verdict is 1000 > 900. Fails at overBudget (true received).
  - Session test: overBudget true, then the session sends `candidate-over-budget`. Fails at the third assertion.
  - 2b passes (same as the head). M1 can be applied, observed and recorded.
- **M2.** 2b fails at rowsAdmitted (0 received). Nothing else trims held rows at the head. Holds.
- **M3.** N2 plans with incoming 100: evicting `9:9` (300) leaves 700, so evicted is [`9:9`] and it fails at the first assertion. (The verdict is then 600+400 > 900; that is never reached.) In every other test, either no plan runs or no tile holds held rows. Holds.
- **The restore check is wrong** (finding E2). `git diff --exit-code <base> -- …/tileIngest.ts` compares against the merge base, which lacks the fix, so it exits 1 after a correct restore. The seam reviewer restored against `H`, the head (`git -C D:/wt/c3seam diff --exit-code H -- …`, rc=0), and that is the right form.
- **R1, R2, R3.** The failing sets are exact by check 2 and check 3, once findings E1 and E3 are applied.
- **The two base-check commands** have the right syntax.
  - All eight paths are tracked (`git ls-files`, rc=0).
  - The six files of check 1 are unchanged from 7ccfab00 to 0455abfe (`git diff --stat`, empty, rc=0).
- **7ccfab00 is the seam test's merge commit on main.**
  - `git log --first-parent --format='%H %s' main | grep -n 7ccfab00…` gives line 11, [a merge subject, withheld by the custodian: it names the account], rc=0.
  - Its parents are 29911ca7 and 03c16182, the seam commit (`git show --no-patch --format='%H%n%P'`, rc=0).
- **Commands.**
  - `npx vitest run` and `npx tsc --noEmit` are the bodies of the package's `test` and `typecheck` scripts, without the `pretest` and `pretypecheck` hooks. That is acceptable only if "the tree" step runs first; the form lists it after (finding E4).
  - The verify scripts exist under `scripts/plan/` (`git ls-files`, rc=0). `verify-mutation.mjs` `parseArgs` takes `--base`, `--head` and `--quiet` (read at 0455abfe).
  - No verify-mutation run is called an observation (§4.4, §8 item 10).
- **Invalidators.** None can be met after an outcome is seen. The list is incomplete: a mutation result other than predicted, an R3 failure and a tsc failure are not stops (E4).
- **R2's falsification is "before any commit",** but nothing orders R2 before the first commit (E4).

## Check 5: §2.8, `release/v0.2`
- `git rev-parse origin/release/v0.2` gives 25ab5a28f87d6a529e30da18e5347ed38aad0066, rc=0.
- `git show 25ab5a28…:frontends/shell/src/canvas/tileIngest.ts` read, rc=0. `git diff --stat 25ab5a28 0455abfe -- tileIngest.ts tileResidentSet.ts` is empty, rc=0.
- The trim block hashes alike on both sides: c3bf06bd…9265, by `sha256sum`.
- At 25ab5a28 these are present: the same `projected` line, `incomingVertices: batch.totalVertices`, `trimBatchToVertexBudget(batch, remaining)`, `trimmed = overBudget && …`, `addBatch(tileKey, toAdmit, trimmed)` with `markTileResidentEmpty` ahead of the duplicate drop, and the same Ordering note.
- §2.8 holds. The form asks nothing of that branch (§2.8, §8 item 6).

## Check 6: §7 and §8
Place by place, by reading:
- `tileIngest.ts`, about 60 lines of the 70 allowed:
  - the one-pass count with heldByOwner, about 11;
  - the `projected` line, 2;
  - the three plan arguments, 6;
  - the recount, 6;
  - the trim call, 2;
  - the trim's parameter, loop and doc, about 9;
  - the comment: 7 deleted and about 10 added;
  - the overBudget doc, about 7.
- `tileResidentSet.ts`: about 7 of 15.
- `tileIngest.test.ts`: about 90–110 of 120 (four tests at about 15–25 lines each, a describe block, RECORDED MUTATION lines and the seam edits).
- The session test: about 160–200 of 200 (the copied deck and limits mocks, the kernel mocks, the mount, the routing, the drive loop, the assertions).
- The total of 405 is tight but consistent with these.
- All ten §8 items can be enforced by a gate:
  - items 1, 2, 3, 5, 6, 7 and 9 by diff and grep (item 6's branch half by the branch log);
  - items 4, 8 and 10 by reading.

## Check 7: §9's operator row
- The row can be tested at a sitting. `UNTILED_FIRST_LOOK_ROW_LIMIT` is 10,000, so a file of at most 10,000 rows is held whole by the first look.
- The criterion lacks an upper bound (finding E5). A file of 10,000 rows with more than 2,000,000 vertices meets it, and that file shows the "not drawn" sentence honestly.
- No walkthrough file I found meets "at most 10,000 rows and over 1,000,000 vertices":
  - `filter-zoned.parquet`: 2,000 features, `avg_vertices: 12` (from `generate_the_filter_fixture` in `kernel/tests/manual_walkthrough_fixtures.rs`), so about 24,000 vertices.
  - `attributes-multitype.parquet`: 500 features at 12, so about 6,000.
  - `multipolygon-f1`, `line-l1`, `multilinestring-ml1`, `point-p1` and `point-pile`: 3 to 11 rows each, from the walkthrough's fixture rows.
  - `100k-happy-path`, `over-ceiling-refused` and `polygons-100k`: 100,000 rows each; `slow-filter-scan`: 4,000,000; `parcels-5gb`: 3,300,000.
  - The Overture Bern building file: row count not stated in the walkthrough, so not established.
- By the form's §9 this goes to the advisor; the custodian names the fixture.

## Check 8: posture
Posture (a): docs/09 — changes nothing. The diff touches residency arithmetic in two shell files and two test files; nothing touching network access, grants, attribution or logging.
Posture (b): ADR-019 and ADR-020 — change nothing. No ticket, data-plane admission or origin code is in the declared files.
Posture (c): what the page may call — changes nothing. No Tauri command and no file under `capabilities/` is in the declared files.
Posture (d): integration binary — reaches none. The change is TypeScript only, with no Rust source or Cargo manifest; ADV-2026-12-15-16 item 3 reads "integration binary" as a crate's integration tests.

## Findings
Under the proportional-gates rule, only Correctness and Evidence block. Fix words are given whole below; each Old is byte-copied from the form at 03808afb (verbatim) and was found once by `git grep -c -F`, rc=0.

**E1. Evidence, before code. The session test meets its own stop.** Evidence: §3, §4.3; `deriveTileGridFrame`, `fitViewStateForBbox`, `computeAuthoritativeViewportBbox`, `tileCoverForBbox`. At the default level the declared mount issues 140 tile queries; the stop is "more than 64". "Meets the row's box" is also undefined (16, 25 or 36 tiles at coarse, depending on the reading), and R2's failing assertion depends on assertion order. Two readings, for the advisor:

Option A, words:
> §3: Old (verbatim) "A tile whose query box meets the row's box receives those same bytes." New: "A tile whose key is in `tilesCoveringBbox(manager.gridFrame, manager.activeLevel, { xmin: 0, ymin: 0, xmax: 1, ymax: 1 })`, the row's box, receives those same bytes." §4.3 gains: "The session is started with `tileGridLevel: "coarse"`, and the canvas is mounted at 400 × 300 CSS pixels as `WorkingCanvas.wiring.test.tsx` mounts it. By reading: the first look's extent (0, 0)–(1, 1) gives a frame of base span 2 at origin (−0.5, −0.5) (`deriveTileGridFrame`, metre); at coarse a cell is 0.25; the auto-fit shows x −1/3 to 4/3 and y −0.125 to 1.125 (`fitViewStateForBbox`, margin 0.1), whose cover is 8 × 6 = 48 tiles, 16 of which receive the row. At the default level the same mount covers 14 × 10 = 140 tiles. The four assertions are made in the order listed; at the base the first two hold and the run fails at the third. The stop stands."

Option B, words: keep medium. Old (verbatim) "**Stop:** if the plan issues more than 64 tile queries, the work stops and goes to the advisor." New: "**Stop:** if the plan issues more than 160 tile queries, the work stops and goes to the advisor. By reading, at the default level and a 400 × 300 mount, it issues 140, and 64 receive the row." Option B also takes Option A's §3 routing sentence and its assertion-order sentence.

**E2. Evidence, before code. The restore check is unrunnable.** Evidence: §4.4.
> Old (verbatim) "the restore checked by `git diff --exit-code <base> -- frontends/shell/src/canvas/tileIngest.ts`" New: "the restore checked by `git diff --exit-code HEAD -- frontends/shell/src/canvas/tileIngest.ts`, with the product change committed before the first mutation"

**E3. Evidence, before code. Undeclared vertices in 2c and N2.** Evidence: §4.1; `batch` (default `verticesPerFeature = 1`). At 1 vertex per row, 2c's base total is 703 ≤ 900, so no plan runs and R2's prediction fails. N2's base evicts only `9:9`, and its head total is 801.
> Old (verbatim) "Then `0:0` delivers ids 1 to 3 at cap 900" New: "Then `0:0` delivers ids 1 to 3 at 100 at cap 900". Old (verbatim) "Then `0:1` delivers ids 1, 2, 3 and 50 at cap 900" New: "Then `0:1` delivers ids 1, 2, 3 and 50 at 100 at cap 900".

**E4. Evidence, before code. Run order and invalidators.** Evidence: §5.
> §5 gains: "Order: the tree first (`npm ci` in `renderer/bundle-viewer` and `frontends/shell`, then `npm run build` in `frontends/shell`); then R2, with the test changes alone on the tree and nothing committed; then the product change and its commit; then R1, R3, M1 to M3, the whole shell and the repository's checks." The invalidator list gains: "a mutation whose run fails, or passes, other than as §4.4 predicts; R3 failing any test; `npx tsc --noEmit` not exiting 0."

**E5. Evidence, before the row is committed. The operator row's bound.** Evidence: §9; `MAX_RESIDENT_VERTICES` 2,000,000.
> Old (verbatim) "open a file of 10,000 rows or fewer whose vertices are over half the render budget" New: "open a file of 10,000 rows or fewer whose vertices are over half the render budget and at or under it (`MAX_RESIDENT_VERTICES`, 2,000,000)"

**C1. Correctness (wording: an untrue statement of what the code does), before code.** Evidence: §2.5's new comment and §2.1; `trimBatchToVertexBudget` returns `ids.slice(0, count)`. The trim cuts every row after the break, held or not. "Rows still held" reads inverted against §2.2, whose verdict counts rows with no owner. These are not the human's words; they are the architect's form text.
- Old (verbatim) "After eviction the verdict is taken again on the rows still held, so the ceiling rests on the admission's own arithmetic." New: "After eviction the verdict is taken again on the rows with no owner, each owner read afresh, so the ceiling rests on the admission's own arithmetic." Clause check: the verdict runs after eviction and counts rows with no owner (§2.2); `ownerOf` is read after eviction (§2.3).
- Old (verbatim) "The trim gives a held row no cost, so a trim cuts only rows that would be admitted, and `overBudget` is true only when such a row is cut." New: "The trim gives a held row no cost, so it stops only at a row not held that does not fit, and `overBudget` is true only when such a row is cut; the rows after it are cut with it, held or not, as before." Clause check: the break condition holds by §2.3; over-budget implies the new rows exceed what remains, so the trim breaks; `slice(0, count)` is the prefix.
- Old (verbatim) "A trim that cut held rows would lose their suppressor records, so held rows are kept in the batch, not filtered out before it." New: "Held rows are kept in the batch, not filtered out before it, because `addBatch` records a suppressor only for a held row it sees; a held row after the trim's cut is cut with it, as today, and its tile is then marked partial." Clause check: `addBatch` records suppressors in its per-row loop under `idOwner.get(id) !== tileKey`; a trimmed batch reaches `addBatch(…, true)`, which marks the tile partial through `markTileResidentEmpty`.

**D1. Documentation, before code.** Evidence: §4.2. Once the RECORDED MUTATION line is replaced by M1, the second OBSERVED line ("the marked test FAILED, Error: Expect test to fail") reads as M1's observation.
> Old (verbatim) "its RECORDED MUTATION line is replaced by M1 below;" New: "its RECORDED MUTATION line and both OBSERVED lines stay as history with the RECORDED EXPECTED FAILURE line; M1 is written as a new RECORDED MUTATION line after them;"

**D2. Documentation, before code.** Evidence: §4.4 and §5; `hasMutationMention` in `verify-mutation.mjs`. The prediction that verify-mutation exits 0 rests on comments the form never asks for. The tool claim names no commit.
> §4.4 gains: "Each new test carries a `RECORDED MUTATION` comment naming its mutation (M1 for 2c, N2, R and the session test; M2 for 2b) within 500 characters of its `it(` line, the window `hasMutationMention` in `scripts/plan/verify-mutation.mjs` reads at 0455abfe."

**D3. Documentation, before the merge.** §1 does not state the template's negative space: no ADR amended (ADR-028 cited and kept), no wire change.

**D4. Documentation, before code.** §4.3's fake-canvas alternative should say:
- its `pushTileBatch` decodes with the real `decodeBatch`, or else names what builds the batch;
- its `getResidentCounts`, `isTileCompleteInCandidateSet`, `isTilePartial` and mark methods read the same `TileResidentSet`.

## Files read (under D:/wt/read-c3gate-1217)
- whole:
  - `governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md`
  - `frontends/shell/src/canvas/tileIngest.ts`, `tileIngest.test.ts`, `tileResidentSet.ts`
  - `frontends/shell/src/residency/candidateArmSession.refillKeepsView.test.ts`
  - `frontends/shell/src/testUtils/partsOfPolygons.ts`
  - `state/directives/…adv-2026-12-16-43-…md` and `…adv-2026-12-16-39-…md`
- in part:
  - ADV-2026-12-16-35 item 4; ADV-2026-12-16-24 item 2;
  - the seam form (§5 and Amendment 1); the seam build reviewer's report (the mutation and shape paragraphs, a grep of the rest);
  - `docs/PREREGISTRATION-TEMPLATE.md` (the full form, classes 1–9);
  - `WorkingCanvas.tsx` (`protectionSetFor`, `anyPartialInView`, `fitToExtent`, `shownViewportBbox`, `pushTileBatch`, `applyTileViewportContext`, `isTileCompleteInCandidateSet`);
  - `WorkingCanvas.wiring.test.tsx` (its header, `mount`, RK-C's setup, a grep of the rest);
  - `candidateArmSession.ts` (`isFillComplete`, `emitResidencyStatus`, `hasHeadroom`, the manager's callbacks, `ingestAndMaybeEstablishFrame`, the untiled sink, `handleViewportChange`);
  - `candidateArmSession.test.ts` (F10's test name, by grep);
  - `limits.ts` (its exports); `tileGrid.ts` (`deriveTileGridFrame`, `MIN_ANCHOR_SPAN`, `cellSizeForLevel`, `tileDistanceToPoint`, `tileCoverForBbox`); `tileGridConstants.ts` (by grep);
  - `extent.ts` (`fitViewStateForBbox`); `viewportBbox.ts` (`computeAuthoritativeViewportBbox`); `testUtils/attributeBatchIpc.ts` (`ring`, the signature);
  - `frontends/shell/package.json` (its scripts); `scripts/plan/verify-mutation.mjs` (its header, `parseArgs`, a grep);
  - `frontends/shell/MANUAL-WALKTHROUGH.md` (fixture rows, by grep); `kernel/tests/manual_walkthrough_fixtures.rs` (two generator specs, by grep);
  - the headers of `docs/09` and ADR-019 and ADR-020;
  - `tileIngest.ts` at 25ab5a28, by `git show`.

REPORT PATH: state/consults/gates/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-form-gate-reviewer.md

No call was refused.
