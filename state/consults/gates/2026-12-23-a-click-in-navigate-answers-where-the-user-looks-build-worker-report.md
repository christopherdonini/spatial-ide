THE CLICK'S ANSWER BUILD: PUBLISHED 235b8ce857d95c5789af21638542698eda1365b3; base 2fe5464; commits 4; lines 394 of 495; red on the base 8 of 8; unit tests green 8 of 8; steps green 6 of 6 step runs; mutations red as named 16 of 16; whole shell exit 0; typecheck exit 0; several-features exit 0; selection exit NOT RUN; layout exit NOT RUN; command-bar exit NOT RUN; strings equal; cites exit 0; quotes exit 0; test-claims exit 0; verify-mutation exit 0

**READ THIS FIRST: the three suites selection, layout and command-bar were not run.** Each hard-codes fixture paths under `C:\dev\spatial-ide\target\fixtures\...` in the suite file.
- selection.mjs: `FIXTURES`.
- layout.mjs: `FIXTURE_DIR`, `FIXTURE_DEGREE` and `CORPUS_MANIFEST` (compat-corpus).
- command-bar.mjs: `FIXTURE_FILTER`.
- There is no env override. `C:/dev/spatial-ide` is off limits to me, and editing a suite is not mine to do.
- I did not choose. I ran everything else, including the whole several-features suite, and published.
- Those three need running by someone whose checkout holds the fixtures. My branch changes neither suite. Reading the code, RB14 and layout.mjs E-FOCUS are unaffected; I did not run them.
- A fourth item needs the custodian's ruling: whether the form wants those exits as a hard gate.

## Base and branch
- Worktree `D:/wt/click-build-1223`, branch `cut/a-click-is-answered-in-the-status-bar`.
- `git ls-remote origin refs/heads/cut/a-click-is-answered-in-the-status-bar` gave 235b8ce857d95c5789af21638542698eda1365b3, equal to HEAD. Status is clean and tracks origin. I opened no pull request and ran no build gate.
- The base HEAD and an empty status were checked at the start.

## §0.2 symbols (all stood at the base as stated)
- `initialLayoutState` has the Inspector open on "layer".
- `effectiveSizes`: Inspector open or closed changes the map width.
- StudioLayout owns the state. `onTableShownChange`, `revealProblems` and `attentionOthers` exist.
- `canvas/pickedHere.ts` exports `clickAnswer`.
- `apply` and `recordLayoutAction` write `layout.toggleInspector` and `layout.selectInspectorTab`, both in `surfaceRegistry.ts`.
- TabList ids are `inspector-tab-<id>`.
- `STATUS_BAR_HEIGHT_PX` is 48 (`src/layout/layoutConstants.ts`). `.status-bar` is a wrapping flex with a fixed height.
- `FeatureTab` has the type `LastClick`. `lastClickLine` is not exported and renders in every kind.
- App's `handleClickPick` sets `lastClick`. A new open sets it null. `sessionEnded` is null until the session ends.
- RB14 holds the 2026-10-09 ruling. `layoutBoundary.test.ts` does not cover `feature/`.
- `selection.mjs` E-STATUS-HEIGHT reads `bar.firstElementChild`. `layout.mjs` has E-FOCUS.

## Commits (numstat against §7; ceilings in brackets)
1. b3efd9d0f `feat: shell: a click is answered in the status bar while the Feature tab is out of sight (click-in-navigate-shows-nothing-when-the-inspector-is-closed)`
   - FeatureTab.tsx 36/1 [28].
   - StudioLayout.tsx 28/0 [34].
   - App.tsx 2/1 [4].
   - FeatureTab.test.tsx 21/1 [40].
   - StudioLayout.test.tsx 101/0 [110].
   - App.selection.test.tsx 52/0 [90].
2. 8f9ab892f `test: shell: the click's answer in the real app, at two window sizes`
   - styles.css 18/0 [14].
   - e2e/several-features.mjs 115/0 [110].
3. 6c6803af4 `docs: shell: the recorded mutations of the click's answer`
   - several-features.mjs +3, App.selection.test.tsx +5, FeatureTab.test.tsx +3, StudioLayout.test.tsx +7. Comments only.
