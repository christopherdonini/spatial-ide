E-1 REVIEWER BUILD GATE AT bc795b70: FAIL; repeats as predicted 6 of 6; findings 2; three statements hold; posture changes nothing

Reviewed: cut/e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles @ bc795b70afef4eae089a8b88272694ee0434bf0b (base 9c918fcaeb76930d555980e45f62a2d43e191f26).

Start checks: HEAD printed K. Porcelain was empty. ls-remote printed K. Every file in ref matches SIZES.txt in size and sha256. diff.txt matches my own `git diff B...K` (sha256 2386282772c0…). The form's §5 base check (`git diff --quiet 54584812… <base> -- <seven files>`) exits 0.

The FAIL rests on one finding: clause C3 of §2.2's new line, below. The code, the tests and every run are closed and match the form.

## 1. Suites at K
- `npm run build` in a hold: exit 0. Porcelain empty after it. Log: n-01-build.log.
- R3, the two files, in a hold: 113 of 113 passed, exit 0, no unhandled error. Log: n-10-R3.log.
- `npx vitest run`, the whole shell: 141 files passed; 1770 tests passed and 2 are marked expected-fail (1772); exit 0; no unhandled error. Log: n-11-vitest-all.log.
- `npx tsc --noEmit`: exit 0. Log: n-12-tsc.log.
- `node scripts/plan/verify-mutation.mjs --base 9c918fca… --head HEAD`: exit 0, 5 of 5 new tests named. This is a check of names only, not an observation of a mutation. Log: n-14-verify-mutation.log.
- `node scripts/plan/verify-test-claims.mjs`: exit 0 (1297 claims). Log: n-15-verify-test-claims.log.
- `node scripts/plan/verify-cites.mjs`: exit 0 (5607 files, 308 loose references as advice, none in the four files). Log: n-16-verify-cites.log.
- ci-push.txt at K: "Product CI — shell" succeeded (typecheck, build, vitest, cargo test, and the NSIS build-only tauri build), and so did "Ported notices". It confirms the type check and vitest on CI's runner and adds cargo test and the tauri build. It does not run the three `verify-*` scripts.
- Wait times in m-03-hold.txt are another project holder's turn; nothing ran during them.

## 2. R2 and the recorded mutations the gate repeats
My script lists every RECORDED MUTATION comment in K's two test files, marks the ones B...K adds, and gives the test each names (n-13-lines.log). Added in B...K:
- M5, test 2;
- M4, test 6;
- M2, test 5 (renamed);
- M1 and the F-1 control on the first-look test;
- M1, the F-1 control and M3 on the seam test;
- M1 and the F-1 control on the F7 test.

No comment was added in the refusal file. Each run is one run of the two files. After each run the script restored K's bytes (sha 19b84e8f…c7 before and after, RESTORED), and the restore check `git diff --exit-code HEAD -- frontends/shell/src/residency/candidateArmSession.ts` gave rc 0, with an empty porcelain. Series log: n-09-mutations.log.

| Label | Test(s) | As built | Failed | Assertion and received | Restore rc | Log |
|---|---|---|---|---|---|---|
| R2 | seam, F7, first-look, SR-A3 | candidateArmSession.ts at B | exactly those 4 (109 passed) | seam and F7: "the new view's own tiles are issued after the pan: expected +0 to be 3"; first-look: "the shown view's own tiles are issued at the terminal: expected [ 'sh_1' ] to include 'sh_t1'"; SR-A3: toBeNull, over-budget text received (refusal test line 263) | 0 | n-03-R2-vitest.log/.json |
| M1 | seam, F7, first-look | the E-1 block's second `onCameraChange` and its counting deleted; the send kept | exactly those 3 | as R2's three | 0 | n-04-M1-… |
| F-1 CONTROL | the same three | that re-plan moved, inside `if (plannedUnderFlag && fits)`, above `manager.setOverBudget(!fits, …)`; the send left in place | exactly those 3 (red, so not green) | as M1 | 0 | n-05-F1C-… |
| M3 | seam, SR-A3 | the `candidate-fill-progress` send deleted | exactly those 2; F7 and first-look passed | seam: "the paused sentence is cleared at the pan: expected [] to deeply equal [ { kind: 'candidate-fill-progress' } ]"; SR-A3: toBeNull | 0 | n-06-M3-… |
| M4 | test 6, plus the five of Amendment 3 | `settled === "settled-partial" \|\|` deleted from the over-budget `settled` field | exactly 6: test 6, "a pan/zoom …", "the reopening case …", "M1: over-budget + no-headroom skip …", SR-C, SR-C2 | test 6 at its positive toHaveBeenCalledWith, received `settled: undefined` (test line 2486 region); the not-complete assertion passed; SR-C and SR-C2 received the over-budget sentence alone | 0 | n-07-M4-… |
| M5 | test 2, plus the five of Amendment 4 | `const covering = outcome.covering;` replaced by `[...issued, ...queued, ...alreadyResident]` | exactly 6: test 2, the two "plan1 issues A+B" tests, test 5, seam, F7. Test 6 passed | test 2: "expected [] to include '0:0'" at `toContain(tileA)`; test 5: "expected 515 to be greater than 515"; seam and F7: "every tile of the new view is tracked: expected 4 to be +0" | 0 | n-08-M5-… |

