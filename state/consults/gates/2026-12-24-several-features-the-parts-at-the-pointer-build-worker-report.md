SF REPAIR: STOPPED at step 9: verify-quotes and verify-mutation exited 1, so I did not publish. Both failures are in the record comment above one new test, SF35 in WorkingCanvas.wiring.test.tsx. The work is committed locally at 58f4928302555527f54c8ee9f2ca95467177c1fa, one commit, nothing pushed. origin's branch still reads a484029dbf00d54b7d7d52f82f40ec031638aec3.

Counts that would have gone on the first line:
- New unit tests: 10 of 10 (SF31 to SF40).
- Mutations red as named: 36 of 39. The 3 that stayed green are SF35-c (rewrote its edit and the rerun went red), SF36-d (strengthened once, then red) and SF36-g (still green, equivalent, explained below).
- Suite: green at the first run, 22 of 22 steps.
- Cost option ends: yes. Answers equal with every layer drawn: 31 of 31 (22 + 9).
- Lines product 255 of 270 (added plus removed); others 561 of 620.
- Suites green: 7 of 7. Six ran through npm and one through node (see departure 1).
- Exits: typecheck 0, tests 0, build 0, cites 0, quotes 1, test-claims 0, verify-mutation 1.

## The two failures, quoted as the checks print them (logs r-27 and r-29 in `D:/wt-data/sf-repair-1224/w`)
- Quotes: `FAIL — quote not found: frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx:1333 "SF35: the installed library has layerManager, updateLayers and needsUpdate, on the real…"`. Final line: `verify:quotes FAIL — 1 not found, 0 baseline entry error(s), 0 hash-reference error(s), 0 hash-baseline entry error(s), 0 ruling-cite error(s):`.
- Mutation: `MISS frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx:1333 — js test "SF35: …"`. Final line: `verify:mutation FAIL — 1 of 55 new test(s) have no recorded mutation naming them.`

Causes, read from the scripts. I edited nothing after the failure, and the check scripts were not edited.
- verify-quotes treats the text `reads:` as a trigger word. My OBSERVED line for SF35 contains the assertion label "…the names the look reads: expected false to be true". The test's name string right after it then counts as a quotation to find, and it is not found.
- verify-mutation wants the whole test name within 500 characters of the word "mutation". My SF35 RECORDED MUTATION comment names only the first part, "SF35: the installed library has layerManager, updateLayers and needsUpdate". The other nine records name the full name.
- Proposed fix, comments only: write the full SF35 name in its RECORDED MUTATION line, and reword the OBSERVED line so that `reads:` does not appear. For example, quote the label as `"deck 9.3.9: the names the look reads"` and give the false-for-true message outside the quotes. It needs one more commit, since I may not amend. Please say how you want it done.

