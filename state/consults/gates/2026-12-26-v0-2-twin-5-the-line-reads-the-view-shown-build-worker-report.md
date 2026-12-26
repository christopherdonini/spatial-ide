V0.2 TWIN 5 BUILD: PUBLISHED bad0096c2fe36a06fbbfd59cecf48e741f650b39; base 03ac70f5c; commits 2; files 7; lines added plus removed 1143, product 65; D1 to D19 as read yes; R1 red as named yes; vitest exit 0, tsc exit 0, verify exit 0; mutations run 22 of 22, red as named 22 of 22; the piece's other tests as main's yes; product lines as the piece's but for (a) and (b) yes; cites 0, quotes 0, test-claims 0, verify-mutation 0; the literal unchanged yes

The four numbers after "cites" are exit codes. Branch cut/v0-2-the-line-reads-the-view-shown, worktree D:/wt/twin5-1224, logs in D:/wt-data/twin5-build-1224/w. Published: ls-remote shows bad0096c2…, equal to HEAD; status empty. No pull request opened. KNOWN-LIMITATIONS.md and ADR-028 are not touched.

## Commits
- 7a440509f215fe409d6309efef6e71bf23323533 `fix: shell: the status line reads the view shown, on release/v0.2 (twin-v0-2-the-line-reads-the-view-shown)`
- bad0096c2fe36a06fbbfd59cecf48e741f650b39 `docs: shell: the recorded mutations of the view shown, on release/v0.2`

## Departures from the brief
1. My first hand-back was a stand-in (the word "placeholder"). This is the report.
2. While R0 waited for its hold I made two calls only to pass time (a listing of w, a read of m-01-hold.txt).
3. While R2/R4 had not sent their notice I read for their log once (w-32-suites.log, not there yet) and listed w.
4. The session file's patch did not apply with full context (main has one more import line, of bboxesIntersect, beside the first hunk). I applied it with `git apply -C1` and compared every changed line by script.

