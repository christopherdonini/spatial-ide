# G-ST's twin (strings-g-st-twin-on-release-v0-2), the build at 6442c3ad, the reviewer's full gate, PASS WITH NOTES

*Filed by the custodian. The report of the reviewer (Opus), the build of G-ST's twin at 6442c3ad, one of its two full gates (the twin form's §9; Amendment 1 item 15); by the facts script its first call was at 2026-12-12T21:40:45.310Z and its last at 2026-12-12T21:48:59.040Z, on claude-opus-5-5 alone, its calls Bash 52, Read 28, Grep 10, Glob 2, SubagentHandback 1; the 26 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T21:49:57Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (17315 bytes, sha256 14ad549b2092df1432e1399d361ffba2daff7a847f97c2dd0465f746af41029a). Nothing is changed. Gate-log row 1103. Its F1 is answered by the span check's record filed in the same commit (`state/consults/2026-12-12-g-st-twin-the-span-check-for-release-v0-2-at-the-forms-commit-by-the-custodians-script.md`); its F2 (line 356) goes to the advisor with the architect's F1, whose words differ (ADV-2026-11-27-10 item 2); its F3 is owed before the merge.*

---

G-ST TWIN BUILD AT 6442c3ad0f1ec13f63def480344295d015ed71c6, REVIEWER: PASS WITH NOTES; News byte-equal and as the sources: 4 of 4; declared sentences byte-equal: 4 of 4; clauses untrue: 6, of which new: 0; S-C1-v02 clauses untrue or cannot say: 0; in place: yes; 11 files, 123 lines; mutations as the rows: 4 of 4; merges of main: 0; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing, else changes nothing; findings: 4, of which before the merge: 3; reviewed cut/strings-g-st-twin-on-release-v0-2 @ 6442c3ad0f1ec13f63def480344295d015ed71c6

All my scripts and their outputs are in D:/wt-data/gst-twin-g-1212/rv. They are named r-01 to r-25, and none was overwritten.

**First check** (r-01-preflight.txt, each exit code 0): rev-parse HEAD gives H. ls-remote gives H. porcelain is empty. merge-base gives B. The PR's head is H and its base is release/v0.2; it is a draft and open (r-15-pr.txt).

## 1. The four News
Scripts r-06-strings.mjs and r-07-strings.mjs, outputs r-06-strings.out and r-07-strings.out. r-06 stopped on my own extraction bug: S-C1-v02 is an indented blockquote. r-07 is the same script with that one line fixed. r-07's one FAIL, on line 444, came from my matcher, which found two candidates. r-08-line444.mjs and r-08-line444.out recheck it, exit 0.

**Byte-equality (all OK):**
- The 8 fences of the twin form's §0.1 equal the 8 fences of G-ST's §0.1, Old and New.
- C-1 and C-2, Old and New, equal the four fences of ADV-2026-12-06-08.
- W1 and W2 equal the span after "W1: " and after "W2: " on the human's lines in dir-block-iii.md.
- W1 and W2 each hold one U+2019 and no ASCII apostrophe. C-2 holds " — " (U+2014 with a space on each side) once.
- Each New is in residencyStatus.ts at H exactly once, and each Old is absent. Lines 452, 459, 487 and 492 equal the constant or return built around the New, byte for byte.

**Clause check at H** (by symbol, mostly in candidateArmSession.ts):
- **C-1 "Showing all features in view":** true when sent. It is sent only at settled-complete (`emitResidencyStatus`, `currentSettledState`, `isFillComplete`).
  - Untrue during a drag (D-1).
  - Untrue in the mint window (D-12). `reissueUnrestricted` neither cancels the earlier look nor clears `untiledStreamHandle`, and `issueUntiledQuery` assigns the handle only after `viewportQuery` and `dataPlaneAttach` return.
  - Both are named by Amendment 1 item 4.
