SF BUILD B: PUBLISHED 16a68645f1093fa3bac778fc93a03264796e2878; stage A dcd48ac26; commits 4 (after stage A's four); fixtures 5 of 5 (7 files generated), hashes equal twice yes; suite green at both sizes and at E-SF-WHEEL's third (19 of 19 step runs); steps 9 of 9; mutations red as named 9 of 9; cost option ends yes; amendment bytes equal; item 60 untouched yes; typecheck exit 0; unit tests exit 1 (see 4); cites exit 0; quotes exit 0 (whole run); test-claims exit 0; verify-mutation exit 0

History: I stopped once at E-SF-WHEEL. The ruling is ADV-2026-12-22-43 and the form's Amendment 2: three sizes, nineteen runs. The stop and the resume are both in this report.

**1. Commits** (after dcd48ac26; stage A's four below it are not mine)
- 1c257c928 feat: shell: the one measuring hook of the several-features cost run (severalFeaturesCost)
- 00bc58d2c test: shell: the several-features suite, its fixtures, its --cost option and its README entry
- 7523db8ae docs: several features under the pointer: the limitations, the quickstart, the walkthrough, ADR-028's amendment
- 16a68645f test: shell: the recorded mutation observations of the several-features suite and of its generators
- 1c257c928 and 00bc58d2c carry only the Co-Authored-By line. The last two also carry the Claude-Session line, which the attribution reminder asked for after those two were made. I did not amend.

**Section 7, by `git diff --numstat b5c0c7c9...HEAD` (insertions plus deletions per file)**

*Product files over their row:*

| File | Changed lines | Row |
|---|---|---|
| `WorkingCanvas.tsx` | 240 | 130 |
| `PickList.tsx` | 148 | 130 |
| `pickedHere.ts` | 122 | 120 |
| `styles.css` | 55 | 40 |
| `clickPick.ts` | 46 | 35 |
| `pick.ts` | 40 | 35 |

- Product sum is 740 against 640, which is 15.6% over, so it is over the 15% line (736). That is a class 8 row for the custodian, not a stop.
- The other product files are within their rows: `clickEffect.ts` 31, `pickResolution.ts` 18, `HoverReadoutView.tsx` 28, `App.tsx` 4, `FeatureTab.tsx` 8.
- What the extra lines are, one line per file:
  - `WorkingCanvas.tsx`: the one shared `pickPassAt`, the tap path, the list's open and close sites, and the 60-line cost hook (the form priced none of it).
  - `PickList.tsx`: focus and key handling plus placement inside the map.
  - `pickedHere.ts`: comment lines on the rule table, 2 over.
  - `styles.css`: the list's layout rules.
  - `clickPick.ts`: the new result kinds and their builder.
  - `pick.ts`: the new readout kinds.

*Test files over their row:*

| File | Changed lines | Row |
|---|---|---|
| `e2e/several-features.mjs` + `package.json` + `e2e/README.md` | 601 | 450 |
| `manual_walkthrough_fixtures.rs` | 266 | 140 |
| `pickedHere.test.ts` | 197 | 170 |
| `WorkingCanvas.wiring.test.tsx` | 207 | 190 |
| `HoverReadoutView.test.tsx` | 41 | 40 |

- Test sum is 1676 against 1530, which is 9.5% over and under the line.
- The extra lines:
  - Suite: the third window size, the diagnostics, the 9 RECORDED MUTATION comments and the `--cost` code.
  - Generators: three cost-file generators plus helpers, and the observation comments.
  - Unit tests: wider table coverage, plus 1 line in `HoverReadoutView.test.tsx`.
- No file lies outside the table and the documents list. `e2e-test-surface.ts` is not touched.
- Whether any overrun line is outside what the form describes is for the gates to judge.

**2. `severalFeaturesCost` and `e2e-test-surface.ts`**
- Form section 6 says the times are "read through one hook registered with `registerE2eHook`". It does not name a file for the typing, and section 7's table does not list `e2e-test-surface.ts`. I therefore typed the hook by a module augmentation in `WorkingCanvas.tsx`. Editing `e2e-test-surface.ts` would have put a file outside the table into the branch, which is a stop at step 8.
- Caller grep (`severalFeaturesCost`):
  - `frontends/shell/src/canvas/WorkingCanvas.tsx`: the type declaration, `registerE2eHook("severalFeaturesCost", ...)` and the unregister.
  - `frontends/shell/e2e/several-features.mjs:488`: the only caller, `window.__SPATIAL_E2E__.severalFeaturesCost(c)`.
- Other new exports and their non-test users:
  - `readPick`: `clickPick.ts` and `WorkingCanvas.tsx`.
  - `hoverAnswer`: `WorkingCanvas.tsx`.
  - `clickAnswer`: `clickPick.ts`.
  - `PICK_LIST_MAX`: used inside `pickedHere.ts` only. It is a declared value, not a hook.
  - `CLICK_PICK_DEPTH`: `clickPick.ts`.
  - `HOVER_PICK_DEPTH`: `WorkingCanvas.tsx`.
  - `choiceConsequence`: `App.tsx` and `WorkingCanvas.tsx`.
  - `HOVER_TOO_MANY_TEXT`: `FeatureTab.tsx`.
  - `PickListData`: `WorkingCanvas.tsx`.
- Hook ownership: the cost hook is mine. The new exports above come from stage A.

**3. Fixtures** (`target/fixtures/manual-walkthrough/`, generated twice, byte-identical both times)
Hash lists: `wb/b-03-hashes-1.txt` and `wb/b-05-hashes-2.txt`. The line `HASHES-EQUAL-TWICE` is in `b-04-fixtures.log`. Both runs: 7 passed.

| File | Bytes | sha256 |
|---|---|---|
| line-l1.parquet | 4986 | f9c551194b2b04fde2726fe5f6a87e1d023fb911a7404c1d5338260164f6040c |
| lines-cost-100k.parquet | 8724437 | 7c016adeacca4b03cb36a49812ebda8779042a23066249c750747abee725f6ca |
| points-all-same-place.parquet | 4423 | 1ba87eac9036348983edc9338ceecd4fe40e2ccd81b3878d5286f6694c5cec5c |
| points-cost-1m.parquet | 10794041 | 822a7de2e31208661ffe4132845860fe74e79bdb41efc23432e0646d7253c238 |
| points-same-place.parquet | 4962 | 40008e383753d7a875d56ea451c06412aa4949fbd7b9d7a3ce2a77675388acea |
| polygons-cost-100k.parquet | 6991960 | 0982942751a17bb0f088d86298164e04d66157696131ccd9899ada4f35169fc3 |
| polygons-overlap.parquet | 4797 | fb550428b60791e66cc2c11b461cf10b0e771954c3f901121bb32682ed500b9d |

**4. Runs** (each under a shared hold; logs in `D:/wt-data/sf-build-1222/wb/`)
- Typecheck: `b-09-typecheck.log` and `b-29-typecheck.log`, rc=0 both times.
- Unit tests: `b-09-unit.log` rc=0 (146 files, 1811 passed, 1 expected fail), taken before the later commits.
  - At the head, `b-29-unit.log` and `b-31-unit.log` give rc=1 both times: 145 files and 1810 tests passed, 1 failed.
  - The failure is `src/notices/noticeDeterminism.test.ts`, "Test timed out in 30000ms". Both logs carry "Blocking waiting for file lock on package cache" lines (32 in b-31). That test makes two real cargo calls, and I take the cause to be package-cache lock contention with the other worker.
  - I did not touch the test and did not run it a third time. Hand-back: the build gates or the tester should run it with the machine idle.
- Build `npm run build`: rc=0 (`b-29-build.log`). `cargo fmt --all -- --check`: rc=0 (`b-29-fmt.log`).
- Suite, whole, at the head: `b-32-suite.log`. Last line "[several-features] 19 of 19 steps passed". The earlier whole run `b-23-suite.log` also gave 19 of 19.
- Cost option: `b-28-cost.log`, `--cost --warmup 2 --trials 3`, ends with "the cost run ended". I give no figure.
- E-SF-WHEEL at 1280x801 and 1600x900 reads "the list of 20 has nothing to scroll (scroll height 562, client height 562)". At 1280x600 it reads "the list scrolled from 0 to 58 of 58".

*The four driver corrections before the stop, all in my own suite:*
1. The drawing-buffer wait runs after a file opens, because the canvas hook does not exist before the first open.
2. The list-button match is `^id N( @|$)`; the E-SF-ALL-SAME pointer is aimed at the pixel that reads; a diagnostic line was added for a null hover.
3. E-SF-CLOSE re-opens the file after the wheel.
4. E-SF-CLOSE re-opens the file after the pan. The comment gives the custodian's reason: deck ignores an initial view that equals the last one it was given. It says nothing about a defect, and I did not change the hook.

Earlier whole runs, for history: b-10 0 of 18 at first, b-12 11 of 18, b-14 14 of 18, b-20 16 of 18 (E-SF-WHEEL red at both sizes).

**5. Mutation table**
Each was applied alone, the named step run, the failure read, and the edit put back by `git checkout` (status empty each time). The diffs are in `wb/mutN-mutation.diff`. The commit was 7523db8ae, as the observation comments say.

| # | Mutation | Failing step and message |
|---|---|---|
| 1 | `onHover` reads `info.index` and `info.layer` for its one candidate (`WorkingCanvas.tsx`) | E-SF-SAME-PLACE, both sizes: "pair: the hover said {…"id 12 @ …"}, not "Several features are here."" |
| 2 | `const radius = undefined as number \| undefined;` in `pickPassAt` | E-SF-CROSSING, both sizes: "no list opened within 5000ms of the click" |
| 3 | `if (pick === null) continue;` (the seen-set dropped) in `pickedHere.ts` | E-SF-POLYGONS, both sizes: "over the two-part feature the hover said {…"Several features are here."}, not id 3" |
| 4 | `answersBelowPickResolution` returns `false` | E-SF-COARSE, both sizes: "points: no list opened within 5000ms of the click" |
| 5 | The same edit as 4 | E-SF-ALL-SAME, both sizes: "at the fit view: no list opened within 5000ms of the click" |
| 6 | `complete: true` in `clickAnswer`'s not-ended branch | E-SF-MORE, both sizes: "the header says "20 features found here"" |
| 7 | `pointer-events: none` on `.pick-list` (`styles.css`) | E-SF-WHEEL, all three sizes: "a wheel over the list moved the camera" at 1280x801 and 1600x900; "left its scroll position at undefined (was 0)" at 1280x600 |
| 8 | `fitToExtent(residentExtentRef.current, false)` added to `openList` | E-SF-STILL, both sizes: "the middle: no list opened within 5000ms of the click" |
| 9 | The `closeList()` call removed from `onViewStateChange` | E-SF-CLOSE, both sizes: "after a wheel notch on the map beside the list, with no press: the list still stands after 5000ms" |

- Mutations 2, 4, 5 and 8 go red at "no list opened", not at a wording about the cause. The step is named and red.
- Generators: each assertion was seen red once, in `wb/gm-generate_*.log`.
  - Stage A's points-same-place: "the pair is bit-equal".
  - all-same: "the three points are bit-equal".
  - polygons-overlap: "the squares overlap as declared".
  - The three cost generators: "the pile of 2 is bit-equal".
- The RECORDED MUTATION comments carry commit 7523db8ae.

**6. Document sentences**
Fences with old and new text for every sentence are not reproduced here. The diffs are in `git show 7523db8ae`.
- ADR-028: Amendment 5 appended after one empty line. The tail of the file is 4074 bytes, sha256 2e8af781d150e4d413dc1ec9330de00e1e663786603817de33b9e6c2455e0751 (the same as ADV-34's fence, recomputed on the committed blob). The file ends with "what a repeated pick returns." and no line break, which is my literal reading of the brief.
- KNOWN-LIMITATIONS:
  - Items 36, 38 and 52 are redrafted, each with a DRAFT comment saying the advisor rules the words.
  - Item 106 is new.
  - Item 60 is untouched; its hunks do not appear in the diff. Its last sentence on items 36 and 38 is now untrue, and the ruling for that is the human's draft ADV-2026-12-22-28.
- QUICKSTART's "Look at it" sentence is corrected for points and lines.
- Walkthrough: dated notes under the result logs of Part P and Part T, and a new Part AM (AM1 to AM7) with a blank result log. Row T3 is untouched.
- `PICKING.md`: two paragraphs rewritten, for `pickPassAt` and the pick's depth.

**7. Section 8's fourteen sights**

| # | Sight | Answer |
|---|---|---|
| 1 | A bare id after a pick that did not end | No. `hoverAnswer` gives a bare id only when the pick ended. |
| 2 | The hover reading `info.index` or `info.layer` | No. The `onHover` comment says so, and mutation 1 confirms that doing so turns SAME-PLACE red. |
| 3 | A second way to pick | No. `pickMultipleObjects` appears once, in `pickPassAt`. The one `pickObject` is the cost call. |
| 4 | A number after a pick that did not end | No. `FOUND_HERE` is shown only when `complete`. |
| 5 | A screen pixel passed to App | No. The `App.tsx` diff is 4 lines, with no pixel. |
| 6 | Canvas text saying what a choice does | No. The "Choose one…" strings sit only in `feature/clickEffect.ts`. |
| 7 | A list standing after a camera change, a refill or an open | No. E-SF-CLOSE proves it and mutation 9 turns it red. |
| 8 | A choice handled by anything but `handleClickPick` | No. `onChoose` calls `onClickPickRef` and then `handleClickPick`. |
| 9 | An existing polygon expectation changed | No. The deleted test lines are the `pickCandidateAt` to `pickPassAt` rename in the re-pick tests. |
| 10 | A pick on a timer, or on every frame of a pan | No. The diff has no `setTimeout`, `setInterval` or `requestAnimationFrame` added. |
| 11 | A speed claim outside section 6 | No. |
| 12 | A hook or export without a caller | No, apart from the cost hook, which is excepted; see part 2. |
| 13 | A string that differs from section 2.9 | No. Each of the eleven checked strings is found once in the form and once in the code. |
| 14 | A change to item 60 or other human wording | No. |

**8. Checks**
- verify-cites (whole): exit 0.
- verify-quotes, whole (`v-quotes-whole.log`): exit 0, "486 checked, 454 verified, 30 baselined".
- verify-quotes on the 8 changed files with `--show-cites` (`v-quotes-files.log`): exit 1. It reports 20 "quote not found" on `MANUAL-WALKTHROUGH.md` lines 124 to 1487, which I did not edit, and none on my lines. The whole run baselines them. I did not edit this check, and I read the cite listing.
- verify-test-claims: exit 0, 1388 claims found.
- verify-mutation `--base b5c0c7c9… --head HEAD`: exit 0, "all 28 new test(s) have a recorded mutation naming them". This run checks that a mutation is recorded and runs none; the observations are in part 5.

**9. Pre-gate classes**
- **Interface seam:** the other sides were read, `deck.pickMultipleObjects` and `registerE2eHook` in `e2e-test-surface.ts`. The cost hook has an end-to-end caller in the suite's `--cost`.
- **Completion claims:** each points to a log named above.
- **User-facing messages:** the strings in the code equal the form's section 2.9 table.
- **Required tests:** each step reaches its own assertion, as shown by the mutation failures.

**10. Departures**
- The cost hook is typed by module augmentation (part 2).
- The ADR amendment's reading of "no trailing break" (part 6).
- E-SF-STILL's mutation and the three others go red at "no list opened", not at a camera message.
- `line-l1.parquet` was generated into the worktree's own `target/fixtures/…`, because the other suites hardcode the main checkout's path.
- The hook `e2e-test-surface.ts` is untouched and `e2eSetViewState` is unchanged.
- The unit-test failure at the head is not mine to fix.

**11. For the cost-run tester**
- The suite reads the fixtures from `<repo root>/target/fixtures/manual-walkthrough/`, so run the generators in your checkout first.
- `--cost` uses window 1280x801, `--warmup 20 --trials 200` is the declared series, and it needs `tauri dev` with ports 9223 and 5180 free.
- The first launch needs no warm-up unless the attach wait is exceeded.
- The log shows the polygons file at two cameras.

**Holds, floor, app and log folder**
- Each heavy command ran inside its own shared hold, and every hold released.
- Floor checks (after fixtures, after the suite, after the mutations, at publish): "/c above floor", "/d above floor" each time.
- After every app run I listed the tree roots whose command line held `sf-build-1222` and stopped them with `taskkill //T //F //PID`. The last check shows no `spatial-ide-shell.exe` and no listener on 9223 or 5180.
- The app log folder `<profile>/AppData/Local/dev.spatialide.shell/logs` gained 12 session logs from my runs (names only; none opened, copied or hashed).
- Published: `ls-remote origin refs/heads/cut/several-features-under-the-pointer` gives 16a68645f1093fa3bac778fc93a03264796e2878, equal to the local HEAD. Porcelain is empty and no PR was opened.
- Model: claude-sonnet-5-5, no override. One context handoff received (a summary at compaction) and none produced.
- No output named the audit log.

REPORT PATH: state/consults/gates/2026-12-22-several-features-build-stage-b-worker-report.md
No call was refused.

---

The custodian's note, not the worker's words: the whole report of stage B (16043 bytes, sha256 c4bccda9834b60fe381b3a84932043864b7021cc6de434a4bb0009f30a6df5e9), as it arrived, its lines without the two-space indent the message frame adds. The path in its last lines is the one of the report on the stop, filed before; this file has a name of its own. The unit test it reports as timed out is run again by the tester, with the suites.
