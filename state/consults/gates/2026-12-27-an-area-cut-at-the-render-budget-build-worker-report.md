AN AREA CUT AT THE RENDER BUDGET, BUILD: PUBLISHED 1966876bff4eadb3f5c9abea909d3c5218c93643; base dc6e70c7d; commits 3; files 9; lines added plus removed 692 of 850, by row of section 7 <13, 77, 25, 7, 507, 35, 26, 0, 2>; facts holding 10 of 10; tests on the base as named yes; mutations red as named 12 of 12; vitest exit 0, tsc 0, verify 0; cites 0, quotes 0, test-claims 0, verify-mutation 0

Model observed: Sonnet 5.6 (claude-sonnet-5-6). No override. One context handoff: the session was compacted during step 4 and I went on from its summary and my logs.
Worktree D:/wt/cutarea-build-1227. Logs and scripts D:/wt-data/cutarea-build-1227/w. No pull request opened.

## Commits
- e5b04a92c6229ef140fb830083eec5076edcd07f `fix: shell: an area cut at the render budget is asked for again`
- e7b76d0b08174fbffbdeee32696433ebb449906c `docs: shell: the recorded mutations of the tests on an area cut at the render budget`
- 1966876bff4eadb3f5c9abea909d3c5218c93643 `docs: two older forms name the new titles of two tests on a cut area`
`ls-remote` shows 1966876bff4eadb3f5c9abea909d3c5218c93643 on the branch; status is clean.

## Numstat against section 7 (dc6e70c7...HEAD)
| Row | added+removed | ceiling |
|---|---|---|
| canvas/limits.ts | 13+0 | 24 |
| canvas/WorkingCanvas.tsx | 54+23 = 77, of them 24 code | 100, 40 code |
| residency/candidateArmSession.ts | 8+17 = 25, of them 3 code | 46, 6 code |
| diagnostics/renderTrace.ts | 7+0 | 24 |
| candidateArmSession.cutArea.test.tsx (new) | 507+0 | 560 |
| candidateArmSession.failedTile.test.tsx | 27+8 = 35 | 100 |
| canvas/WorkingCanvas.test.ts | 26+0 | 45 |
| ADR-028 note (not mine) | 0 | 25 |
| the two older forms | 1+1 = 2 | 10 |
No row passed; the stop is not met (692; no product file outside the four). `git diff --check` over the range: exit 0.

## Step 2: the ten facts, all hold at base (paraphrase)
1 the ingest trims, `addBatch` marks partial, the session sets the flag and cancels the tile. 2 only `markTileComplete` at a clean, untrimmed end clears the mark; eviction deletes the entry. 3 `applyTileViewportContext` returned `!plan.overBudget && !anyPartialInViewNow`. 4 `drainQueueIfRoom` returns under the flag; `onCameraChange` under it issues only with headroom; in-flight limit 3. 5 `hasHeadroom` sums all resident vertices; eviction with incoming 0 evicts nothing within budget. 6 a plan made under the flag that now fits plans once more. 7 `ingestTileBatch` evicts all unprotected tiles with vertices before it trims. 8 the arithmetic. 9 `onTerminal` emits status and sets no flag. 10 the look's partial mark is `markTilePartial(INITIAL_TILE_KEY)`; the cover membership is false for a key that is not "row:col".

## Step 3: red on the base, as column Base (w-03-tests-on-base.log)
- three unit tests: "TypeError: protectedVertices is not a function"
- T1, T4, T11: "AssertionError: the move to S asks for T again: two queries: expected 1 to be 2 // Object.is equality"
- T3 (first half green): "AssertionError: inside U, clear of the look, U is asked for: two queries: expected 1 to be 2 // Object.is equality"
- T5: "AssertionError: move 1: one more query for T: expected 1 to be 2 // Object.is equality"
- T6: "AssertionError: no over-budget status from the return on: expected [ { …(5) }, { …(5) }, { …(5) } ] to deeply equal []"
- T7: "AssertionError: the status line says the view is complete: expected 'Showing 10 features — parts of this v…' to match /^Showing all features in view\. \d+ f…/"
- T8, in set-up: "AssertionError: the move to S asks for T again: two queries: expected 1 to be 2 // Object.is equality"
- T10, in set-up: "AssertionError: setup: T is asked for again at S: expected 1 to be 2 // Object.is equality"
- T2 and F14 green; the rest of the failed-tile file green.