- **C-1 "N features loaded":** true. N is `canvas.getResidentCounts().totalResidentFeatures`.
- **C-1 "including any outside the view":** true. In tileResidentSet.ts, `totalResidentFeatures` is summed across every tile and is not clipped to the view.
- **C-2 "Showing N features":** true. It is the same N.
- **C-2 "parts of this view are not drawn":** true at a covering tile's grain, through `setOverBudget(!fits, …)` in `handleViewportChange` and the ingest path. D-3 is declared.
- **C-2 "to stay within the render budget":** true when sent. Untrue through a fill (D-4), which Amendment 1 item 4 names.
- **C-2 "Zoom in to see more detail":** cannot say. It is not judged (D-5), as the form says.
- **W1 "The map couldn't load data from this file":** true when current. It needs the S1 guard `wasCurrent && !wasSelfCancelled && !relinquishedReEmitted`, a non-Completed terminal, `!hasPlanned` and `gridFrame === null`. Untrue in the mint window (D-13), which item 4 names.
- **W1 "Reopen the file to try again":** true for a file opened directly: the `[admitted]` effect cleanup calls `session.stop()`. Untrue in a session opened from a project (D-6), which item 4 names.
- **W2 "The map couldn't load data for this view":** true when current. It needs a frame and `untiledRowsSeen === 0`. Untrue in the mint window (D-13), which item 4 names.
- **W2 "Pan or zoom to try again":** true. `handleViewportChange` plans, and `firstLookFailureStanding` then sends `candidate-fill-progress`.

Six clauses are untrue, and all six are those Amendment 1 item 4 names. None is new.

## 2. The declared sentences (r-07)
**Byte-equality (all OK):**
- S-C1 and S-C2 are each at H once. Line 357 is " * " + S-C1 + " " + S-C1-v02 exactly. Line 358 is " * " + S-C2.
- The point 3 (b) sentence (307 bytes) is at H once.
- Line 449 is B's line 449 + " " + that sentence, and nothing else.
- S-W1's first sentence is absent, and "until the piece that shows" is absent.

**Clause check:**
- **S-C1:** true on the branch.
  - `onViewportChanged` sets `pendingViewportChange` and calls `debounced.call`.
  - `debounce` is trailing-edge and restarts its timer.
  - `VIEWPORT_QUERY_MIN_INTERVAL_MS` is 120.
  - `WorkingCanvas.tsx` reports camera changes through `onViewStateChange`.
  - settled-complete needs `!untiledStreamRunning` and `trackedTileCount === 0`.
- **S-C2:** true. `setOverBudget(!fits, …)` with fits true clears the flag. `standingWithinBudgetComplete` is false after an over-budget dispatch, so the within-budget call returns silent. SR-A3's comment is in candidateArmSession.refusal.test.ts. Its node, `shell-tiled-arm-stream-refusal-shown-to-the-user`, is done in the branch's PLAN.yaml.
- **S-C1-v02:**
  - "read as current" is true: `wasCurrent = untiledStreamHandle === stream`, and the handle is still the earlier stream in that window.
  - "can plan the view shown then" is true. `reissueUnrestricted` resets `hasPlanned`, `relinquishClearPending` and `pendingViewportChange`. The block after S1's, terms (i) to (viii), then calls `handleViewportChange(shownViewportBbox)`, which sets `hasPlanned`.
  - "the first clause can be sent" is true. With `hasPlanned` set, the new look's terminal takes S1's `emitResidencyStatus()`, which can send settled "complete".
  - "only partly filled" is true as a "can", by code reading. `resetFitForNewGeneration` clears `hasAutoFitRef`. The auto-fit is unreported: `fitToExtent` hands the box to `onViewShown`, not to `reportViewport`. So the re-fitted view is not planned. `isFillComplete` reads only the earlier plan's `lastCoveringTileKeys`. Not observed in the app, which the twin form and KNOWN-LIMITATIONS item 68 both say.
  - Untrue or cannot say: 0.
