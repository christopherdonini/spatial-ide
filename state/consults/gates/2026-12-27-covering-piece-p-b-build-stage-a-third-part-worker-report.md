COVERING P-B STAGE A: PUBLISHED 050e54d8a8960f693b1cc304b30076ab30bfe763

Counts: base 4667f654; commits 6; files 37 of 51; product 412 of 520; tests 1458 of about 2,430; existing files that took the shared default 12 of 18; facts of §0 held 10 of 10; red at the base as predicted 24 of 24; shell tests exit 0 (1995 of 1995); typecheck exit 0; build exit 0; mutations red as named 41 of 41 (two after my M22 and M36 were redone, one after S5 was strengthened); strings found 4 of 4; sights clear 14 of 14; cites 0; quotes 0; test-claims 0; verify-mutation 0.

## The two tests (Amendment 6), `frontends/shell/src/residency/candidateArmSession.test.ts`
| Test | Reading | Before | After |
|---|---|---|---|
| a GENUINE untiled failure | 1, before the failure | true | false |
| | 2, after the look's failure | true | true, behind the wait |
| | 3, after the new plan | true | true, behind the wait |
| an orphaned previous-generation untiled stream's late failed terminal | 1 | true | false |
| | 2 | true | false |
| | 3, added: `completeUntiledLook()`, the wait | none | true |

No title changed and no third test. The three files passed, 141 of 141.

**The two mutations**, each alone, restored by copy, sha256 of candidateArmSession.ts equal after each (81f9c6549fb0…):
- a. Added `if (wasCurrent && terminal.kind !== "Completed") { failedCoveringTerminals.set(INITIAL_TILE_KEY, terminal.kind); }` after the superseded log line. 97 passed, 1 failed: the GENUINE test, at its second reading (false where true is expected).
- b. `const wasCurrent = untiledStreamHandle === stream && lookGeneration === untiledLookGeneration;` became `const wasCurrent = true;`. 95 passed, 3 failed:
  - the orphaned-superseded test, at its log check (no call carrying "superseded");
  - "an orphaned previous-generation untiled terminal never triggers the M-1 re-emit …" (one emit where none is expected);
  - "U-FL2 (d): no plan at an orphan's terminal …" (a plan reached the canvas).
  - Whether the added reading stays green under b was not observed: the test stops at the log check before it.

**Comment lines replaced** (old, then new):
- Test 1. Old:
```
      // A plan whose entire (tile) covering set is trivially complete (every tile alreadyResident) --
      // `isFillComplete()` reads `true` here (its own scope excludes the untiled stream entirely, M1's
      // own design), proving the LATER `false` reading below is caused by the failure, not by anything
      // this plan itself left incomplete.
```
New:
```
      // A plan whose entire (tile) covering set is trivially complete (every tile alreadyResident). The
      // fill reads not complete here all the same: `sh_2` is open, the statement for the unplaced rows is
      // not asked while a look runs, and `isFillComplete()` needs its answer. The readings below, each
      // after a wait, come after the look's end, and show that its failure adds nothing to the count.
```
- Test 2, first. Old: `      // A plan runs against gen3's own current frame -- trivially complete (every tile alreadyResident).`
  New:
```
      // A plan runs against gen3's own current frame -- its tiles are trivially complete (every tile alreadyResident). The fill
      // reads not complete: gen3's own look ("sh_2") is open, so the statement for the unplaced rows is not asked.
```
- Test 2, second. Old: ``      // one, so the log check below, which names the terminal superseded, is what carries the guard on `wasCurrent`.``
  New:
```
      // one, so the log check below, which names the terminal superseded, is what carries the guard on `wasCurrent`. The fill still
      // reads not complete here, gen3's look being open.
```
- Added before the new reading: `      // The current look ends clean: the statement is asked, and once it is answered the fill reads complete.`