4. 235b8ce85 `docs: the click's answer in the walkthrough, the suite's README and the known limitations`
   - MANUAL-WALKTHROUGH.md 30/0, e2e/README.md 3/1, KNOWN-LIMITATIONS.md 4/0.

Whole branch against the base, three-dot: 11 files, 428 insertions, 4 deletions.

Per-file totals for the eight §7 files, insertions plus deletions:

| File | Lines | Ceiling |
|---|---|---|
| FeatureTab.tsx | 37 | 28, over |
| StudioLayout.tsx | 28 | 34 |
| App.tsx | 3 | 4 |
| styles.css | 18 | 14, over |
| FeatureTab.test.tsx | 25 | 40 |
| StudioLayout.test.tsx | 108 | 110 |
| App.selection.test.tsx | 57 | 90 |
| several-features.mjs | 118 | 110, over |

- The eight files sum to 394, under 495. The three per-file overruns are reported as departures (class 8).
- No file outside §7 and §7.1 was touched.
- The three deleted lines in other files are import-line edits, plus the one `lastClickLine` inline text replaced by shared constants with the same words.

## The change by symbol
- `feature/FeatureTab.tsx`:
  - New constants `SEVERAL_TEXT` and `MAYBE_SEVERAL_TEXT`, now read by `lastClickLine` and by the new code. The tab's own words are unchanged.
  - New `export interface ClickAnswer { text; more }`.
  - New `export function clickAnswerOf(click: LastClick): ClickAnswer | null`:
    - `feature`: S1, or S2 when a different feature is pinned. `more` is true.
    - `nothing`: S6.
    - `several`: the shared several text.
    - `below-pick-resolution`: S3a.
    - `too-many`: S3b.
    - `session-ended`: null.
  - The id comes from `click.pick.id.toString()`. No coordinate appears.
- `layout/StudioLayout.tsx`:
  - New optional prop `clickAnswer?: { text; more } | null`.
  - `featureShown = state.inspector.open && state.inspector.tab === "feature"`.
  - `answerText = !featureShown && clickAnswer != null ? clickAnswer.text : ""`.
  - A `focusFeatureTab` ref plus an effect on `[featureShown]` focuses `#inspector-tab-feature`.
  - `revealFeature` opens the Inspector if closed and selects the Feature tab if another is in front, through `apply`. It uses the two existing class-C rows `layout.toggleInspector` and `layout.selectInspectorTab`. No new action id.
  - The footer's last child is `.click-answer-group`, always mounted. It holds the always-mounted `span.click-answer role="status"` and, only when `answerText !== ""` and `more` is true, the button "Open the Feature tab".
- `App.tsx`: `clickAnswer={admitted && lastClick !== null && sessionEnded === null ? clickAnswerOf(lastClick) : null}`.
- `styles.css`:
  - `.click-answer-group` is flex, `flex: none`, nowrap, gap 0.5rem.
  - `.click-answer-group:has(> .click-answer:empty)` is `position: absolute`, so an empty group takes no width, gap or line and stays in the accessibility tree.
  - `.click-answer-button` has `font: inherit` and padding.
- `e2e/several-features.mjs`:
  - Helpers `CA_STEP_MS`, `readInspector`, `setInspector`, `readBar`, `whole`, `box`, `clickAndCheck`, `oneFeature`.
  - Steps `stepCaClosed`, `stepCaTab`, `stepCaOpen`.
  - STEPS entries E-CA-CLOSED, E-CA-TAB, E-CA-OPEN after E-SF-CLOSE.

## Strings
`w-08-strings.mjs` compared the six strings with the advisor's fence: 6 lines, 408 bytes, sha256 da742109d501e3962d79827f2a0db16b677eede9d3a54e840ccb084785583f6c. Printed lines: `FENCE-OK`, S1, S2, S3a, S3b, S4 and S6 each `equal`, then `STRINGS-EQUAL`.

## Runs (log, exit code, summary lines). Scratch logs are in `D:/wt-data/click-build-1223/w/`.
- Red on the base (`w-04-base-red.log`, script `w-05-cmp-red.sh`):
  - 8 failed, 59 passed, 67 total.
  - Printed: `RED-ON-BASE-OK: failed set [CA1 CA2 CA3 CA4 CA5 CA6 CA7 CA8 ] equals the eight names; FAIL lines 8`.
  - Fault reasons: `clickAnswerOf is not a function`; no answer element.