- **Point 3 (b) sentence:** true.
  - In kernel/src/project/mod.rs, `try_lock` gives `Held`, then `OpenFailure::OpenElsewhere`, then `SkpError::project_open_elsewhere`. That function is defined in protocol/skp/src/v0/error.rs.
  - Case "held" is in kernel/tests/project_reopen_skp.rs.
  - In App.tsx, `heldProject` returns null once `held.dataset` no longer matches `admittedDatasetRef.current`. `release_ended` I read by symbol only.
- **The two kept timing lines (451 and 458):** true. Apply and Clear reach `reissueUnrestricted` through `issueQueryRef`, and the Colour by refill reaches it through the attempt at App.tsx `issueQueryRef.current(null, null, …)`. In the window, the S1 branch reads `hasPlanned` false and emits `candidate-first-look-failed`.
- **Line 448's clauses:** true, as above.

## 3. Lines 448, 451 and 458 (r-07)
- Line 448 at H equals ADV-2026-12-12-17 item 1's line, and B's line 448 differs.
- Lines 451 and 458 are byte-equal to B's, and both are the timing lines.
- Main's W2 generation-check line, found once in pr406-into-main.diff, is absent at H. Neither "never read as current" nor "lookGeneration" is in the file at H.
- Lines 444, 445, 453 and 454 equal main's plus lines (r-07, and r-08 for line 444).

## 4. In place
r-03-U0.diff is byte-equal to the reference residencyStatus-U0.diff (r-04-basics.txt). The file has 507 lines at B and at H. All 10 hunks delete as many lines as they add: 131,2; 351,3; 356,3; 389,1; 444,2; 448,2; 452,3; 459,1; 487,1; 492,1 (r-09-places.mjs, r-09-places.out).

## 5. The ceiling (r-04-basics.txt)
numstat is byte-equal to numstat.txt. It lists §7's 11 files and no other: 62 added and 61 removed, 123 lines, against the ceiling of 320.

## 6. The places (r-09, and r-10-namesub.mjs with r-10-namesub.out)
- Twin and main diffs, compared file by file: 8 files are identical in their plus and minus lines.
- KNOWN-LIMITATIONS.md and MANUAL-WALKTHROUGH.md equal main's once the piece name is swapped (NAMESUB-OK).
- residencyStatus.ts differs from main's only at lines 357, 449, 451 and 458. These are the lines Amendment 1 item 10 declares.
- candidateArmSession.ts has one hunk, at line 528, equal to main's line.
- The three suite patterns are byte-identical. The `.source` that open-fills-fit-view.mjs builds equals the literals. The pattern matches a rendered C-1 and rejects the C-1 Old.
- KNOWN-LIMITATIONS item 7 is exactly main's change. Item 68 is byte-equal from B to H.
- Every remaining Old in the tree at H (r-25-oldgrep.txt) is one of the stay places of §2.4 and §0.5, the history above a dated note, or QUICKSTART (§2.8).

## 7. The walkthrough and the tags (r-09)
- K2, K3 and L6 each begin their Expected cell with "**[CHANGED 2026-12-12 by strings-g-st-twin-on-release-v0-2, by reading; not sighted since.]** ".
- L1, M7, M15 and M16 have no changed word above their dated note; for M16, after the two path changes are undone.
- There are 8 date places, all 2026-12-12, and the KNOWN-LIMITATIONS note matches them.
- No added line names G-ST's piece.
- Both of M16's quotes stand in governance/forms/frontends/POLISH-87-88-89-PREREGISTRATION.md at H, at its line 63 and its line 24. No POLISH form remains under frontends/shell.
- M18 is byte-equal from B to H.

## 8. The tests
**Files (r-09):** T changes only the four test files, and H over T changes none. The three renamed `it(` lines equal main's byte for byte. Each changed test is a §4.1 row.

**Red, green and verify** (r-11-runs.txt, r-12-red-detail.txt):
- **Red** (w-04-red.log): 4 files, 18 failed and 147 passed. Each failure is at an assertion, the Received value is the Old, and the 18 are exactly the §4.1 tests.
- **Green** (w-05-green.log): 165 of 165.
- **Verify** (w-08-verify.log): 123 files, 1570 tests passed, and the log ends rc=0.
- **Cites** (w-09-cites.txt): "verify:cites PASS".

