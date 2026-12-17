E-1 REVIEWER SECOND READ AT 958db778: PASS; one line yes; new clause signed; callers of reissueUnrestricted 1 (one direct call, reached by seven routes), outside the words 0; comment-only conditions hold; two files pass (113/113); findings 0; posture changes nothing

Reviewed: `cut/e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles @ 958db77825646acd9920b2017f70396a3f252d49` (N). Its parent is K, bc795b70afef4eae089a8b88272694ee0434bf0b. The base is B, 9c918fcaeb76930d555980e45f62a2d43e191f26.

Start checks: HEAD printed N. N~1 printed K. The porcelain was empty. ls-remote printed N.

## 1. One line: yes
My script q-01-oneline.cjs wrote its output to q-02-oneline.log.
- `git diff --numstat K N` gives one row, `1	1	frontends/shell/src/residency/residencyStatus.ts`. `--stat` and `--name-status` agree: one file changed.
- The module has 508 lines at B, K and N, with no CR byte. K and N differ at line 358 only.
- The removed line (K, line 358) is 818 bytes, sha256 f9b4ca79164bf26e535b13e334ace7790cacb110054c50497bc1ceaa33f18697. That is the line my gate at K read.
- The added line (N, line 358) is 900 bytes, sha256 2f0c28743f5b378d5ce6cb1d9c8161b8a4883238da69b9e7f461d9f4c5de08cc. It is byte-equal to the single line inside the ```` fence of item 2 in ADV-2026-12-17-24, as held at 7e0a51574b347ad4f684823176fa966262be8bfd: the item heading is at ruling line 11, the fence opens at 13 and closes at 15, with one line inside.
- The Old clause occurs once in the module at K and not at N. The New clause occurs once at N. Replacing Old with New in the K line gives exactly the N line.
- Every other line of the module, and every other file, is byte-equal at K and N. The only file in the diff is the module. My copy of `candidateArmSession.ts` at N (q-05-cas-at-N.ts) has sha256 19b84e8f…76c7, the same as K's in my first gate.

## 2. The new clause: signed
**The case needs a reissue's untiled first look.**
- Case C is `trackedTileCount === 0` with `untiledStreamHandle !== null`.
- At N, `untiledStreamHandle` is set to a stream in one place only, inside `issueUntiledQuery` (`candidateArmSession.ts`). `issueUntiledQuery` has one caller, the return of `reissueUnrestricted`.
- After the E-1 block in `handleViewportChange`, three of the settle inputs are already met: `hasPlanned` is true (set after `outcome.kind === "planned"`), `pendingViewportChange` is false (reset at the top of `handleViewportChange`), and `trackedTileCount` is 0. So the only thing that keeps `currentSettledState` at not-settled is `untiledStreamRunning`, that is, the look `reissueUnrestricted` started.
- `candidateArmSession.ts` is byte-equal at K and N, so my signatures of C1, C2 and C4 to C9 at K stand.

**Callers.** My script q-03-callers.cjs (log q-04-callers.log) finds 203 occurrences of `reissueUnrestricted` in frontends/shell/src at N, most of them in tests and comments. There is one product call: App.tsx, in `reissue`, inside the candidate-arm `[admitted]` effect (`const issuing = session.reissueUnrestricted(bbox, filter, options);`). The other product hits are:
- the session type's field and the definition (`candidateArmSession.ts`);
- comments;
- a JSX comment in `DescribeSummary.tsx`.

`reissue` is reached by seven routes, which I read in App.tsx and FilterPanel.tsx:
1. **The open's first look:** `reportViewportOutcome(reissue(null, activeFilterRef.current), …)` in the same effect. This is a fresh session, and its manager is constructed in `startCandidateArmSession`. The grid frame is set only by `establishFrameFromExtent` at that look's terminal. Until then, `onCameraChange` returns `"no-frame"` and `handleViewportChange` returns before the E-1 block (`if (outcome.kind !== "planned") return;`). So this route cannot make case C. It is outside reach, not outside the words.
2. **An Apply:** `FilterPanel` `handleApplyClick` → `onApply` = `handleApplyFilter` → `applyFilterWith` → `issueQueryRef.current` → `reissue`.
3. **A Clear:** `FilterPanel` `handleClearClick` → `submit("")` → the same path.
4. **The Colour-by refill:** the Colour-by `useEffect` → `issueQueryRef.current(null, null, activeFilterRef.current, { keepCamera: true })`.
5. **The recovery offer's Recover:** `handleRecovered` with `next === null` and a filter step → `issue(null, null, activeFilterRef.current)`, on the open session whose frame already stands.
6. **A card or bar change:** `changeClauses` → `applyFilterWith`. This route is not named among the four, and it includes an Apply's refusal-recovery re-issue inside `applyFilter`.
7. **Instrumented builds only:** the `queryWithFilter` E2E hook → `issueQueryRef.current`.