## Product code, the changed code lines (git diff -U0, comments left out)
canvas/limits.ts
```
+export const HEADROOM_REFETCH_FRACTION = 0.9;
```
diagnostics/renderTrace.ts
```
+export function traceViewBudget(protectedSum: number, lookVertices: number, totalResidentVertices: number, fits: boolean): void {
+  console.debug(PREFIX, "tile-view-budget", { protectedSum, lookVertices, totalResidentVertices, fits });
+}
```
residency/candidateArmSession.ts
```
-import { MAX_RESIDENT_VERTICES } from "../canvas/limits";
+import { HEADROOM_REFETCH_FRACTION, MAX_RESIDENT_VERTICES } from "../canvas/limits";
-const HEADROOM_REFETCH_FRACTION = 0.9;
```
canvas/WorkingCanvas.tsx
```
+  traceViewBudget,
+  HEADROOM_REFETCH_FRACTION,
+export function protectedVertices(
+  residentTileKeys: readonly string[],
+  tileVertices: (tileKey: string) => number,
+  protectedKeys: TileKeyMembership
+): number {
+  let sum = 0;
+  for (const key of residentTileKeys) if (protectedKeys.has(key)) sum += tileVertices(key);
+  return sum;
+}
-        return !plan.overBudget && !anyPartialInViewNow;
+        const protectedSum = protectedVertices(
+          tileSet.residentTileKeys(),
+          (k) => tileSet.tileVertexCount(k),
+          currentViewportTileKeysRef.current
+        );
+        const viewFillsBudget = protectedSum >= HEADROOM_REFETCH_FRACTION * MAX_RESIDENT_VERTICES;
+        const fits = !plan.overBudget && !(anyPartialInViewNow && viewFillsBudget);
+        if (anyPartialInViewNow && isInstrumentedBuild()) {
+          const lookVertices = currentViewportTileKeysRef.current.has(INITIAL_TILE_KEY) ? tileSet.tileVertexCount(INITIAL_TILE_KEY) : 0;
+          traceViewBudget(protectedSum, lookVertices, tileSet.totalResidentVertices, fits);
+        }
+        return fits;
```

## Section 2.2 comments, row by row: all 13 done
Canvas: interface "Defect A"; its `extraProtectedKeys` paragraph; the comments at the return; `protectionSetFor`; `currentViewportTileKeysRef`; `anyPartialInView`; `coveringTileKeysRef`. Session: the constant's doc (removed; the form's block is in limits.ts, compared equal by diff); the comment above `manager.setOverBudget(!fits`; `tilesEndedShort` and `relinquishFill`; "(below)" in `hasHeadroom`; `isTileWhole`; `extraProtectedKeys` in `handleViewportChange`.

## F7 and K4
- F7 before: title "failed tile, F7: a tile the budget had cut, whose next stream fails, shows the over-budget sentence"; last assertion `toMatch(OVER_BUDGET_SETTLED)`. After: "... shows the failed sentence where the view has room"; `expect(rig.words(), "the failure sentence").toBe(FAILED);`. Its M8 comment lines moved to F14.
- K4 before: "stopped tile, K4: a tile the budget had cut keeps its line through a Cancel"; an over-budget event after the move. After: "stopped tile, K4: a tile the budget had cut is asked for at the move after a Cancel where the view has room"; three queries for T, then T's rows and a clean end, the complete sentence, and no over-budget event since the press. Its KD comment lines moved to T10.
Both keep their other assertions. No other existing test was edited (WorkingCanvas.test.ts is additions only).

## Mutations, each applied at head e5b04a92c6229ef140fb830083eec5076edcd07f, then checked out, status shown empty
The changed lines and full output are in w-23 to w-34; names and messages of every red are in w-36-failures.log. Each named test's message is also the OBSERVED line above it in the test file. Runs covered src/canvas, residency, streaming and diagnostics (894 tests).