**The waits now** (`await flush();`, by line):
- candidateArmSession.test.ts, second part:
  - 1030 keeps every relinquish-cancelled tile incomplete…
  - 1482 plan1 issues A+B…
  - 1917 the reopening case
  - 2136 relinquished is never settled
  - 2274 M1: over-budget + no-headroom skip
  - 2354 cancelPendingViewportChange
  - 3573 the zero-row terminal
  - 3601 a terminal that DID deliver a batch
  - 3619 a failed terminal marks nothing
  - 4072 U-FL1 / the U-FL2 block (my earlier report called the U-FL2 one (g))
  - 4112 U-FL3
  - 4130 U-FL5
  - 4170 U-FL6
- candidateArmSession.test.ts, this part: 3347 and 3354 (GENUINE), 3417 (orphaned).
- candidateArmSession.refusal.test.ts: 278 (SR-A4) and 307 (SR-A-control); the file's other flushes were there before.

## The 41 mutations
Each applied alone, its test files run, restored by checkout, with the file's sha256 equal and status empty. Run at 7350025c8; M07, M09 and M27 again at af8e3f9af. Changed lines are in the `.diff` files of D:\wt-data\pb-build-1222\w\w-85-mut-a, w-87-mut-b, w-88-mut-c, w-95-mut-m22, w-102-mut-m36 and w-110-mut-s5.

| id | changed | named | red | what the named failure said |
|---|---|---|---|---|
| M1 | count read little-endian | W1, E3 | yes (E3 is stage B) | decoded terminal differs |
| M2 | length test removed | W1 | yes | RangeError past the DataView |
| M3 | `true` dropped from the query | S1, S2 | yes | statement never asked |
| M4 | tracked-tile guard removed | S1 | yes | asked while a tile was outstanding |
| M5 | no ask at a tile's terminal | S1, S2 | yes | statement never asked |
| M6 | `running` taken as answered | S3 | yes | a sentence at rest during the mint |
| M7 | S1 branch removed from the text | S4, S5 | yes | complete sentence shown instead |
| M8 | field not carried by the reducer | T2, S4 | yes | facts missing; complete sentence shown |
| M9 | facts dropped when count is zero | T1, S5 | yes | complete sentence with the limit set |
| M10 | tile limit not passed | S6 | yes | a fifth row held |
| M11 | stream cancelled at the share | S6 | yes | a cancel was sent |
| M12 | budget cut read as answered | S7 | yes | not the budget sentence |
| M13 | failure read as answered 0 | S8, S15 | yes | complete sentence after a failure |
| M14 | `unplacedAsked` not reset by a plan | S7, S8, S10, S13 | yes, all four | one ask where two are expected |
| M15 | missing column read as failure | S9 | yes | failure sentence shown |
| M16 | not cancelled in relinquishFill | S10 | yes | no cancel sent |
| M17 | sink tests none of stream, generation, attempt | S11 | yes | a late row drawn |
| M18 | session-ended test removed | S12 | yes | the end never told |
| M19 | `unplacedRowLost()` returns false | S13 | yes | no second ask |
| M20 | key not added to protection | Z2 | yes | the rows let go |
| M21 | fit guard removed | Z1 | yes | the rows started the fit |
| M22 | batch through the ingest; asked at the generation's start instead of at rest | S14 | yes | the grid frame's origin moved |
| M23 | budget cut asked again only with headroom | S7 | yes | no second ask |
| M24 | no ask at the end of the ingest | S17 | yes | statement never asked |
| M25 | attempt not compared after the mint | S16 | yes | a connection was made |
| M26 | share tested before budget | S7, second part | yes | stream not cancelled |
| M27 | lost read although more holds | S5, S6 | yes, after S5 was strengthened | not the S1 sentence |
| M28 | App passes true | A1 | yes | true where false is expected |
| M29 | describe's value not read | S9, first half | yes | no sentence shown |
| M30 | clearing send tests tiles alone | S17, second part | yes | budget sentence still standing |
| M31 | batch after the share still pushed | S6 | yes | a later row held |
| M32 | `more` from the row limit alone | S6 | yes | limit fact missing |
| M33 | beginIssue does not call the option | G1, S18 | yes | no "told" before the asks |
| M34 | cancelled after onCameraChange returns | S18 | yes | cancel not before the first ticket |
| M35 | cancelled at the head of every plan | S19 | yes | a cancel on a plan with no tile |
| M36 | giving way kept as a Cancel until a later plan | S18 | yes | one ask where two are expected |
| M37 | dropped tile marked empty | S20 | yes | complete sentence |
| M38 | rows let go on giving way | S18 | yes | row 9 gone |
| M39 | gave-way log not written | S18 | yes | zero log lines |
| M40 | key left in the latch's sum | S21 | yes | no third ask of the cut tile |
| LB7 | `tellLoadFailure` in the statement's terminal | LB7 | yes | a call of onLoadFailed |