**Reading.** Each of the four the line names (2, 3, 4, 5) reaches `reissueUnrestricted` on an open session whose frame stands, so each can start a look during which plans run. Route 6 is not one of the four, but the line's main clause, "a reissue's untiled first look", covers it, and the parenthesis claims only "can each start one", which reads as examples. Route 7 is a dev-only switch that takes the Apply path. No caller lies outside the line's words, so I sign the clause.

**Note for ADV-2026-12-17-24 item 7, not a finding:** route 6, the card or bar change, also issues the untiled first look. The KNOWN-LIMITATIONS sentence that lead names does not include it either.

## 3. Comment-only conditions: hold
1. No word of a status string changed. The only changed line at B...N is line 358. No string constant and no `residencyStatusText` code line differs.
2. No code that builds a shown line changed. `residencyStatusText`, its constants and App.tsx are byte-equal at K and N, and App.tsx is not in B...N.
3. Every changed line of `residencyStatus.ts` between B and N is a comment line, and there is exactly one: line 358.
   - It starts with ` * `.
   - It sits inside the block comment that opens at line 346 (`/**`, beginning "`.residency-status`'s rendered text") and closes at line 411, with no close marker in between. Line 469 of the module names this block "this file's own doc comment on `residencyStatusText`"; the function itself is at line 474.
   - Lines 357 and 358 are the block's two " * Declared gap (" lines, so 358 is the second.
   - It is now the ruled line (question 1).

§5's stop of item 6 is not met.

## 4. The two test files: pass
- `npm run build` in a hold: rc=0 (q-06-build.log, hold log m-01-hold.txt). The porcelain was empty afterwards.
- `npx vitest run src/residency/candidateArmSession.test.ts src/residency/candidateArmSession.refusal.test.ts` in a hold: rc=0, 2 of 2 files passed, 113 of 113 tests passed, and no "unhandled" in the log (q-07-two-files.log, hold log m-02-hold.txt).
- The porcelain was empty afterwards, and HEAD was N.

## 5. My gate's findings at K
- **Finding 1 (Correctness, C3): closed by N.** The clause now names the case by what makes it, and the four are given as examples. It is signed under question 2.
- **Finding 2 (Documentation, the class 8 record): closed** by Amendment 5 item 3's class 8 row (ADV-2026-12-17-24 item 4). The `git diff --numstat B N` in q-02 confirms the row's figures at the head: the test file is 233/75 = 308, and the four files total 335.

## 6. Posture, K to N
- (a) docs/09: changes nothing. The commit changes one comment line.
- (b) The data plane's admission of a consumer (ADR-019, ADR-020): changes nothing. No code changed.
- (c) What the page may call: changes nothing. There is no command and no capability file.
- (d) Integration binaries: changes nothing. There is no Rust, src-tauri, engine, kernel, protocol or lockfile change; one TypeScript comment changed.

## Findings
None.

## Files
**Script files**, each written by a quoted here-document:
- D:/wt-data/e1-gates-1217/rv2/q-01-oneline.cjs: 6085 bytes, sha256 0abaead4a267b6293b3cb3231ae6c3fc41c53c6a9191b0bb2f13019bd41763cd.
- D:/wt-data/e1-gates-1217/rv2/q-03-callers.cjs: 2879 bytes, sha256 4df98a41a601faac615f39f125697ceac9a80113d3d1d6af675f637c02772686.

**Other files in D:/wt-data/e1-gates-1217/rv2:**
- q-02-oneline.log: 41962 bytes, sha256 9be6a706…808f.
- q-04-callers.log: 47370 bytes, sha256 73d6b8a9…aeb7a.
- q-05-cas-at-N.ts: 151427 bytes, sha256 19b84e8f…76c7. A copy of `candidateArmSession.ts` at N, saved by `git show`.
- q-06-build.log: 2909 bytes, sha256 1e25a4b9…dd9b.
- q-07-two-files.log: 458 bytes, sha256 29b056c4…ce98.
- m-01-hold.txt and m-02-hold.txt: the hold logs.

**Files read:**
- At 7e0a51574b347ad4f684823176fa966262be8bfd: the ruling ADV-2026-12-17-24, whole; the form's §2, §5, §9 and Amendment 5; my gate at K, whole.
- Amendments 1 to 4 of the form: not re-read. Nothing in this question set depends on them beyond what my gate at K read.
- At N, by `git show` or `git grep`: residencyStatus.ts (lines 280 to 480), candidateArmSession.ts (lines 1590 to 1830 and grep hits), App.tsx (`applyFilterWith`, `handleRecovered`, the candidate-arm effect, the Colour-by effect, `changeClauses`), FilterPanel.tsx (lines 58 to 82), and DescribeSummary.tsx (lines 48 to 64).

**Paths needed and not given:** none.

**Departures:**
- q-01 printed a stray "NaN" line (an operator-precedence slip in one print; the corrected count is the next line). Its first attempt to find the block bounds failed because it searched upward from the function. q-03 recomputed the bounds correctly, and question 3 rests on q-03.
- q-05 is a saved copy of a file at N, not a script.

state/consults/gates/2026-12-17-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-build-gate-reviewer-second-read.md

No call was refused.