## Departures and readings
1. **`e2e:source-changed` has no npm script.** `package.json` defines none, so `npm run e2e:source-changed` failed with `Missing script: "e2e:source-changed"` (log r-24, exit 1). Form L says to name the script if it has another name. The driver is `frontends/shell/e2e/source-changed.mjs`, so I ran it directly with `node` in its own hold (r-25). It was green: S1 to S5c and fixture-integrity all PASS, exit 0, no app left. Your call whether that counts as the seventh suite.
2. **`wide-decimal.parquet` was missing at the suite's default path** under the main checkout's `target`. I generated it in my worktree with `generate_the_wide_decimal_fixture` (r-22, exit 0). Its sha256 is 0b1c41cf3d367fa402de0374294eb407d4856f0980b27f8c99dc1af3c27da28a, the same as stage C's passing run. I ran the suite with `SPATIAL_E2E_WIDE_DECIMAL_FIXTURE` set to `D:\wt\sf-build-1222\target\fixtures\manual-walkthrough\wide-decimal.parquet`. It passed (E-OPEN, E-FILTER, E-REOPEN and FIXTURES all PASS).
3. **Cost option in two invocations.** The harness has no single option covering all 31 places. I added the nested file to the dense set. `--cost --warmup 2 --trials 3` covered 22 places and `--cost --dense --warmup 2 --trials 3` covered 9 (the seven plus the two of part H). Both ended with "every place gave its declared answer…". No "not made" appeared. No figure is given. I added no switch for part I items 2 and 3, so the tester of the timed run must handle those.
4. **OBSERVED records** cite base `a484029dbf00d54b7d7d52f82f40ec031638aec3` "on the uncommitted tree". Nothing was committed while the mutations ran.
5. **SF31, SF32 and SF40 could not compile before the change.** `pickParts.ts` and `pickPartsLayer` did not exist. SF33, 34, 36, 37, 38 and 39 were seen red before the change (r-02). SF35 tests the installed library and was green by nature.
6. **SF35's three mutations edit the test file itself.** A class without `updateLayers`, a class without `needsUpdate`, and a deck.js text with no `layerManager` set. The first rerun of the last one stayed green because only the first occurrence was renamed. With every occurrence renamed it went red.
7. **SF36-d** was green at the first run. I strengthened the test once, so that it records whether the small layer was drawn in any pass. It then went red. **SF36-g** (keep the table after the look) is still green after one strengthening. The table is read only while a pick of ours stands, and each pick sets it, so no test can tell. I added one assertion and left it as equivalent.
8. **Generator mutation** (radius of line 7 taken as line 6's) failed at "each line lies outside the one before at every angle", with the file restored and sha256 equal. The mutated run panicked before writing, so the fixture on disk is from the unmutated run.
9. **`git -s`** added git's own sign-off line. The commit ends with the two trailers you gave.

## Numstat against a484029 (adds, deletes)

| File | Adds | Deletes |
|---|---|---|
| `e2e/README.md` | 2 | 2 |
| `e2e/several-features.mjs` | 43 | 35 |
| `WorkingCanvas.tsx` | 98 | 25 |
| `WorkingCanvas.wiring.test.tsx` | 282 | 1 |
| `buildLayers.test.ts` | 31 | 0 |
| `buildLayers.ts` | 57 | 15 |
| `pickParts.test.ts` | 83 | 0 |
| `pickParts.ts` | 57 | 0 |
| `pickReach.ts` | 2 | 1 |
| `manual_walkthrough_fixtures.rs` | 79 | 3 |

Every file is in part J's table. The wiring test alone is over its 220 row, but the sums are under the limits.

## Mutations
- **Unit tests** (r-06 and r-07). Each was run apart on a copy, with sha256 equal after restore, and the failing assertion is quoted in the OBSERVED line beside each test.

| Test | Mutations |
|---|---|
| SF31 | a, b |
| SF32 | 1 |
| SF33 | a, b |
| SF34 | a to d |
| SF35 | a to c |
| SF36 | a to g |
| SF37 | a, b |
| SF38 | 1 |
| SF39 | a to c |
| SF40 | a, b |

  Changed lines are in r-06 and r-07. The edits are `reach 0`, `first vertex only`, `count rows`, `gpuOrdinal: info.index`, `drop checkPickCeiling`, small layer passes in the map / in deck's pick / with every layer / a layer with no resident batch refused, each of the five fallback conditions dropped, the failure-while-picking case kept, the table kept after the look, the redraw flags cleared always or never, batches reversed, part E's condition dropped / applied also while an answer stands / applied to polygons, and another line width or point radius.
- **E-SF-DRAWN** (r-10, r-11), recorded in the harness comment. Table never set (`table = rows;` taken as `table = null;`): `…did not draw exactly one layer in each pass`, "drawn":0 of "asked":212. Table and data reversed (`rows.reverse(); data.reverse();` before `checkPickCeiling`): the answer differed, ids ["999948","999949"] against ["999949","999948"]. Both red and restored.
- **Generator**: as in departure 8.

## Library names as found (@deck.gl/core 9.3.9)
- `Deck.layerManager` is set in `dist/lib/deck.js` as `this.layerManager = new LayerManager(…)`.
- `LayerManager.needsUpdate()` and `LayerManager.updateLayers()` exist on the class.
- SF35 checks all three in the installed library.

## Sights
Each answer is whether I saw it, yes or no.
- **Section 8**
  - Items 1 to 14: no.
  - Item 3: `deck.pickMultipleObjects` appears only inside `pickPassAt`.
  - Item 9: the only removed line in the tests is an import line, extended.
- **Part M**
  - M1: no new use. The three names are used only in `pickPassAt`. Elsewhere the existing dev-only `capturePixels` hook still calls `layerManager.updateLayers`; I changed only its comment.
  - M2, M3, M4, M5, M6, M7, M8: no. There is no dependency or lockfile change, and no branch on a file's name or size.

## Records (all in `D:/wt-data/sf-repair-1224/w`)
- **Holds:** m-01 to m-25. Each ran floor.sh at start and end, and every floor check printed "/c above floor" and "/d above floor". No exit 95 and no hold exit 96 to 99.
- **App checks:**
  - appfree.sh returned 0 before every launch.
  - The suite's own run did not need a warm-up (no attach-wait end).
  - Cleanup after each run stopped only the root processes of sf-build-1222, and "left after: 0" each time.
  - The app log folder was listed by name only.
- **Suite runs:**
  - several-features, whole: r-09, exit 0.
  - cost: r-12 and r-13, exit 0.
  - e2e:selection: r-17, 18 PASS 0 FAIL.
  - e2e:regression: r-18.
  - e2e:attributes: r-19, 2 PASS.
  - e2e:table: r-20, 4 PASS, with `SPATIAL_E2E_FILTER_ZONE_COUNTS=[402, 392, 389, 421]`.
  - e2e:command-bar: r-21.
  - e2e:wide-decimal: r-23.
  - source-changed: r-25.
- **Gate runs:**
  - typecheck: r-03, which failed with TS2783 and was fixed, then r-14 (exit 0).
  - tests: r-15, 148 files, 1833 passed plus 1 expected fail.
  - build: r-16.
  - cites, quotes, test-claims, verify-mutation: r-26 to r-29.
- **Worktree and local copies:** git status in `D:/wt/sf-build-1222` is clean. Mutation copies named `mut-copy-*` remain in `w`; I removed nothing.

## Nested file's two places (answers recorded, not declared)
- "half way out": hover several, click a list of 20 plus "more". Equal with every layer drawn.
- "centre": hover nothing, click nothing. Equal.
- `lines-nested-2k.parquet` is 16,136,217 bytes.

## For the tester of the timed run
- The nested file is part of `--dense`, so that is nine places.
- Main's rests and clicks were not timed again.
- No switch for part I items 2 and 3 was added.
- `wide-decimal.parquet` now exists in the worktree's own `target`.

REPORT PATH: state/consults/gates/2026-12-24-several-features-the-parts-at-the-pointer-build-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole as it arrived, (10308 bytes, sha256 dc79cfb8749863c0d94aaa6074a6a7012e65c762ec655e38d87cc6faa557a336). The custodian counted the commit with git, added plus removed: product 255, the others 561, every file in part J's table; the worktree is clean and the branch on the remote still reads a484029db. The stop is on the comment above one test: two checks ended red, one of them because it reads a printed message as a quotation from a document (ADV-2026-12-24-28). The quotations check, pointed at this report by hand, gives two misses: the line that quotes the last line of the check of mutations, and the line that quotes the printed message on the names the look reads. Both are printed output that the check takes for a quotation of a document; the records gate runs that check with no path named, and it does not read reports. Nothing is respelled (ADV-2026-12-24-29).