## 9. The mutations (r-13-mut.mjs, r-13-mut.out)
residencyStatus.ts at H has sha256 af0710f54bb7e03f212452006becd3c52c9af41fd1a425515e71aef8cea32f7b, which equals the worker's value before and after every mutation. The logs were written after H's commit.

| mutation | failed, passed | the failures | extras | at |
|---|---|---|---|---|
| M-SL1 | 5, 160 | both renamed within-budget tests, U-FL3, SR-A4, SR-A-apply-success | 0 | assertions; Received is the Old C-1 |
| M-SL2 | 8, 157 | NO honest total, NOT stalled, stalled, settled partial, both stalled, SR-A3, SR-C, SR-C2 | 0 | assertions |
| M-SL3 | 4, 161 | APP-SR1, RS-F1's test, SR-B2-open in both cases | 0 | assertions |
| M-SL4 | 2, 163 | SR-B2-apply, RS-F1's test | 0 | assertions |

Each mutation fails exactly the tests its row names. The MUTATIONS-NOT-AS-PREDICTED line comes from w-10-mut.mjs's matcher: it looks for "RS-F1" in the × lines, but those carry only the test title. RS-F1 is the describe name, so it is reported as missing and the test as extra. The logs bear the worker out test by test. No record calls a verify-mutation run an observation.

## 10. No merge (r-04-basics.txt)
`log --merges B..H` is empty. Both commits carry a Signed-off-by trailer; I do not reproduce its address.

## 11. CI (r-14-checks.txt, exit 0; the head is H)
All 8 checks pass and none is pending:
- every commit is signed off
- no profile path in the range
- ported-notices (two runs)
- tauri build (NSIS, build-only, no signing) (two runs)
- typecheck · build · vitest · cargo test (two runs)

No governance job ran. The worker's cite check stands for it (Amendment 1 item 14).

## 12. Block-on-sight
None of items 2 to 14 seen.

Item 1, in part, I cannot say:
- The form is on main at b72c2ead (committed 21:20:50Z), it is byte-equal to twin-form.md, and it precedes T and H (21:31:45Z) (r-20-order.txt).
- No record of the span check run again for release/v0.2 at the form's commit is on main at b72c2ead, the worktree's origin/main (r-21-times.txt to r-24-span3.txt; see finding 1).

## 13. Posture (r-19-posture.txt)
- (a) **docs/09:** no change to its text, and nothing it governs changes.
- (b) **ADR-019 and ADR-020:** nothing changes. There is no SKP command, admission ticket, data-plane listener, origin or CSP change.
- (c) **The page's calls:** no Tauri command, capability or binding call is added, removed or changed. The diff holds strings, tests, suite patterns, comments and documents only. The only code lines that change are the four string literals.
- **Anything else:** no network access, listening socket, data-plane admission, file under `capabilities/` or dependency changes. No Cargo, package or tauri.conf file is in the diff.

## 14. Findings
1. **The span check at the twin form's commit** (Amendment 1 item 13; §8 item 1). Evidence. It does not block this gate, and it is due before the merge.
   - No record of the rerun for release/v0.2, with the open PRs into release/v0.2, is on main at b72c2ead.
   - My grep of H's tree (r-25) finds no Old place that §2 does not name. I did not read PRs into release/v0.2.
   - The custodian should name the record before the merge.