- Green after the product (`w-07-green.log`): 3 files, 67 of 67 passed, rc 0.
- Fixtures (`w-10-fixtures.log`): 7 tests passed, rc 0, into `D:/wt/click-build-1223/target/fixtures/manual-walkthrough/`.
- Head build, `npm run build` in the shell (`w-39-head-build.log`): rc 0.
  - An earlier build in `w-01-prep.log` ended rc 2 on `tsc`, because the tests existed before the product code. Both `npm ci` runs there passed.
- Whole shell vitest at HEAD (`w-40-head-vitest.log`): rc 0. `Test Files 147 passed (147)`, `Tests 1831 passed | 1 expected fail (1832)`.
- Typecheck `npx tsc --noEmit` (`w-41-head-tsc.log`): rc 0, empty log.
- Whole several-features suite, one run (`w-43-sfwhole.log`): rc 0. `[several-features] 28 of 28 steps passed`.
  - E-CA-CLOSED, E-CA-TAB and E-CA-OPEN each passed at both sizes.
  - E-SF-DRAWN passed on the cost fixtures I generated. One console entry: `Failed to load resource: the server responded with a status of 404 (Not Found)`.
- `verify-mutation.mjs --base 2fe5464... --head HEAD` (`w-44-verify-mutation.log`): rc 0. `verify:mutation PASS — all 8 new test(s) have a recorded mutation naming them.`
- `verify-cites.mjs` (`w-45-cites.log`): rc 0. `verify:cites PASS — every rooted (in-tree) path:line reference across 6303 file(s) resolves. (337 loose reference(s) advised above.)` None of the advisories names a file of this branch.
- `verify-test-claims.mjs` (`w-46-claims.log`): rc 0. `verify:test-claims PASS — all 1388 claimed test(s) across 399 file(s) exist or are planned, superseded or withdrawn (15 planned, 67 superseded, 17 withdrawn, advisory).`
- `verify-quotes.mjs --show-cites` (`w-47-quotes.log`): rc 0. `verify:quotes PASS — 486 checked, 454 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 990 ruling cites resolved, 0 ruling-cite errors.`
- Unit tests, the eight by name: CA1 (FeatureTab.test.tsx), CA2 to CA5 (StudioLayout.test.tsx), CA6 to CA8 (App.selection.test.tsx). All green in the whole run, and verify-mutation found each named by a recorded mutation.
- RB14 is unedited and green. The branch adds no deletions to App.selection.test.tsx.

## Step runs (first look, H1; rectangles are [left, top, right, bottom])
- E-CA-CLOSED 1280x801 (PASS), bar [0,753,1280,801]:
  - one: answer [12,779.5,92.3,796.5], button [100.3,777.5,237.6,798.5]
  - nothing: answer [12,780.5,262.6,797.5], no button
  - several: answer [1049.8,769,1229.9,786], no button
  - refusal: answer [12,780.5,759,797.5], no button
- E-CA-CLOSED 1600x900 (PASS), bar [0,852,1600,900]:
  - one: answer [1120.2,868,1200.5,885], button [1208.5,866,1345.8,887]
  - nothing: answer [1049.8,868,1300.4,885], no button
  - several: answer [1049.8,868,1229.9,885], no button
  - refusal: answer [12,879.5,759,896.5], no button
- E-CA-TAB 1280x801 (PASS): answer [12,779.5,92.3,796.5], button [100.3,777.5,237.6,798.5], bar [0,753,1280,801].
- E-CA-TAB 1600x900 (PASS): answer [1049.8,868,1130.1,885], button [1138.1,866,1275.4,887], bar [0,852,1600,900].
- E-CA-OPEN (both PASS): after Enter the Inspector is open on the Feature tab with the focus on its head, it shows id 3, and the answer and button are gone.
  - 1280x801: canvas width 1014 before and 668 after.
  - 1600x900: canvas width 1334 before and 988 after.
  - The hover at the old pixel still read `id 3 @ (2600000.000, 1200030.000)`. Recorded, not asserted.