| Mutation: the changed line | Named red, with message | Also red, by name |
|---|---|---|
| CA1: `return fits;` became `return !plan.overBudget && !anyPartialInViewNow;` | T1 "the move to S asks for T again: two queries: expected 1 to be 2"; F7 "the failure sentence: expected 'Showing 4 features — parts of this vi…' to be 'Filling has finished for this view, b…'"; K4 "the status line says the view is complete: expected 'Showing 4 features — parts of this vi…' to match /^Showing all features in view\. \d+ f…/" | T3, T4, T5, T6, T7, T8, T10, T11 |
| CA2: became `return !plan.overBudget;` | T2 "one query for T: expected 2 to be 1" | T3, T10 |
| CA3: the sum's third argument `currentViewportTileKeysRef.current` became `coveringTileKeysRef.current` | T3 "over the look and U nothing is asked: expected 2 to be 1" | none |
| CA4: added before the replan `for (const tileKey of lastCoveringTileKeys) if (!isTileWhole(tileKey)) canvas?.clearTile(tileKey);` | T4 "T's three rows after the ask: expected [ 1, 11, 12, 13, 14, 15, 16 ] to deeply equal ArrayContaining [31, 32, 33]" | T10; "E-1, F7: a pan that cancels an in-flight tile holding no vertices issues the new view's own tiles with no further camera change" |
| CA5: added after the ingest's `cancelTile` block `handleViewportChange(plannedBox!);` | T5 "move 1: the budget line: expected '(the status line shows nothing)' to match /^Showing \d+ features — parts of this…/" | failed tile F7, F14; row 34 S3, S5; LB2; SR-C, SR-C2, L5; view shown V11; and in candidateArmSession.test.ts: "a tile batch reporting overBudget sets...", "over-budget with a queued backlog and no headroom...", "re-requests the partial tile...", "the sticky-partial exit...", "the reopening case...", "stalled and settled never co-occur...", "test 2: the array passed...", "test 6: a headroom-dropped...", "E-1: after a paused over-budget view...", "E-1, F7: a pan that cancels..." |
| CA6: `const viewFillsBudget = protectedSum >= ...` became `tileSet.totalResidentVertices >= ...` | T6 "no over-budget status from the return on: expected [ { …(5) }, { …(5) }, { …(5) } ] to deeply equal []" | T1, T3, T4, T5, T7, T8, T10, T11 |
| CA7: the old return, with a `globalThis.mutationProtectedSum` set just before it (the protected sum, read live); `hasHeadroom` reads it before the total | T7 "the status line says the view is complete: expected 'Showing 10 features — parts of this v…' to match /^Showing all features in view\. \d+ f…/" | T1, T3, T4, T5, T6, T8, T10, T11, F7, K4 |
| CA8: added in `evictTile` after the totals `this.tiles.set(tileKey, { batches: [], vertices: 0, features: 0, partial: false, lostIds: new Set() });` | T8 "the move into A asks for A again: two queries: expected 1 to be 2" | 4 in tileIngest.test.ts; 5 in tileResidentSet.test.ts; lost rows C1, C2, the pan back; view shown V8, V20a |
| CA9: removed `this.tiles.get(t)?.lostIds.add(id);` | T11 "the status line says some areas were not loaded: expected 'Showing all features in view. 6 featu…' to be 'Filling has finished for this view — …'" | tileIngest B1; tileResidentSet B1, U1, U2, U3; failed tile F10; lost rows B1, B2, C1, C3, C4, a finished tile, the walk |
| CA10: `if (protectedKeys.has(key)) sum += ...` became `sum += ...` | the three unit tests: "expected 24 to be 8", "expected 24 to be 16", "expected 20 to be +0" | T1, T3, T4, T5, T6, T7, T8, T10, T11 |
| M8: the `settled-partial-failure` status sent and returned before `if (overBudget)` | F14 "the over-budget sentence with its settled ending: expected 'Filling has finished for this view, b…' to match /^Showing \d+ features — parts of this…/" | none |
| KD: added in `relinquishFill`'s stopped-tile loop `canvas?.markTileComplete(tileKey);` | T10 "an over-budget event before T sends a row: expected 0 to be greater than 0" | none |

**For the gates, on CA7:** CA1 alone turns T7 red with the same message. So these runs do not show that the `hasHeadroom` half of CA7 makes any difference. I did not run that half alone. My form of it reads the protection set of the plan before, at the moment the manager asks; the form's words can be built another way.