**My first M22 and M36 were wrong instruments** (their runs stay in the logs):
- M22 added an ask at the generation's start and left the rest points asking. S14 was red only on the count of asks, not on the frame.
- M36 set `unplacedAsked` inside the plan, which the plan resets on its next lines, so it altered nothing and S18 stayed green (21 of 21).
- Both were redone as the form words them.

**What M36 showed about S18:** only its ticket-being-minted rig turns red. The first rig moves the camera again before the last tile ends, and that later plan allows the ask anyway.

**M27:** S5 first stayed green, because it held no row, so the key was never on the map. Strengthened once, in 892babce4 (one row delivered before the limit terminal; no assertion changed). M27 then turned S5 and S6 red. M7 and M9, which also name S5, stayed red.

**Supplementary, not of the form's 41.** K1b, I1, I2, U1 and U2 have no mutation in the form, so I added one each, and each turned its test red:

| id | changed |
|---|---|
| X-K1b | `unplaced_rows` always false |
| X-I1 | the tile-limit cut not said |
| X-I2 | a held row counted against the limit |
| X-U1 | a budget cut due with the flag up |
| X-U2 | facts given for count 0 with no limit |

## Runs
PREFIX heads every npm and vitest command. Logs are in D:\wt-data\pb-build-1222\w.

| Run | Result | Log |
|---|---|---|
| probe, `npm test` in the throwaway worktree | 12 files red; 139 failed, 1822 passed of 1961 | w-10 |
| base, wire and client | 2 failed, 26 passed | w-13 |
| base, new session file | 21 failed of 21 | w-25 |
| base, A1 | 1 failed, 25 passed | w-27 |
| second part: three files; typecheck; `npm test` | 139/2 failed; rc 0; 1993/2 failed | w-56, w-58, w-59 |
| this part: typecheck; three files; mutations a and b | rc 0; 141 passed; rc 0 | w-65, w-66, w-67 |
| step 6: `npm run typecheck`; `npm test`; `npm run build` | rc 0; **rc 1, 1993 passed, 2 failed**; rc 0 | w-71, w-72, w-73 |
| the two failed files alone | 2 passed, rc 0 | w-84 |
| mutation batches | rc 0 each | w-85, w-87, w-88, w-95, w-102, w-103, w-110 |
| **at the head**: typecheck; `npm test`; build | rc 0; 160 files and 1995 tests passed; rc 0 | w-116, w-117, w-118 |
| verify-cites | rc 0 (328 loose refs advised) | w-121 |
| verify-quotes `--show-cites` | rc 0: 512 checked, 480 verified, 30 baselined, 2 advisory | w-122 |
| verify-test-claims | rc 0: 1506 claims in 446 files | w-123 |
| moved-map `--check` | rc 0 | w-124 |
| verify-mutation `--base 4667f654… --head HEAD` | rc 0: 34 new tests named (it runs no mutation) | w-125 |
| strings and places (`node w-91-places.mjs`) | **rc 127** | w-92 |

- **The two step-6 failures** were both a 5000 ms time limit, in `src/admission/noCut2Language.test.ts` and `src/canvas/noCoordinateLeak.test.ts`. No cargo lock line stood beside them.
- **w-92's rc 127** is a Node assertion (`src\win\async.c`) at exit, after all output. Its own comparisons read 4 of 4 and 0 wrong lines. I neither edited nor reran it.