- The whole run repeated all six with the same rectangles.
- Each answer lay whole inside the bar as its last child. The bar stayed 48 px high.

## Mutation table
Each was applied alone, seen red, reverted, and `git status --porcelain` printed empty after each revert (`STATUS-EMPTY`). All were observed at 8f9ab892f. Logs: `w-29-mut-batchA.log` (unit only), `w-31-mut-batchB.log` (with the app). The comments are in commit 3.

| M | Changed lines | Failed | Message |
|---|---|---|---|
| M1 | `const id = click.pick.id.toString();` becomes `const id = idLine(click.pick);` | CA1 | `one feature, whose pick has an anchor: expected { …(2) } to deeply equal { text: 'Last click: id 42.', …(1) }` |
| M2 | `featureShown = state.inspector.tab === "feature"` | CA2 | `closed with Feature selected: the answer: expected '' to be 'Last click: id 7.'` |
| M3 | the `document.getElementById("inspector-tab-feature")?.focus();` line removed | CA3; E-CA-OPEN at both sizes | `the focus is on the Feature tab's head: expected <body>…`; step: `after Enter the page shows {"open":true,"tab":"inspector-tab-feature","focus":"",...}` |
| M4 | the span rendered only when `answerText !== ""` | CA4 (and CA2) | `TypeError: Cannot read properties of null (reading 'textContent')`; CA2: `open on Feature: the answer: expected '(no answer element)' to be ''` |
| M5 | `--status-h` is 72 px while an answer stands | CA5; E-CA-CLOSED and E-CA-TAB at both sizes | `during: expected [ '--layers-w=226px', …(8) ] to deeply equal [...]`; steps: `the canvas {...height":713} became {...height":689}, or the camera moved` |
| M6 | `clickAnswer={null}` in App.tsx | CA6, CA7, CA8; all three steps at both sizes | `one, on the Layer tab: expected '' to be 'Last click: id 7.'`; steps: `the bar's answer reads "", not "Last click: id 3."` and, for E-CA-OPEN, `... with button none` |
| M7 | `&& tool === "navigate"` added to the App condition | CA7 | `one: expected '' to be 'Last click: id 2.'` |
| M8 | `&& sessionEnded === null` dropped | CA8 | `after the session ended, by the real route: expected 'Last click: id 2.' to be ''` |
| M9 | `.click-answer { margin-top: 48px; }` in styles.css | E-CA-CLOSED and E-CA-TAB at both sizes (no unit test, as the row says) | `the answer [12.0,825.0,92.3,842.0] is not whole inside the bar [0.0,753.0,1280.0,801.0] as its last child` |
| M10 | `if (effect.row === "feature.inspect") document.getElementById("inspector-tab-feature")?.click();` added | RB14, CA6, CA7, CA8; E-CA-TAB at both sizes | RB14: `the Layer tab stays active: expected 'false' to be 'true'`; step: `the bar's answer reads "", not "Last click: id 3."` |
| M11 | `if (!state.inspector.open) apply({ kind: "toggle", region: "inspector" });` removed | CA3; E-CA-OPEN at both sizes | `closed: two rows: expected [ 'layout.selectInspectorTab' ] to deeply equal [ 'layout.toggleInspector', …(1) ]`; step: the page showed `"open":false` with answer and button still standing |
| M12 | the group moved before the STATUS_ITEMS map | CA4 | `before the first answer: expected [ '', false, null ] to deeply equal [ '', true, null ]` |
| M13 | `featureShown = false` | CA2, CA3; E-CA-OPEN at both sizes | `open on Feature: the answer: expected 'Last click: id 7.' to be ''`; step: the page showed the answer and button still standing |
| M14 | `setLastClick(null);` removed from the open path | CA8 | `after a reopen: expected 'Last click: id 1.' to be ''` |
| M15 | the S6 text replaced with "Last click: no feature there." | CA1 | `nothing: expected { …(2) } to deeply equal { …(2) }` |
| M16 | S3a and S3b exchanged | CA1 | `below the pixel rule: expected { …(2) } to deeply equal { …(2) }` |