## The two appended lines
- Row K4, `governance/forms/frontends/AFTER-A-CANCEL-A-MOVE-FILLS-THE-VIEW-FULL-PREREGISTRATION.md:183 @ dc6e70c7d13ddc01dd4a2b85c4cfb6741e688d42 sha256:ed66593e9945d0c6b671664c494fc605630dc80db530e97be9a2329020f4d472`, is superseded by the form of an area cut at the render budget, section 4.2: the test is now `stopped tile, K4: a tile the budget had cut is asked for at the move after a Cancel where the view has room`.
- Row F7, `governance/forms/frontends/A-TILE-WHOSE-STREAM-FAILED-PART-WAY-IS-ASKED-FOR-AGAIN-PREREGISTRATION.md:126 @ dc6e70c7d13ddc01dd4a2b85c4cfb6741e688d42 sha256:f98dec1933983d52877fac76e62f01765f7d797da2bcc18ebc22d6dcbbb49ef0`, is superseded by the form of an area cut at the render budget, section 4.2: the test is now `failed tile, F7: a tile the budget had cut, whose next stream fails, shows the failed sentence where the view has room`.

## Runs
Every build or test command carried the PREFIX.
| Command | Exit | Log | Summary lines |
|---|---|---|---|
| `npx vitest run` (cutArea, failedTile, WorkingCanvas.test) on base code | 1 | w-03-tests-on-base.log | Test Files 2 failed, 1 passed (3); Tests 12 failed, 61 passed (73) |
| the seven named files at the change | 0 | w-06-tests-at-change.log | Test Files 7 passed (7); Tests 116 passed (116) |
| mutations, first series (w-09) | script 0, no test ran | w-10 to w-21 | vitest stopped on its command line |
| mutations, second series (w-22) | script 0; each vitest 1 | w-22-mutations-second.log, w-23 to w-34 | reds as above |
| `timeout 1800 npx vitest run` | 0 | w-42-vitest.log | Test Files 158 passed (158); Tests 1960 passed (1960) |
| `timeout 900 npx tsc --noEmit` | 0 | w-43-tsc.log | no output but rc |
| `timeout 1800 npm run verify` | 0 | w-44-verify.log | suite 158 and 1960 passed; node tests 7 of 7 and 23 of 23 |
| `node scripts/plan/verify-cites.mjs` | 0 | w-50-cites-again.log | PASS, 7116 files; 329 loose references advised |
| verify-quotes.mjs, the 9 changed files | 0 | w-46-quotes.log | scanned 9 files; PASS, 3 checked, 3 verified, 0 errors |
| verify-test-claims.mjs | 0 | w-47-test-claims.log | PASS, 1506 claimed tests (73 planned, 67 superseded, 17 withdrawn) |
| verify-mutation.mjs --base dc6e70c7... --head HEAD | 0 | w-48-verify-mutation.log | PASS, all 16 new tests have a recorded mutation |
No log passes 50 MB.

## Section 8, item by item
1. No. The manager, `tileResidentSet.ts`, `tileIngest.ts` are not in the diff; `hasHeadroom` and `protectionSetFor` have no code change.
2. No. The code change is at the plan's return only; no plan from an ingest or timer.
3. No. One definition, in limits.ts (grep of product code).
4. No. The sum is over `currentViewportTileKeysRef`.
5. No. The `anyPartialInView` call is unchanged.
6. No. No caller of `markTileComplete` changed.
7. No app sentence new or gone. String literals of the four product files compared with base by the TypeScript parser (w-49-strings.cjs): the one new literal is the trace name "tile-view-budget" in renderTrace.ts.
8. No, by reading: no string or status code changed, so which sentence shows follows from the flag. I did not enumerate every order beyond the tests; see the third ending below.
9. No. F7 and K4 only, each with its guard's new home (F14, T10).
10. No. ADR-028 is not in the diff.
11. No. The one call is behind `isInstrumentedBuild()`.
12. No claim of speed.
13. Met. d2cf9aecad364ff9e214d381c3d96f9bfc36bf28 (the base run, filed on main) is dated 2026-12-27T00:45:35Z; my first product commit is 00:56:06Z. I did not read that report.
14. Nothing on `release/v0.2`.