2. **Line 356 of residencyStatus.ts.** Documentation, words only, before the merge, or the advisor rules that it stands.
   - At H it reads, verbatim: ` * Declared gaps of C-1 and C-2, each with its clause check in the form of strings-g-st-status-line-words (section 2.2):`
   - The sentence after S-C1 on line 357 (S-C1-v02) has its clause check in the twin form's §2.2, not in G-ST's.
   - Not the human's wording.
   - §2.3 fixed this line "as the diff", and Amendment 1 item 10 does not list it, so changing it needs the advisor.
   - My words, in place: ` * Declared gaps of C-1 and C-2, each with its clause check in the form of strings-g-st-status-line-words (section 2.2), but for the timing sentence after the first, whose check is in the form of strings-g-st-twin-on-release-v0-2 (section 2.2):`
   - Clause check of my words:
     - "Declared gaps of C-1 and C-2" is true of lines 357 and 358.
     - "each with its clause check in … strings-g-st-status-line-words (section 2.2)" is true of S-C1 and S-C2, at G-ST §2.2.
     - "the timing sentence after the first" is true: line 357 is the drag gap, then the "Not covered … timing inside one request round trip" sentence.
     - "whose check is in … strings-g-st-twin-on-release-v0-2 (section 2.2)" is true: the twin form §2.2 holds S-C1-v02's clause check.
3. **The owed series.** Evidence, owed before the merge, outside this read.
   - The series is `open-fills-fit-view.mjs` on a measure build of H (Amendment 1 item 14; §9).
   - The merge also waits for the human's answer to ADV-2026-12-12-31 (Amendment 1 item 5).
4. **Records note.** Evidence, not before the merge, nothing to change.
   - The red, green and mutation logs name no commit.
   - The red run (21:30:26Z) came before T's commit, and T and H were committed in the same second.
   - They are tied by content: Received values are the Olds, the failing names are T's names, and the mutation base sha256 equals H's blob.

**The worker's report against the logs and the tree:**
- These claims hold: numstat, 507 lines, the 10 in-place hunks, red 18 and green 165, verify 1570, the date, the renamed tests, the sha256, the sign-off and ls-remote.
- Its "4 of 4 in substance" holds (item 9).
- None of its departures changes what lands:
  - the shortness: I read the commits and logs;
  - the date taken through an environment variable: the date is right;
  - the walkthrough and KNOWN-LIMITATIONS hunks applied by change run: they equal main's once the name is swapped;
  - the cite check running beside verify: it passed.

**Files read:**
- In the reference folder: SIZES.txt, tests-commit.txt, numstat.txt, twin-form.md, gst-form.md, worker-report.md, residencyStatus-U0.diff, round.diff, pr406-into-main.diff (in part), dir-block-iii.md (the W1 and W2 lines), dir-adv-2026-12-06-08.md, dir-adv-2026-12-12-17.md.
- In D:/wt-data/gst-twin-1212/w: w-04-red.log, w-04-red-lines.txt, w-05-green.log, w-08-verify.log, w-09-cites.txt, w-10-mut.mjs, w-10-mut.log, w-10-M-SL1.log to w-10-M-SL4.log, m-04-hold.txt, m-05-hold.txt, m-08-hold.txt; and the folder's listing.
- In D:/wt/gst-twin at H:
  - in full or in part: residencyStatus.ts, candidateArmSession.ts, WorkingCanvas.tsx, KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md, the three suites, governance/forms/frontends/POLISH-87-88-89-PREREGISTRATION.md;
  - by grep only: App.tsx, debounce.ts, viewportStreamManager.ts, tileResidentSet.ts, kernel/src/project/mod.rs, protocol/skp/src/v0/error.rs, kernel/tests/project_reopen_skp.rs, PLAN.yaml.
- Through git in the worktree only: main's b72c2ead (the form and two span-check records) and origin/main.

**Paths needed and not given:** none.

**Departures from this brief:**
- (1) My `gh pr checks 408` call (r-14) began with `cd D:/wt/gst-twin`, against "no cd". It wrote nothing.
- (2) r-07 is a sed copy of r-06 with one line changed.
- (3) I read main's objects through git in the worktree, to check the form commit and the span check.
- (4) The first line adds the branch @ commit, as Round 25 item 2 asks.

REPORT PATH: state/consults/gates/2026-12-12-strings-g-st-twin-on-release-v0-2-build-reviewer.md

No call was refused.