## Commits (added/removed)
1. 4dcef20c915fbd20403f14c11280ed00fdc49ed1 `feat: shell: a completed end that carries a count and a limit is read, and viewportQuery can ask for the unplaced rows (covering-shell-half-the-file-statements-rows-held-across-views-and-the-count-shown)`
   - skp/client.test.ts 10/1, skp/client.ts 6/4, streaming/transport.ts 7/5, streaming/wire.test.ts 28/0, streaming/wire.ts 9/0.
2. 225010bfb213178c32360b324dd8c1d06c8f25b5 `feat: shell: a reserved tile for the unplaced rows, with a share of its own and no automatic fit`
   - WorkingCanvas.tsx 19/11, WorkingCanvas.wiring.test.tsx 74/1, limits.ts 5/1, tileGridConstants.ts 4/0, tileIngest.test.ts 32/1, tileIngest.ts 23/10, renderTrace.ts 1/1, candidateArmSession.ts 2/1.
3. 7350025c8b435f4ce7fe1c01fe8e1f779902c0a0 `feat: shell: the rows no view can place are asked for once, held, and counted in the status line`
   - App.lateResult.test 13/1, App.streamFailure.test 7/6, App.tsx 1/0, App.viewShown.test 7/6.
   - candidateArmSession.* tests: cutArea, failedTile, firstLookPlace, fitAfterMove, lostRows, mintWindow, refillKeepsView and viewShown 2/2 each; loadFailed 15/0; refusal 4/2; test 38/11; unplacedRows 940/0.
   - candidateArmSession.ts 202/10, residencyStatus.test 41/1, residencyStatus.ts 28/11, unplacedRows.test 38/0, unplacedRows.ts 48/0.
   - tileViewportStreamManager.test 25/0, tileViewportStreamManager.ts 3/0, unplacedAnswer.ts 23/0, SKP-V0.md 1/1.
4. 892babce4ba4c6eff0dfae54424d958c9d4ae5fd `test: shell: the step of the row limit with a count of zero holds a row, so a lost row would be seen`
   - candidateArmSession.unplacedRows.test.tsx 2/0.
5. af8e3f9af87f7b6ef6a92a1ad10f27a4540a3acc `test: shell: the shared default answer is read from its bytes by the real decoder`
   - testUtils/unplacedAnswer.ts 9/1.
6. 050e54d8a8960f693b1cc304b30076ab30bfe763 `docs: shell: the recorded mutations of the unplaced-rows tests`
   - Comments only, added: App.lateResult 2, wiring 4, tileIngest 4, loadFailed 2, unplacedRows session 64, residencyStatus 4, unplacedRows 4, client 2, manager 2, wire 3.

ls-remote of `cut/covering-unplaced-rows` reads 050e54d8a; status is empty.

## Size against §7 (added plus removed, base...HEAD)
| Area | Actual | Row |
|---|---|---|
| transport 12, wire 9, client 10 | 31 | 63 (client over its own 8) |
| tileGridConstants 4, limits 6, tileIngest 33, WorkingCanvas 30 | 73 | 88 (tileIngest over 30) |
| unplacedRows 48, session 215, residencyStatus 39, App 1 | 303 | 306 (**session over 170, class 8**) |
| off the first table: renderTrace 2, tileViewportStreamManager 3 (amendments) | 5 | |
| **product, 13 files** | **412** | ceiling 520 |
| new session test 1006, unplacedRows.test 42, unplacedAnswer 31 | 1079 | **730, over the row, class 8** |
| wire, client, tileIngest, wiring, residencyStatus tests | 206 | 365 |
| existing files, A1, LB7, G1 | 173 | 265 plus amendments |
| **tests, 23 files** | **1458** | about 2,430 |
| SKP-V0.md | 2 | |

37 files of 51.

## Base and probe
- **What differs at the base from what §2 reads:**
  - `residencyStatusText` has a second parameter, `openedFromProject`.
  - The session has `tellLoadFailure`/`onLoadFailed` and `onTileRequestIssued`.
  - No `failedCoveringTerminals` set for `INITIAL_TILE_KEY`.
  - `shownViewIsPlanned`, `plannedBox`, `shownBox`, `viewShown`.
  - Row 34's `viewBox`/`cutOnlyOutsideView`.
  - `protectedVertices`/`isTileCutShort`.
  - The fit-after-move block and `lookRowsLetGo`.