Every failure set and every assertion matches the form's prediction. R2's seam test is red and the F-1 control is red, so neither of §5's invalidators is met. Under ADV-2026-12-17-19 item 3 there are no other differences for M4 or M5, so nothing needs a line on whether it bears on the piece.

## 3. The full diff, test by test
- **Imports:** a new `import { planTileEviction } from "../canvas/tileResidentSet";` line, and `MAX_QUEUED_TILES` added to the existing import. Matches Amendment 1 item 14.
- **The three tests in §4.2 marked unchanged** ("a pan/zoom …", "refuses to re-request …", "M1: over-budget …"). At base lines 582, 1621 and 2185 they lie outside every hunk, so none changed.
- **Test 2:** adds a `mockReturnValueOnce(false)` before round 2, with a comment, and M5's two comment lines (Amendment 4 item 2). Its assertions and name are unchanged. Within §4.2 as Amendments 3 and 4 read it.
- **Test 5:**
  - its cause becomes "(truncated covering set)";
  - it moves to its own describe, "F2 close-out (entry 43): a settled, within-budget fill over a truncated covering set", placed after the F1 block, with its own beforeEach resets;
  - its new body matches §4.2 as amended by Amendment 1 items 11 to 13 (own fakeCanvas, `tileGridLevel: "fine"`, the capacity assertion with its message, the 2000-round driver, mockClear before the last terminal, the dropped `viewportQueryMock` assertion, and `trackedTileCount` 0 and `overBudget` false asserted);
  - "Pre-committed unit test 5." stays, with M2's record;
  - the exactly-one and within-budget-partial assertions are unchanged.
- **Test 6:**
  - round 2 reads `false`;
  - `not.toHaveBeenCalledWith(objectContaining({settled:"complete"}))` is unchanged;
  - the positive assertion is now `{ kind: "candidate-over-budget", residentFeatureCount: 7, viewportTotal: null, settled: "partial" }`;
  - M4's two lines and the body words are Amendment 4's New, with `<pin>` filled by test 2's name;
  - the name is unchanged.

  Within §4.2 and Amendments 3 and 4.
- **The F1 describe's top comment and `makeCanvasNearCeiling`'s comment:** each gains one line saying tests 2 and 6 force `false` and test 5 has moved. Amendment 1 item 15 allows this.
- **Seam test (§4.1):**
  - `{ fails: true }`, `panned` and the vertex drop are removed;
  - the stub is `evictingContext`, which uses the real `planTileEviction` with the inputs the form lists;
  - `statusCallsBeforePan` is taken;
  - the three added assertions carry their messages, and the status assertion comes after the issuance and tracking assertions;
  - every earlier assertion and message stays;
  - the comment has one history line and M1, the F-1 control and M3, each OBSERVED AT 9102b7f3… (Amendment 1 item 21 and Amendment 2 item 3).
- **F7 test (§4.3)** and **first-look test (§4.3b):** each matches its section assertion by assertion.
- **SR-A3 (§4.2b):** the one line matches §4.2b's text byte for byte. Nothing else in the refusal file changed.
- **No new `fails`, `skip`, `todo` or `only`:** the one "fails" in the added lines is inside the history comment. No test name changed other than test 5's (test 6 appears as -/+ only because the diff realigned it).
- **Layout:** `evictingContext` sits at file scope, not inside the E-1 describe, because the first-look test lives in a different describe. The form's "may" allows this, and `reachPausedView` is inside the E-1 describe.