- No test its row names stayed green, so there was no stop 5.
- Extra failures beyond a row's named tests:
  - M4 also failed CA2.
  - M10 also failed CA6, CA7 and CA8.
  - M13 also failed CA3.
  - M6 failed all three steps. The row named E-CA-CLOSED, E-CA-TAB and E-CA-OPEN.

## Clause tables

**The six strings of §2.4.** S1, S2, S3a, S3b, S4 and S6 are each equal to the advisor's fence by script. S5 is not a string of the bar.

**Limitation item (new item 107 of `KNOWN-LIMITATIONS.md`).**
- The words are the reviewer's fenced text, byte-copied by script (first line `107. ` plus the fence's first line, second line equal). A comment labels it a worker DRAFT, not the human's, for the advisor's ruling. The file's final newline is kept.
- The clauses against the built app:

| Clause | Verdict |
|---|---|
| answers at the end of the bar while the Feature tab is out of sight and the session has not ended | true. The group is the last child (E-CA-CLOSED, E-CA-TAB, CA4). The session-end part is by unit test CA8 (the real route), not by a real-app run. |
| the bar is two lines high | true. 48 px, from 753 to 801 and 852 to 900 in the observed rectangles; `STATUS_BAR_HEIGHT_PX`. |
| when the other items leave no room, the answer stands below them and is seen only by scrolling | cannot say. No over-budget bar was run in the app. By the code it is `.status-bar` with wrap, a fixed height and `overflow-y: auto`. |
| can happen while the bar says filling has finished, that attribute values were not kept, or that a selection ended, and more easily in a narrow window | cannot say. These states were not set up in the app, so the claim is not measured. |
| the Feature tab also says what the last click was | true by the code of `lastClickLine` (it renders in every kind). |

The reviewer's note 4 (a vertical scroll bar appearing in a full bar) was not looked at in the app: cannot say.

**Walkthrough Part AN.**
- Rows AN1 to AN3 are the architect's S5 lines 461 to 463. A script split each at " Expect: " and kept every word, including the "Do:" and "Expect:" labels. The Step and Expected cells equal the source (script `w-36-cmp.mjs`: AN1, AN2 and AN3 `EQUAL`).
- A "Before AN1" note names `polygons-overlap.parquet`, written by `generate_the_polygons_overlap_fixture`.
- A blank result log follows, and the intro labels the rows the worker's draft for the advisor's ruling.
- No duration appears in the Part.
- A dated note, 2026-12-24 (date from `date -u +%F` in bash), sits under Part W's result log after `- **W11:**`. It says that from this piece's merge, at row W7, with the Feature tab out of sight, the click's answer comes in the status bar and the selection does not change. No existing row is edited.

**README.** The several-features entry now says Fourteen steps, twenty-eight step runs: thirteen at two sizes. It lists the three new steps in STEPS order, and a paragraph says what each reads. The count sentence is an edit to an existing sentence so that it stays true.

`QUICKSTART.md`: no edit.

## §8 sights (yes means seen on the branch)
1. A map click that opens, closes or switches a panel: no. The layout state was unchanged after the click in E-CA-CLOSED and E-CA-TAB, and CA6 asserts it.
2. An element of this piece over the map or in the attention strip: no. The answer is in the status bar's footer.
3. RB14 edited: no. The diff of App.selection.test.tsx has no deletions.
4. A coordinate in the bar's answer: no.
5. The hover readout, the list or the tab's own last-click line changed in what it shows: no. The tab's line text is the same words from shared constants, and its tests are green.
6. A new action id, slash word or console row: no.
7. A timer that removes the answer: no. The only timer is the e2e step's own 60 s harness bound.
8. A string of §2.4 or the limitation item merged in words the advisor has not ruled: no. The strings equal the advisor's fence. Item 107 and Part AN are labelled drafts and are not claimed ruled.
9. One of the human's requests AC1, AC2, AC8, AC9, AB7 or W3 done in passing: no.

## The three rules of §2.3
- Rule 1: kept. The button writes no new record and uses only the layout's two existing class-C rows.
- Rule 2: untouched.
- Rule 3: claimed only for the click and the answer. The click moved neither the canvas nor the camera (E-CA-CLOSED, E-CA-TAB). For the button nothing is claimed. The canvas narrowed on pressing it (1014 to 668 and 1334 to 988), as the Inspector's own opening does. That is recorded, not asserted.