- **Probe red files (failed tests):** App.streamFailure 1, App.viewShown 4, cutArea 10, failedTile 19, firstLookPlace 8, fitAfterMove 16, lostRows 10, mintWindow 8, refillKeepsView 1, refusal 17, session.test 25, viewShown 20.
  - Cause: these files' kernel mocks do not answer the new statement properly, so the session does not come to the rest they expect.
  - These 12 are the files that took the shared default.
- **Against §4's "There":** W1, K1b, A1 and S1 to S21 were seen red at the base. S14 and S21 failed because the statement was never asked. The "absent" ones (I1, I2, U1, U2, Z1, Z2, T1, T2, G1) were not run there.
- **Meeting points:**
  1. S1 stays behind `shownViewIsPlanned`; the exemption is not widened.
  2. `protectionSetFor` puts the reserved key in eviction's protected keys (Z2).
  3. No `failedCoveringTerminals.set(INITIAL_TILE_KEY` in the product; `openedFromProject` stays.
  4. and 5. A covering failure is a failed tile or a failed statement.
  6. The statement makes no `onLoadFailed` call (LB7).
  7. Only the current `skp/0.23` literal.
  8. No field added.
  9. The first look's guard is untouched.
  10. The latch sum leaves the reserved key out (S21).
  11. `lookRowsLetGo` is untouched.