## 4. §2.2's new line, clause by clause, against K
- **C1** "(ADV-2026-12-12-13 items 2 and 4; narrowed by E-1's fix, ADV-2026-12-16-23 item 2)": a citation, not behaviour. Signed.
- **C2** "after a camera change that brings the view back within the render budget": `plannedUnderFlag && fits`, after `setOverBudget(!fits, …)` clears the flag (candidateArmSession.ts, `handleViewportChange`). The flag is set only by ingest's `setOverBudget(true, …)`, which is never synchronous inside `onCameraChange`. Signed.
- **C3** "while an Apply's, Clear's or refill's first look is still streaming": **cannot sign.** See finding 1.
- **C4** "and whose plan leaves no tile to fetch": `manager.trackedTileCount === 0` after the re-plan. Signed.
- **C5** "the over-budget sentence, its clause … among the rest, stays up until the session next sends a status": `nextResidencyStatus` keeps the standing status until the next event. In this case the E-1 block sends nothing and `emitResidencyStatus` is silent. Signed.
- **C6** "at that change `handleViewportChange` sends `candidate-fill-progress` for the cleared budget flag only when its plan leaves tiles tracked": signed against all three places that send it in `handleViewportChange`.
  - The E-1 block sends only under `plannedUnderFlag && fits` and `trackedTileCount > 0`.
  - The relinquish clear sends on `relinquishClearPending`.
  - The first-look-failure clear sends on `firstLookFailureStanding`.
  - The last two run before the re-plan and do not read the tracked count; all three need `outcome.kind === "planned"`. So only the E-1 block depends on the flag clearing and on tracked tiles.
- **C7** "(it also sends it there after a relinquished status and after a failed first look, whatever the plan leaves)": the two clears just named. Signed.
- **C8** "and `emitResidencyStatus` sends nothing within budget while that look runs": signed.
  - `settledState` returns not-settled while `untiledStreamRunning`, so neither settled branch sends.
  - The only other within-budget send is the fill-progress for a standing complete reading. That needs `standingWithinBudgetComplete`, which a reissue resets to false, and which is set to true only on a settled-complete reading, impossible while the look runs.
- **C9** "Its behaviour goes to the node over-budget-sentence-stays-up-through-a-fill.": a record. Signed.

## 5. The three statements of §9
1. No word of a status string changed. The diff holds no string constant and no `residencyStatusText` line.
2. No code that builds a shown line changed. `residencyStatusText`, the string constants and App.tsx's status rendering are untouched, and App.tsx is not in the diff.
3. Every changed line of `residencyStatus.ts` is a comment line. There is exactly one: −1/+1 at K line 358, the second of the two "Declared gap (" lines (357 and 358) in `residencyStatusText`'s block comment, which sits above the function at line 474. My script (n-13-lines.log) recomputed:
   - removed line: 461 bytes, sha256 63061c1d5150f93906015985e7e662d35252b3d03c165e63cbe9bb49df7ea98a, equal to §2.2's first fence and to ADV-2026-12-16-31 item 1;
   - added line: 818 bytes, sha256 f9b4ca79164bf26e535b13e334ace7790cacb110054c50497bc1ceaa33f18697, equal to §2.2's second fence and to ADV-2026-12-16-33 item 4.

   B and K differ at that one line only, with the same line count.

§5's stop of item 6 is not met. No string is shown at a moment where it is untrue and was not shown before: the fix clears the over-budget sentence to null, and the settled-partial sentence is no longer sent at E-1's pan. No code line of the module, and none of the page's status code, is in the diff. As §9 instructs, I take it as given that S-C2's old account holds after this piece only for §2.3's case C, and that §2.2's line corrects it. Finding 1 bears on how that line bounds case C.

## 6. §8, item by item, and §7
1. The stub lowers vertices only by `planTileEviction`'s eviction, and the F-1 control is red. Clean.
2. The mark is removed and nothing is added. Clean.
3. Changes stay within §4.2, §4.2b and Amendment 1 item 15, as Amendment 4 item 3 reads it. Only test 5's name changed. Clean.
4. The only product files are `candidateArmSession.ts` and `residencyStatus.ts`. The skip line is untouched. Clean.
5. to 7. Clean, per question 5.
8. Inside one call there is one re-plan, inside the guard's try/finally, only under `plannedUnderFlag && fits` (so the flag is clear after `setOverBudget`). The event is sent once, inside that block, only with `trackedTileCount > 0`. No event kind is added. Clean.
9. Nothing of `tileIngest.ts`, the S3 nodes or release/v0.2 is in the diff. Clean.
10. No claim goes beyond §1. Every record calls `verify-mutation` a check of names. Clean.

§7 sizes (numstat):