## Points that could be read another way
- V18's RECORDED MUTATION comment still names M19, as main's does (§4.1/§4.2 list no change to it). Its OBSERVED line says it was observed with M19b in place of M19, twin form §4.4.
- App.viewShown.test.tsx is 346 lines, its row's maximum is 340: class 8, no stop. Product 65 (expected 64), tests 1078 (expected 1063, maximum 1110).
- Amendment 1 item 6 of the form (ADV-2026-12-26-05 item 10, a status sent between the fit and twin 4's pending mark) is for the build gates; I did not judge it.

## Step 1: ground
HEAD was 03ac70f5cbaffb59cf384c5bc53a38c67ea138ba, status empty. Blobs at base, as the form names them: App.tsx 67f408796, tileGrid.ts 1713aa84e, tileGrid.test.ts d8d6ba535, ADR-028 a53203702. At head: App.tsx 0666a9c4d and tileGrid.ts 3defa08f1 (as main's); tileGrid.test.ts bbc786de1 (OBSERVED lines differ); candidateArmSession.ts 720022978; residencyStatus.ts 271dab97b.

Rows, all as the form and Amendment 1 have them:
- D1 `shownViewportBbox`. D2 `onResize`, `viewportAfterResize`; size zero tells nothing; the fit's unreported `fitToExtent` clears `lastQueriedRef`. D3 no `coverOf`; `lastCoveringTileKeys`, `coveringIndexRanges`. D4 `debounce` with `VIEWPORT_QUERY_MIN_INTERVAL_MS` 120; `settledState` reads `pendingViewportChange`.
- D5 `issueUntiledQuery`, `reissueUnrestricted`, `applyFilter`'s refusal path, `UNTILED_FIRST_LOOK_ROW_LIMIT` 10_000, `markTilePartial`. D6 `manager.setOverBudget` on any `outcome.overBudget`. D7 `planTileEviction`, `markTileResidentEmpty`. D8 `wasCurrent`; the count cleared before the new ticket.
- D9 the App effect on `colourColumn` reaches `resetFitForNewGeneration`; no `keepCamera`. D10 `handleViewportChange` once per camera change. D11 `rowsAdmitted + duplicatesDropped`. D12 `isTileComplete`, `isTilePartial`, `lostIds`. D13 `tilesEndedShort`, `isTileWhole`, `failedCoveringTerminals`.
- D14 the block on `outcome.cameraFitted === true`. D15 the order in `emitResidencyStatus`. D16 no NaN setting in engine/src/stream.rs. D17 the list ends at item 107. D18 ADR-028's last note is 2026-12-23's. D19 App.colourRefill.test.tsx absent; App.colour.test.tsx has `open` and `colourBy`.
- Facts: 1 `fitToExtent`, `resetFitForNewGeneration`, `reportViewport`. 2 `viewportAfterResize` "none" calls `onViewShownRef` alone. 3 "within" calls `onViewportWithinLastQueryRef` alone. 4 App's two handlers told the session nothing. 5 `isFillComplete` loops `lastCoveringTileKeys`. 6 `emitResidencyStatus`, `settledState`. 7 `INITIAL_TILE_KEY` partial at the limit. 8 `applyFilter`'s catch. 9 `relinquishFill`. 10 `coveringIndexRanges`. 11 `abandonStream`. 12 `candidateSessionRef.current` set before the first look and `applyView`, null on the baseline arm.

## Size against §7 (git diff --numstat, 03ac70f5c...HEAD)
| File | added | removed | sum | at most |
|---|---|---|---|---|
| App.tsx | 7 | 2 | 9 | 12 |
| canvas/tileGrid.ts | 10 | 0 | 10 | 14 |
| residency/candidateArmSession.ts | 41 | 1 | 42 | 48 |
| residency/residencyStatus.ts | 3 | 1 | 4 | 4 |
| App.viewShown.test.tsx | 346 | 0 | 346 | 340 (over) |
| residency/candidateArmSession.viewShown.test.tsx | 713 | 0 | 713 | 745 |
| canvas/tileGrid.test.ts | 19 | 0 | 19 | 25 |

Product 65 (stop past 90), in all 1143 (stop past 1230), 7 files, none outside the table. `git diff --check` exit 0.

## R1, red on the ground (product files at base)
Exit 1; 19 failed, 46 passed, of 65. Red: A1-A4, V1, V3, V4, V6, V7, V8, V13, V15, V16, V19, V20a, V20b, V21, U1, U2. Green: V2, V5, V9, V10, V11, V12, V14, V17, V18. Each red but U1 and U2 failed at its last sentence assertion, none at a set-up line.

Messages. Let X(n) stand for `expected 'Showing all features in view. n featu…' to be 'Filling has finished for this view — …' // Object.is equality`.
- A1, A3, A4, V1, V4: `AssertionError: the larger map reads not loaded:` X(2)
- A2: `AssertionError: the wider map reads not loaded:` X(2)
- V3: `AssertionError: the map that comes back larger reads not loaded:` X(2)
- V6: `AssertionError: the plan was filled and the line reads not loaded:` X(2)
- V13: `AssertionError: at rest the line reads not loaded:` X(2)
- V7, V8, V16, V19, V20a, V20b, V21: `AssertionError: the larger map reads not loaded:` X(1)
- V15: `AssertionError: one not-loaded status, then one complete: expected [] to deeply equal [ 'partial', 'complete' ]`
- U1, U2: `TypeError: (0 , __vite_ssr_import_2__.coverContains) is not a function`

## Comparisons
Product, by script (w-17): App.tsx SAME (9 changed lines), tileGrid.ts SAME (10), residencyStatus.ts SAME (4; comment lines only against base). candidateArmSession.ts DIFFERENT only in: the first sentence of the doc comment of `lookRowsLetGo` and line (a) with its end comment (both as §2.1 gives them), and comment (b), 5 added lines whose words equal the form's by the script's comparison.

Tests, by script at head (w-41): App A1, A2, A4 SAME, A3 DIFFERENT; session V1-V17, V19, V20a, V20b SAME (20), V18 DIFFERENT, V21 only here; tileGrid 39 SAME. Differing lines: the two headers (name the twin's form, `App.colour.test.tsx`, V21 in the limit and cap words), the helper comment naming `App.colour.test.tsx`, the mock comment naming V21, A3's name and set-up with D19's two comments, V18 `cap.lowered = 7` to `8`, V21 with its RECORDED MUTATION, and the 28 OBSERVED lines.

## How the orders were set up
A3: open settled; `fitted = shown()`; a drag moves the view 3 to the right of the fitted centre (two ticks, as A4 does); wait, end tiles; assert `moved` differs from `fitted`; `onAttributesNotHeld`, then `colourBy("zone")` issues the refill; record the tile request count; deliver and end the look, end tiles; assert the view shown is the fitted one again, is not the moved one, tiles were asked for after the look ended, and the line reads complete; then main's last assertions (larger map, not loaded).

V18: cap 8; row 1 and a row at x 1.6 to 2; first look delivered and settled, line complete. `reissue(F)`; a small reported move around row 1; `resetFitForNewGeneration`; wait and drain (a tile's batch with row 1 takes the fit), wait again (the fitted view is planned). Assert the view shown is not the reported one and does not meet row 2. The look brings row 1, then rows 1 and 2; assert the over-budget status; end the look, drain; assert row 2 not resident; resize to 800 by 600; assert the larger map reaches row 2 and the earlier one did not; assert the last words are not the complete sentence.
V18's last sentence is reddened by no mutation of the form: in my runs V18 fails only under M19b, at its set-up line.

V21: row limit 10; rows 1 and 2; `settledOpen`, `reissue`; `applyView` to a view beside row 1; cap 3; batch [row 1] is cut whole (assert over-budget status, no row resident); cap 7; `clearTile(INITIAL_TILE_KEY)`; batch [row 2]; end the look; wait and drain; assert the complete sentence, the look's entry whole, resident ids [2]; resize to 800 by 600; assert the larger view meets row 1 and row 1 lies outside the planned cells; assert the not-loaded sentence.

## R3, mutations
All at head 7a440509f215fe409d6309efef6e71bf23323533; six files each (the two new, tileGrid.test.ts, lostRows, failedTile, fitAfterMove), 97 tests, vitest exit 1 each. The file was put back after each and status shown empty. Every predicted red was red, and no other test was red in any. The OBSERVED lines of commit 2 were written by script from these runs' JSON reports.

Messages use: A = `the larger map reads not loaded`, W = `the wider map…`, B = `the map that comes back larger…`, P = `the plan was filled and the line reads not loaded`, R = `at rest the line reads not loaded`, each followed by `expected 'Showing all features in view. n featu…' to be 'Filling has finished for this view — …'` (written A2, W2 and so on, n the number); every one is an AssertionError. CO = `the larger map reads complete: expected 'Filling has finished for this view — …' to match /^Showing all features in view\. \d+ f…/`. Changed lines are byte copies, a trailing … marking one I cut; full diffs are w-21-<id>.diff. S = candidateArmSession.ts.

- M1 (S) `- if (!shownViewIsPlanned()) return false;` | A1 A3 A4 V1 V4: A2. A2: W2. V3: B2. V6: P2. V7 V16 V19 V20a V20b V21: A1. V8: A0. V13: R2. V15: `one not-loaded status, then one complete: expected [ 'complete', 'complete' ] to deeply equal [ 'partial', 'complete' ]`
- M2 (S) `- if (hasPlanned && shownViewIsPlanned() !== before) emitResidencyStatus();` | A1 A3 A4 V1 V4: A2. A2: W2. V3: B2. V7 V8 V16 V19 V20a V20b V21: A1. V15: `…expected [] to deeply equal [ 'partial', 'complete' ]`
- M3 (S) same line removed, `+ emitResidencyStatus();` | V2: `no status was sent: expected 3 to be 2`. V5 V9: `no status was sent: expected 5 to be 4`. V15: `…expected [ 'partial', 'partial', 'complete' ] to deeply equal [ 'partial', 'complete' ]`
- M4 (App.tsx) `+ onViewShown={(bbox) => { showBox(bbox); }}` (tellSession removed) | A1 A3: A2. A2: W2.
- M5 (App.tsx) `- tellSession(bbox);` | A4: A2.
- M6 (S) `- if (!lookDeliveredAll) return false;` and the two-line return removed, `+ return false;` | V2 V9: CO.
- M7 (S) `+ if (wasCurrent) lookDeliveredAll = terminal.kind === "Completed" && untiledRowsSeen < UNTILED_FIRST_LOOK_ROW_LIMIT && !lookRowsLetGo;` | V7: A1.
- M8 (S) `+ if (wasCurrent) lookDeliveredAll = bbox === null && untiledRowsSeen < UNTILED_FIRST_LOOK_ROW_LIMIT && !lookRowsLetGo;` | V16: A1.
- M9 (S) `- canvas?.markTilePartial(INITIAL_TILE_KEY);` and `+ if (wasCurrent) lookDeliveredAll = bbox === null && terminal.kind === "Completed" && !lookRowsLetGo;` | A1 A3 A4 V1 V4: A2. A2: W2. V3: B2. V5: `setup: the look reached its limit: expected true to be false`. V6: P2. V13: R2. V15: `…expected [] to deeply equal [ 'partial', 'complete' ]`
- M10 (S) the two-line return removed, `+ return true;` | V8: A1.
- M11 (S) the two-line return removed, `+ return canvas.isTileCompleteInCandidateSet(INITIAL_TILE_KEY);` | V9: CO.
- M12 (S) `+ shownBox = null;` (after `plannedBox = bbox;`) | V6: P2.
- M13 (S) `- shownBox = null;` | V17: `the last sentence is the complete one: expected 'Filling has finished for this view — …' to match /^Showing all features in view\. \d+ f…/`
- M14 (S) `- lookDeliveredAll = false;` | V19: A1.
- M15 (S) `+ if (stopped) return;` (was `if (stopped || sessionEnded) return;`) | V14: `no status was sent: expected 3 to be 2`
- M16 (tileGrid.ts) `+ return planned.xmin <= shown.xmin && shown.xmax <= planned.xmax && planned.ymin <= shown.ymin && shown.ymax <= planned.ymax;` | U1: `inside the cells: expected [ true, false, false, false, true ] to deeply equal [ true, true, true, true, true ]`. V5: `the line still reads complete: expected 'Filling has finished for this view — …' to match /^Showing all features in view\. \d+ f…/`
- M17 (tileGrid.ts) `+ return !(s.cols[0] < p.cols[0] || s.cols[1] > p.cols[1] || s.rows[0] < p.rows[0] || s.rows[1] > p.rows[1]);` | U2: `a NaN and an infinite coordinate: expected [ true, true, false, false ] to deeply equal [ false, false, false, false ]`
- M18 (S) `+ if (!shownViewIsPlanned()) deps.onResidencyStatusChange?.({ kind: "candidate-within-budget", residentFeatureCount: canvas?.getResidentCounts().to…` | V10: `the failed-load sentence stands: expected 'Filling has finished for this view — …' to be 'Filling has finished for this view, b…'`. V11: `the over-budget sentence stands: expected 'Filling has finished for this view — …' to match /^Showing \d+ (of ~\d+ )?features — /`. V12: `no status was sent: expected 4 to be 3`. V13: `no status was sent while tiles were loading: expected 2 to be 1`. V15: `…expected [ 'partial', 'partial', …(2) ] to deeply equal [ 'partial', 'complete' ]`
- M19b (S) `+ if (tileKey !== INITIAL_TILE_KEY) manager.setOverBudget(true, () => [...lastCoveringTileKeys].filter((k) => !canvas.isTileResidentInCandidateSet(…` | V18 V21: `setup: the cut batch raised the over-budget status: expected [] to include 'candidate-over-budget'`
- M20 (S) `- if (tileKey === INITIAL_TILE_KEY && untiledRowsSeen > 0 && !canvas.isTileResidentInCandidateSet(INITIAL_TILE_KEY)) lookRowsLetGo = true;` | V20a: A1.
- M21 (S) line (a) removed: `- if (tileKey === INITIAL_TILE_KEY && (outcome.overBudget || outcome.evictedTileKeys.includes(INITIAL_TILE_KEY))) lookRowsLetGo = true; // rows of …` | V20b V21: A1.
- M22 (S) `+ if (tileKey === INITIAL_TILE_KEY && outcome.evictedTileKeys.includes(INITIAL_TILE_KEY)) lookRowsLetGo = true; // rows of this batch were cut for …` | V21: A1.

## Runs (the TMP/TEMP prefix on each; no cargo command was run)
- R0 (w-01-r0.sh, log w-01-r0.log): `npm ci` in renderer/bundle-viewer rc=0, `npm ci` in frontends/shell rc=0, `npm run build` rc=0; status empty afterwards.
- R1 (w-09-r1.sh, log w-11-r1.log, report w-10-r1.json): `timeout 1800 npx vitest run` on the three files, exit 1; `Tests  19 failed | 46 passed (65)`.
- R3 (w-20-run-mutations.sh; w-22 M1-M11 rc=0, w-23 M12-M22 rc=0; each mutation's log w-21-<id>.log).
- R2 (w-28-r2.log): the six files, exit 0; 6 files, 97 passed.
- R4: `timeout 1800 npx vitest run` exit 0, 129 files, 1641 passed (w-29). `timeout 900 npx tsc --noEmit` exit 0 (w-30). `timeout 1800 npm run verify` exit 0 (w-31): vitest again 129 and 1641 passed; its two node --test blocks 5 of 5 and 7 of 7. No test timed out, the notice files included.
- R5 (w-33 to w-36, each foreground): verify-cites exit 0, PASS (its loose-reference advisories that name App.tsx are two lines of an old consult file). verify-quotes, the seven files by absolute path, exit 0, `1 checked, 1 verified`. verify-test-claims exit 0, `all 998 claimed test(s) across 302 file(s)`. verify-mutation base to head exit 0, `all 28 new test(s) have a recorded mutation naming them`; it checks names and is not an observation.

## §8, block on sight (each "no" means not seen)
1. Another change of main: no; product changed lines are the piece's but for (a) and (b).
2. Merge or other base: no; two commits on 03ac70f5c, merge commits counted 0.
3. Literal: no; no file under protocol/, kernel/, engine/ or frontends/shell/src/skp changed, no added line names one.
4. Human's word or shown string: no; the only string literal in added product code is the comparison with "Completed"; residencyStatus.ts changes comments only.
5. Dependency, lockfile, workflow, version, Rust: no; seven .ts/.tsx files.
6. Product line differing beyond the two places, or code in residencyStatus.ts: no (w-17).
7. Request, plan or camera write on a change of size: no; `viewShown` calls only `shownViewIsPlanned` and `emitResidencyStatus`.
8. Exemption decided elsewhere, a new loop, `lastQueriedRef` kept: no; it is in `shownViewIsPlanned` and the variables it reads; added code has no loop and does not name `lastQueriedRef`.
9. `viewShown` without caller, or stand-ins: no; App.tsx `tellSession`; A1-A4 keep the piece's real canvas and session.
10. File outside §7's table: no.
11. Test name or assertion differing beyond §4.1/§4.2: no (w-41).
12. OBSERVED copied or at a wrong commit: no; 28 lines name 7a440509f, none equals a line of the piece's files.
13. Conflict marker, driver, log or fixture: no; 0 markers, none in the diff.
14. Items 108/109 or a sentence in item 39: no; KNOWN-LIMITATIONS.md not in the diff.
15. Unruled words or note: no; neither file in the diff.
16. Tag message or release notes: no; neither touched.
17. Words on v0.2.0: no added line names it.
18. "gone in every case" or a claim of speed: none in the added lines, by search.

## Clause tables, from the code at bad0096c2 (by reading, with tests where named)

ADR-028 note (main's words, not applied):
| Clause | At head |
|---|---|
| Amendment 2's reopen condition (2) met in two runs; the piece is the answer | Not checkable from code; main's record, the two reports are not on the branch |
| At rest, within budget, complete also needs every cell of the view shown in the last plan's cover | True: `isFillComplete` asks `shownViewIsPlanned`, `coverContains` against `plannedBox` |
| Not needed where the first look asked no area, ended clean below its limit, rows whole | True: `lookDeliveredAll`, `lookRowsLetGo`, the entry complete or no row; but for comment (b)'s case |
| Else the not-loaded or failed-load sentence | True: `emitResidencyStatus` |
| Complete returns when the view lies in the cover and every tile is whole | True: V1, V15 |
| No request added; latch, protection, cover, fit, order unchanged | True: none in the diff |
| Ground not asked until a move or new first look; sentence can stand past data edge and over held tiles | True: the check reads cells alone |
| During a move and its wait the earlier sentence stays unless a size change crosses the cover; then it can be withdrawn with nothing in its place | True: `onViewportChanged` only nulls `shownBox`; `viewShown` emits on a changed answer; `candidate-fill-progress` while not settled |
| ADR-006 class 1; no wire change; no performance claim; Amendment 3 consequence 5 | No wire change and no claim in the diff |
| Reopen clause | A rule; comment (b)'s case would meet it (its new look was stopped) |

Comment (b):
| Clause | At head |
|---|---|
| An earlier look that ends before the new look's ticket is read as current and can set this | True: `reissueUnrestricted` does not clear `untiledStreamHandle`; `issueUntiledQuery` sets it after two awaits; `wasCurrent` |
| The new look's own end writes it again | True: the terminal's `if (wasCurrent) lookDeliveredAll = …` |
| A new look that Cancel stops, or that never starts, does not | True: `relinquishFill` uses `cancelUntiledStream`, so its end is not current; a refused start has no end |
| Once a fitted view is planned, a larger map can keep the complete sentence | By reading only; no test of the form runs this order |
| Needs that end inside one request round trip | True: the window closes when the handle is set |

Item 110 as §2.4 proposes it:
| Clause | At head |
|---|---|
| Title: after a fit, a larger map can say not loaded although every feature in view is drawn | True: the check does not ask where features lie |
| In item 39's cases and a few others a larger map asks nothing until the next pan or zoom | True: `viewShown` issues nothing |
| Over ground outside the area asked last the sentence can show | True, by the cells of the last plan: `shownViewIsPlanned` |
| The app does not check whether features lie there | True |
| Can show where the added ground is loaded, after a filter or Colour by refill and an early move | True: only `plannedBox` counts, tiles of a wider earlier plan do not |
| Not for this reason where the first load asked the whole file, ended below 10,000 passing, and the map holds them all | True of the exemption, which asks the look's entry complete; comment near budget below |
| Near the budget held rows are counted again, so the load can read as cut and give no exemption (item 98) | True: line (a) reads `outcome.overBudget` |
| A small pan or zoom loads what is missing | True within budget: each move is planned; over budget item 97 applies and the line is the over-budget one |
| Back to the earlier size brings the earlier sentence back | True: V1 |
| The "Found 2026-12-23" line, "v0.2.0 does not say so there" | Not checkable from code; it holds only if this piece is in what is tagged v0.2.0 |

Items of the branch's KNOWN-LIMITATIONS.md made untrue: none, from reading the items that name the status line (7, 15, 19, 40, 44, 51, 56, 64, 68, 77, 93, 97, 98, 101, 102, 107) and item 39.

## Hold lines (waiting lines, each `MACHINE_WAITING …`, counted and not copied)
- m-01 (R0; 8 waiting): `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:57660 also=bash.exe:40384 (commands started from now on inherit it; release when done)`, floor lines, `floor-after-build rc=0`, `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:57660 affinity=FFFF (cores 0-15)`
- m-02 (R1; 0 waiting), m-03 (M1-M11; 0), m-04 (M12-M22; 13): each one `MACHINE_HOLD shared …`, `/c above floor`, `/d above floor`, `MACHINE_RELEASED …`
- m-05 (R2, R4; 9 waiting): `MACHINE_HOLD shared …`, floor lines before, floor lines after, `floor-after-build rc=0`, `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:19892 affinity=FFFF (cores 0-15)`

## Floor checks
Both drives above floor, rc=0, at each: before step 1; after step 2; after step 4; after step 7; inside each hold before its command (and after the builds in m-01 and m-05); after step 9; at the end. No log of mine passes 50 MB.

## Model, handoffs, failure classes
Model observed: Sonnet 5.6 (claude-sonnet-5-6), by my own system text; no override. Handoffs: none; my context was summarized once during the run. Cross-module calls use what the other side exposes (`viewShown` on `CandidateArmSession`, `coverContains` from tileGrid; tsc exit 0). Completion claims rest on the logs named. No user-facing string changed. Every required test reached its intended assertion on R1 but U1 and U2, where the function was absent; under mutations V5 (M9) and V18, V21 (M19b) went red at set-up lines, V18 being the weak one the form names.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-5-the-line-reads-the-view-shown-build-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed as handed back, unchanged. The custodian compared by command the head, the published branch, the empty status, the sizes per file, the printed totals of the runs on the ground and at the head, and the check of the recorded mutations, run again: each as the report says. The worker's first hand-back was one word and is not filed; the report names it.