## Product changes by symbol (under D:\wt\pa-build-1222\frontends\shell\src)
- `streaming/wire.ts` (code 6 branch of the terminal decode), `streaming/transport.ts` (`CompletedCounted` with `unread`, `rowLimitReached`), `skp/client.ts` (`viewportQuery`'s `unplacedRows`).
- `canvas/tileIngest.ts` (`tileVertexLimit`, `overTileLimit`), `limits.ts` (`MAX_UNPLACED_ROWS_VERTICES`), `tileGridConstants.ts` (`UNPLACED_ROWS_TILE_KEY`).
- `canvas/WorkingCanvas.tsx` (limit passed, fit guard, `overTileLimit` out, key added in `protectionSetFor`'s call, key left out of `protectedVertices`), `diagnostics/renderTrace.ts` (one line).
- `residency/unplacedRows.ts` (`UnplacedRows`, `isUnplacedRowsDue`, `unplacedFacts`).
- `residency/residencyStatus.ts` (`unplaced` field, `nextResidencyStatus`, `unplacedText`, the S1 branch).
- `residency/candidateArmSession.ts`:
  - `hasUsableCovering`, `askUnplacedRowsIfDue`, `issueUnplacedRows`, `cancelUnplacedRows`, `cancelUnplacedStream`.
  - `unplacedRowLost`, `endRefusedLook`, `onBeforeTileIssue`, the rest points.
  - `isFillComplete`, `currentSettledState`, `emitResidencyStatus`.
- `streaming/tileViewportStreamManager.ts` (`onBeforeTileIssue`, called at the head of `beginIssue`); `App.tsx` (one member); protocol/skp/SKP-V0.md (Amendment 2's sentence).

**Product callers** (checked by search):
| Item | Caller |
|---|---|
| unplaced entry | the `req.unplaced_rows` branch of `viewport_query`, kernel/src/skp.rs (P-A), now sent true by the shell |
| the member's true value | `issueUnplacedRows`, candidateArmSession.ts: `viewportQuery(dataset, null, null, null, filter, deps.columns, true)` |
| counted terminal | the same function's `onTerminal`, `"unread" in terminal` |
| `hasUsableCovering` | the candidate session's construction, App.tsx: `admitted.describe.covering_bbox` |
| `onBeforeTileIssue` | the manager callbacks in candidateArmSession.ts, called by `beginIssue` |
| `isUnplacedRowsDue`, `unplacedFacts` | `askUnplacedRowsIfDue`, `emitResidencyStatus` |

## §8, against the diff (sight present: no, for all)
1. `unplacedText`/the S1 branch, `isFillComplete`, `currentSettledState`.
2. `hasCoveringFailure` takes `unplaced.kind === "failed"`.
3. `askUnplacedRowsIfDue` (after a plan, once, no area), `onBeforeTileIssue` before the ticket.
4. The statement's sink writes no look extent; the fit guard in WorkingCanvas.
5. `tileResidentSet.ts` not in the diff; App.tsx has one line.
6. `more` gives S3; `cut-by-budget` gives the budget sentence.
7. No assertion weakened by my choice. Three readings changed true to false under Amendment 6, in the two named tests.
8. Four strings FOUND byte for byte; KNOWN-LIMITATIONS untouched.
9. Log lines state facts of the stream only.
10. No gain is stated anywhere.
11. W1 and the session tests decode real bytes, and so does the shared default since af8e3f9af. Existing files still hand plain objects for their own terminals, as before.
12. No command, capability, ticket, origin, session or token change.
13. No pull request made or touched.
14. The reserved key is out of `protectedVertices` and in the protected set.

## Status line places
12000 loaded; counts 1 and 3 stand for any. Rows are §2.6's. In the session `viewportTotal` is always null, so the "of ~N" over-budget form is not listed.

**Row 2, over budget, no ending**
- today: Showing 12000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.
- count 1: Showing 12000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. 1 row could not be read and is not drawn.
- count 3: Showing 12000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. 3 rows could not be read and are not drawn.
- limit: Showing 12000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.
- 1 and limit: Showing 12000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. 1 row could not be read and is not drawn. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.
- 3 and limit: Showing 12000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. 3 rows could not be read and are not drawn. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.

**Row 2, over budget, queue stalled**
- today: Showing 12000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom.
- count 1: Showing 12000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom. 1 row could not be read and is not drawn.
- count 3: Showing 12000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom. 3 rows could not be read and are not drawn.
- limit: Showing 12000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.
- 1 and limit: Showing 12000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom. 1 row could not be read and is not drawn. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.
- 3 and limit: Showing 12000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom. 3 rows could not be read and are not drawn. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.

**Row 2, over budget, settled**
- today: Showing 12000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling has finished for this view — the render budget is full; pan or zoom to see other areas.
- count 1: Showing 12000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling has finished for this view — the render budget is full; pan or zoom to see other areas. 1 row could not be read and is not drawn.
- count 3: Showing 12000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling has finished for this view — the render budget is full; pan or zoom to see other areas. 3 rows could not be read and are not drawn.
- limit: Showing 12000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling has finished for this view — the render budget is full; pan or zoom to see other areas. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.
- 1 and limit: Showing 12000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling has finished for this view — the render budget is full; pan or zoom to see other areas. 1 row could not be read and is not drawn. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.
- 3 and limit: Showing 12000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling has finished for this view — the render budget is full; pan or zoom to see other areas. 3 rows could not be read and are not drawn. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.

**Row 5, a tile or the statement failed**
- today: Filling has finished for this view, but part of this view failed to load; pan or zoom to retry.
- count 1: Filling has finished for this view, but part of this view failed to load; pan or zoom to retry. 1 row could not be read and is not drawn.
- count 3: Filling has finished for this view, but part of this view failed to load; pan or zoom to retry. 3 rows could not be read and are not drawn.
- limit: Filling has finished for this view, but part of this view failed to load; pan or zoom to retry. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.
- 1 and limit: Filling has finished for this view, but part of this view failed to load; pan or zoom to retry. 1 row could not be read and is not drawn. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.
- 3 and limit: Filling has finished for this view, but part of this view failed to load; pan or zoom to retry. 3 rows could not be read and are not drawn. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.

**Row 6, a tile not whole, a row lost, or no usable box**
- today: Filling has finished for this view — some areas were not loaded; pan or zoom to load them.
- count 1: Filling has finished for this view — some areas were not loaded; pan or zoom to load them. 1 row could not be read and is not drawn.
- count 3: Filling has finished for this view — some areas were not loaded; pan or zoom to load them. 3 rows could not be read and are not drawn.
- limit: Filling has finished for this view — some areas were not loaded; pan or zoom to load them. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.
- 1 and limit: Filling has finished for this view — some areas were not loaded; pan or zoom to load them. 1 row could not be read and is not drawn. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.
- 3 and limit: Filling has finished for this view — some areas were not loaded; pan or zoom to load them. 3 rows could not be read and are not drawn. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.

**Row 7, answered, in place of the complete sentence**
- today: Showing all features in view. 12000 features loaded, including any outside the view.
- count 1: Filling has finished for this view. 12000 features loaded, including any outside the view. 1 row could not be read and is not drawn.
- count 3: Filling has finished for this view. 12000 features loaded, including any outside the view. 3 rows could not be read and are not drawn.
- limit: Filling has finished for this view. 12000 features loaded, including any outside the view. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.
- 1 and limit: Filling has finished for this view. 12000 features loaded, including any outside the view. 1 row could not be read and is not drawn. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.
- 3 and limit: Filling has finished for this view. 12000 features loaded, including any outside the view. 3 rows could not be read and are not drawn. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them.

**No facts beside it**
- Row 1, after a Cancel (also after a Cancel of the statement alone): Filling stopped — showing 12000 features already loaded; the rest of this view was not loaded.
- Row 1, the look still running: Tile filling stopped — showing 12000 features already loaded; this view's first data load is still running and Cancel does not stop it.
- Row 4 is the "today" line of row 2 settled; row 8 is the "today" line of row 7; row 3 shows nothing new.

## Holds and floor
- 29 hold files (w\m-01 to m-29), each with one shared hold and one release for SpatialIDE, and none with an under-floor line.
- The floor check read both drives above after step 5 (10:28Z) and at the end (11:57Z).

## What stage B must know
- **Not done:** `e2e/unplaced-rows.mjs` (E1 to E5, and M1's E3 part), the timing script, `console.mjs` (its helper must also ask `unplaced_rows` false), the generators, `package.json`, e2e README, KNOWN-LIMITATIONS, MANUAL-WALKTHROUGH, RESULTS.md, the ADR-028 note, kernel/README.md, the other suites and the timed runs.
- Nothing was run against the real kernel: no app was started.
- Main's pull request 511 changed candidateArmSession.ts and is not taken in.
- The recorded observations name branch commits 7350025c8 and af8e3f9af.
- Log events: `candidate-unplaced-rows-terminal`, `-cut`, `-refused`, `-gave-way`, and one not in the form, `-cancel-rejected`.

## Departures
1. In the second part I read a log's tail and copied a file back before the completion notice (already recorded).
2. The two source-scan files were run again alone although no cargo lock line stood beside their time-outs.
3. The wrong first M22 and M36, above.
4. The five supplementary mutations, and commit af8e3f9af (my own choice, for sight 11), are beyond the brief's list.
5. The df floor command was not run on its own after step 7; the floor script inside that step's last hold read above.
6. The cite and quote checks were started in the foreground; the harness moved them to the background, and I read their logs after the notice.
7. Temporary prints were put in product files in the second part for diagnosis, then restored with sha256 equal.

## Could be read another way
- LB7's title carries its label.
- A failed attach cancels the ticket.
- The statement makes the same trace and instrument calls as the look, and its batches do not set `lookRowsLetGo`.
- My readings of mutation wordings:

| id | read as |
|---|---|
| M7 | the text's S1 branch |
| M9 | `unplacedText` returning nothing at count 0 |
| M19 | `unplacedRowLost` returning false |
| M25 | the comparison right after the mint only |
| M37 | `markTileResidentEmpty` in `onTileDropped` |

**Self-check:**
- Seams: the shell's side of code 6 and `unplaced_rows` matches what P-A's kernel branch reads; end to end is unproven until stage B.
- Claims: each has a log above.
- User-facing strings: implemented at this commit, seen in unit tests only.
- Tests: each new one was seen red at a named assertion.

Model observed: Claude Sonnet 5.6 (claude-sonnet-5-6), no override. This agent's context was compacted several times; no other handoff.

REPORT PATH: state/consults/gates/2026-12-27-covering-piece-p-b-build-stage-a-third-part-worker-report.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