| File | Lines | Limit | Within |
|---|---|---|---|
| candidateArmSession.ts | 23 | 50 | yes |
| candidateArmSession.test.ts | 308 | 300 | over by 8 |
| candidateArmSession.refusal.test.ts | 2 | 10 | yes |
| residencyStatus.ts | 2 | 2 | yes |
| All four files | 335 | 362 (stop past 400) | yes |

The 8 lines over 300 are the M4 and M5 comment lines and test 6's body words, which Amendments 3 and 4 declare. No line over a limit does anything the form and its amendments leave undeclared.

## 7. Posture
- **(a) docs/09, read whole: changes nothing.** The change adds no network access, no grant, no listening socket, no credential, no telemetry and no predicate admission path. The re-plan's tiles go through the existing `viewport_query` and data-plane route.
- **(b) ADR-019 and ADR-020: changes nothing.** Re-planned tiles are minted through the manager's existing `mintAndStart`, using the existing ticket and attach. No admission code is in the diff.
- **(c) What the page may call: changes nothing.** There is no new Tauri command, and `src-tauri/capabilities/default.json` is not in the diff.
- **(d) Integration binaries: changes nothing.** There is no Rust, src-tauri, engine, kernel or protocol file, and no lockfile.

## Findings
**1. Correctness, blocking: §2.2's new line, clause C3** (`frontends/shell/src/residency/residencyStatus.ts`, `residencyStatusText`'s block comment, K line 358). The line limits the gap to a first look "while an Apply's, Clear's or refill's first look is still streaming". By reading (not run), a fourth route in ordinary use reaches case C:
- In `App.tsx`, `handleRecovered`, the recovery offer's Recover with `next === null` and a filter step issues `issueQueryRef.current(null, null, activeFilterRef.current)`.
- In the candidate arm that call is `session.reissueUnrestricted`, on the open session whose grid frame is already frozen. So its untiled look streams with a frame and plans can run, exactly as for Apply.

The line therefore declares the gap narrower than the code has it: an unsupported claim of a limit. `handleViewportChange`'s E-1 comment ("a reissue's untiled look") and §2.3's case C ("a reissue's untiled look streams") are accurate. Only this line's list, and the form's own F13, name three routes. As the brief and §9 order, I give no New. The words go to the advisor before any correction is committed. My definition's wording-blocks rule would ask me for replacement words; the brief overrides it here (see departures).

**2. Documentation, not blocking, must be fixed before the merge: the class-8 record** (§7; ADV-2026-12-17-11 item 4; ADV-2026-12-17-13 item 6). The record must give the test file's final figure by the form's own command: 308 against 300 (233/75), and 335 over the four files. No report I was given carries the head figure; the third worker report gives no numstat.

## Script files
- D:/wt-data/e1-gates-1217/rv/n-02-mut.cjs: 4877 bytes, sha256 706a861237b3bc7062ac5c9653cdf57670df435dc5536c4dca4e8469e6632e4e.
- D:/wt-data/e1-gates-1217/rv/n-13-lines.cjs: 3597 bytes, sha256 29cc6d2804c2e3f1ee156e8de9793c04dcf430de4154bf3831d41856d983df83.

Both were written by a quoted here-document. All logs are in D:/wt-data/e1-gates-1217/rv (n-01 to n-16; holds m-01 to m-05). At the end, HEAD is K and the porcelain is empty.

**Files read:**
- all of ref;
- in D:/wt/e1fix: candidateArmSession.ts (`handleViewportChange`, `emitResidencyStatus`, `isFillComplete`, `currentSettledState`, the state flags, the untiled sink's terminal blocks, `establishFrameFromExtent`), tileViewportStreamManager.ts (`setOverBudget`, `onCameraChange`, `clearAll`), residencyStatus.ts (lines 100 to 359), App.tsx (the issue and recovery callers), the two test files at B and K by `git show`, docs/09 whole, and the titles of ADR-019 and ADR-020;
- in D:/wt-data/e1fix-build-1217/w: w-13-mut.cjs and w-30-mut.cjs (read only).

**Paths needed and not given:** none.

**Departures:**
- The mutation script wrote the base and K bytes from `git show` output through node's fs, not through a shell redirect. The effect is the same, and it was used only for R2 and the restores.
- The script asked vitest for a JSON report alongside the default one, so failures could be listed by script.
- R2 and the five mutations ran in one hold, as one script.
- Under C3 I give no replacement words, as the brief and §9 order, against my definition's wording-blocks paragraph.

state/consults/gates/2026-12-17-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-build-gate-reviewer.md

No call was refused.