## Holds, floors, app checks and logs
- Holds are shared (`machine.ps1 hold shared -Project SpatialIDE`), with files `m-01` to `m-13` in `w/`. m-11, m-12 and m-13 were read at the end: each shows a `MACHINE_HOLD shared ... affinity=FFFF` line, `/c above floor` and `/d above floor` before and after the work, and `MACHINE_RELEASED`.
- No hold gave exit 96 to 99. The earlier holds (m-01 to m-10) ended without a stop.
- Floor checks by the brief's command: before step 1, and after steps 3, 5, 6 and 8, and after publish. All printed `/c above floor` and `/d above floor`.
- Before each app run, `appfree.sh` printed `app free after 0 s`, rc 0. After each run I stopped only this checkout's own `npx tauri dev` tree, with taskkill //T //F on its root pid, by script `w-26-killapp.ps1` after the first runs. Then tasklist showed no spatial-ide-shell.exe and no rows listened on 9223 or 5180.
- A last listing of processes holding `click-build-1223` showed only my own bash processes.
- New app session logs (names only; I opened, copied and removed none): session-1798071108.log (E-CA-CLOSED, second start), session-1798071796.log (E-CA-TAB), session-1798071917.log (E-CA-OPEN), session-1798076371.log (the whole several-features run). The warm-up start's new-log name was not recorded.
- The audit log was `D:/wt-data/click-build-1223/audit/publish.jsonl`. No output named it.

## Departures
1. One `sleep 1` early on, against the one-way-to-wait rule.
2. I read `worker.md` from the worktree copy (`D:/wt/click-build-1223/.claude/agents/worker.md`), not from `C:\dev\spatial-ide`.
3. The first E-CA-CLOSED app start ended at the attach wait (`never came up within 300000ms`), because cargo was still compiling the shell crate. I recorded it as a warm-up. I then ran one extra `cargo build --locked` in `frontends/shell/src-tauri` inside a hold (`w-18-cargo-build-shell.log`, rc 0) before the second start. The second start worked, so the run is not void.
4. I generated the three cost fixtures (`generate_the_cost_points_fixture`, `..._lines_...`, `..._polygons_...`) beyond the README's four, so the whole several-features run could pass E-SF-DRAWN. They are under the worktree's gitignored `target/fixtures/`.
5. For the mutation batches I stopped the app tree by script (`w-26-killapp.ps1`) after each mutation, inside the batch holds. In the batch logs, "LEFT" lines name only my own batch script's `timeout.exe`. I listed no session-log names per mutation run, so there are no per-mutation session logs named here.
6. Line ceilings: FeatureTab.tsx 37 against 28, styles.css 18 against 14 and several-features.mjs 118 against 110. The total, 394, is under 495. This is class 8 and §7 is not edited.
7. selection, layout and command-bar were not run (see the top).
8. The commit messages carry the brief's form: the summary line, an empty line, and the Co-Authored-By trailer for Claude Sonnet 5.5. I did not add the Claude-Session line from the harness's attribution reminder.
9. In the first line, "steps green 6 of 6 step runs" counts the three new steps at two sizes. The whole several-features run also passed all 28 of 28 step runs, and the six passed again there.
10. An accidental interactive `python3 -` call printed its banner and exited. Harmless.
11. The Edit tool's "File has not been read yet" on FeatureTab.test.tsx was not a refusal. I used sed for that edit.
12. I ran no `git stash`, rebase, merge, fetch, amend or force-push. I installed nothing, changed no lockfile, and ran cargo only with `--locked`.
13. Corrections to my own steps: 0 rounds.
14. Nothing of mine is running.

REPORT PATH: state/consults/gates/2026-12-23-a-click-in-navigate-answers-where-the-user-looks-build-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole as it arrived (22577 bytes, sha256 fa8b676273872c88612710f956b7d4ae147ac98833fb055ee261485645651b90). Three suites of the built app, selection, layout and command-bar, were not run: they read files made in the main checkout, and the custodian's brief closed that folder to the worker. That is a fault of the brief. They are run at the same head before the gates' verdicts, and that run has its own report.