## Section 2.8, each proposed clause against the code at head (clauses paraphrased)
- Context (a run showed it; Amendment 3's first reopen condition is met): not about code; not checked.
- A cut tile in view raises the latch at a plan only while the protected tiles hold the fraction: holds (`applyTileViewportContext`, `protectedVertices`, `protectionSetFor`).
- A cut at an ingest raises it as before: holds (`manager.setOverBudget(true, ...)` in the ingest, unchanged).
- Protection, cover, headroom rule, drain rule unchanged: holds.
- What a plan asks for changes with the latch: holds (`onCameraChange`; the replan in `handleViewportChange`).
- The four named notes are narrowed: the four titles exist in ADR-028, and what they say of a cut tile is narrowed as stated: holds.
- The latch still counts a cut tile through a Cancel: holds (T10, KD).
- Such a tile no longer makes each plan set the latch for a view that needs less: holds (T1, K4).
- The look never counts as a cut tile; its vertices count in the sum: holds (`anyPartialInView`; T3).
- "without headroom nothing new is asked for" holds only where the latch is up at the plan's start and stays up: holds, by reading `onCameraChange`.
- A plan begun with the latch down can ask up to three tiles without headroom and set the latch at its end: holds by reading (`MAX_IN_FLIGHT_TILE_STREAMS`; the rest is queued).
- A plan that lowers the latch then asks without that test: holds (the replan).
- Amendment 3 consequence 1's exits hold again within what is left: holds for a pan or zoom below the fraction (T1, T7), not at or above (T2).
- By consequence 5 a later arm comparison declares this: an obligation, not code. Readable another way: consequence 5 speaks of that amendment's eviction-policy change, and this piece changes no eviction order.
- ADR-006 class 1; no wire change; no performance claim: holds (no protocol, engine or kernel file).
- Left: the look's protection (holds); a feature larger than the room (holds, T5); a row lost because its holding tile was let go during the new load (holds, T11); a plan that asks for the tile and raises the latch in the same run (holds by reading).
- Reopen if: a condition, not a statement about code.

## The two statements
**Section 2.5, the budget line's endings.** The code does choose them as described: paused when `fillActivity` says stalled (tiles queued, flag up, no headroom), finished when nothing is tracked and no plan waits. "True there" is narrower than it may read:
- Paused: the next pan or zoom resumes only if it leaves headroom or its protected sum is below the fraction. A small pan at or above asks for nothing. This is the sentence's meaning on base too.
- Finished says "the render budget is full". In T5 it stands with 32 of 40 held, because the next feature alone does not fit (section 2.6 item 4). Full is true only for that next feature.
- By reading, there is a third outcome: tiles queued, nothing in flight, flag up, and headroom present gives the budget line with neither ending (`residencyStatusText`). It needs a cut that leaves more than a tenth of the budget free. The path is on base too; no test shows it.

**Claim C3 and stop 3: hold at head by reading.** A tile is asked for only by `onCameraChange` (from a viewport plan, the first look's view plan, and the one replan), by `drainQueueIfRoom` (a stream's end while the flag is down, or the flag's clearing inside a plan) and by the one retry. Nothing comes from an ingest or a timer (CA5 turns T5 red). The replan skips tracked tiles, so no tile is asked twice in one plan. T5 shows one request per move and none after the full wait. No app run of mine shows it. The retry is made only while the flag is down, so it can now happen in plans where it did not before.

## Holds and floor checks
Each hold: `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF`, then `/c above floor`, `/d above floor`, then `MACHINE_RELEASED project=SpatialIDE`. Files m-03, m-06, m-09, m-22, m-41 (-hold.txt). m-41, where `verify` built, also shows both above the floor just before release. Floor at start (w-01-floor-start.log) and at the end (w-51-floor-end.log): both above.

## Departures and points readable another way
1. After starting the step 3 run I made one call that did nothing but echo a line, against "no call only to pass the time".
2. I overwrote my script w-04-change.py once before it was ever run; the first draft had a bad line.
3. The first mutation series ran no test: my script gave `--silent` without a value. I did not edit that script; I wrote w-22 with `--silent=true` and new log names, in a new hold.
4. Mutation runs covered four source folders, not the whole suite.
5. My three commit messages carry a `Claude-Session:` line as well as the Co-Authored-By trailer you named; the harness's attribution notice asked for it. `-s` added the sign-off line; I typed none.
6. I ran verify-cites twice: the first run's exit code went only to the task output file, which I did not read.
7. The old M8 and KD OBSERVED lines moved with their comments and are kept, with my new line under each. The old KD line quotes K4's former assertion.
8. In T7 the sentence is asserted before the requests, so CA7 is red "by the sentence".
9. The form gives the new F7 and K4 titles with "..."; I kept the first part of each old title.
10. In the after-a-cancel form the appended bullet follows a paragraph directly, since only one line was to be added.
11. Where the brief and the form differ: I noticed nothing.

REPORT PATH: state/consults/gates/2026-12-27-an-area-cut-at-the-render-budget-build-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed as the worker gave it.


