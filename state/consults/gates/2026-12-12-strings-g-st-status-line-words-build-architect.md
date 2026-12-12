# G-ST (strings-g-st-status-line-words): the build at 0d6e07c4, the architect's full gate, PASS WITH NOTES

*Filed by the custodian. The report of the architect (Opus), G-ST's build at 0d6e07c4, one of its two full gates; by the facts script its first call was at 2026-12-12T11:15:22.888Z and its last at 2026-12-12T11:21:10.353Z, on claude-opus-5-5 alone, its calls Read 44, Grep 52, SubagentHandback 1. Received before 2026-12-12T11:21:52Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (13527 bytes, sha256 c037f9c70f2a1c5693d221d5d0f0b7292d9d99891ac15c7af7a00da5fe90200e). Nothing is changed. Gate-log row 1097. On its F2: SR-A3's comment came in with the tests of PR 330 at 3b013e58, and the node it means is shell-tiled-arm-stream-refusal-shown-to-the-user, whose NOTES item (2) is A3's mid-fill staleness; the closing amendment names it. Its F1 and the reviewer's finding 1 give different words for one line; the advisor's ruling ADV-2026-12-12-17 (`state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-17-g-st-the-comment-line-448-the-reviewers-line-one-worker-commit-no-narrow-read-for-it.md`) takes the reviewer's line, in one worker commit. Its F2 and F3 go to the closing amendment and to G-ST's series (that ruling's items 4 and 5).*

---

G-ST BUILD AT 0d6e07c46206bf552c502fbd3ced77e9657e2a45, ARCHITECT: PASS WITH NOTES; clauses untrue: 0; in place: yes; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 3, of which before the merge: 3

Reviewed: cut/strings-g-st-status-line-words @ 0d6e07c46206bf552c502fbd3ced77e9657e2a45 (base 4ce2f3462992ca56ce3f44141eb2483444076cdd, tests 94df061e2e4dfdfa3a455b25a1d6597437b2db20). All cites below are read at H.

Under §22 the verdict is: Correctness closed, Evidence closed for this read (the checks still owed are in F3), Documentation 2 findings to fix before the merge.

## 1. The four News at H

All four match their sources byte for byte. I checked this with anchored regexes using `\x{2019}` and `\x{2014}`. They match the code lines in `residencyStatus.ts`, line 24 and line 41 of the ADV-2026-12-06-08 ruling, and the lines W1 and W2 of the block (iii) filing.

**C-1**
- "Showing all features in view." True when sent.
  - `residencyStatusText` returns C-1 only when the status is not `partial` or `partial-failure`.
  - The only product producer is `candidateArmSession.ts`. Its `emitResidencyStatus` sends `settled: "complete"` only when `currentSettledState()` reads `settled-complete`.
  - That requires `isFillComplete` (a plan has run, not over budget, nothing tracked, the cover not truncated, no failed terminal, every covering tile complete), no pending viewport change and no untiled stream.
  - The other `candidate-within-budget` emissions all carry `partial` or `partial-failure`.
  - The declared gaps are D-1 (S-C1) and D-2 (not judged).
- "N features loaded" True. N is `canvas.getResidentCounts().totalResidentFeatures`, which is `TileResidentSet.totalResidentFeatures`.
- "including any outside the view." True. The resident set is not limited to the view, and "any" also covers none.

**C-2**
- "Showing N features" True. It is the same N, from the over-budget branch of `emitResidencyStatus`.
- "parts of this view are not drawn" True at a covering tile's grain. The flag is set in two places:
  - by `ingestAndMaybeEstablishFrame`, which calls `manager.setOverBudget(true…)` on a trimmed batch;
  - by `handleViewportChange`, which calls `setOverBudget(!fits…)`.
  - The declared gap is D-3.
- "to stay within the render budget" True when sent. The declared gap is D-4 (S-C2).
- "Zoom in to see more detail." Cannot say. The form declares it not judged (D-5), and the ruling did not change it.

**W1**
- "The map couldn’t load data from this file." True.
  - `candidate-first-look-failed` with `frame: false` comes only from the untiled sink's `onTerminal` in `issueUntiledQuery`.
  - It needs all of: `wasCurrent`, not self-cancelled, not re-emitted, no plan, a terminal other than `Completed`, not a session-ended terminal (that returns earlier), and `manager.gridFrame` null.
  - `establishFrameFromExtent` runs before that check, and it establishes a frame even for a degenerate extent (`deriveTileGridFrame` uses `MIN_ANCHOR_SPAN`). So a null frame means no batch with an extent was admitted.
- "Reopen the file to try again." True for a file opened directly: `App.tsx`'s `handleAdmitted` starts a new admission and a new session. Untrue in a session opened from a project, which is declared as D-6 and S-W1.

**W2**
- "The map couldn’t load data for this view." True. It is the same terminal, with a frame and `untiledRowsSeen === 0`. A reissue has cleared the tiles and reset `hasPlanned`.
- "Pan or zoom to try again." True. With a frame, `handleViewportChange` plans. `firstLookFailureStanding` then sends `candidate-fill-progress`, which clears the sentence. SR-B2-apply asserts this.

## 2. The three declared sentences at H

All three are byte-identical to §2.2. I checked each with an anchored regex across the form and the source. S-W1's second sentence is not in the source.

**S-W1**
- "is not true until … merges" True. The project's sentence is not in this piece (§0.4, §8 item 12).
- "refused while this session holds it (`skp.project_open_elsewhere`)" True.
  - `Projects::release_ended` keeps an entry whose dataset is live.
  - `LockRefused::Held` maps to `OpenFailure::OpenElsewhere`, and that maps to `SkpError::project_open_elsewhere`. The case "held" in `kernel/tests/project_reopen_skp.rs` pins it.
  - A failed first look does not close the dataset.
- "a new first look in a window that no longer holds the project" True. `handleAdmitted` rewrites `admittedDatasetRef`, and `heldProject()` returns null once `held.dataset` differs from it.
- The second sentence, "the same gap on main today", is on the form only and speaks of main at 074666e7 (Amendment 1 item 2). It was true there. At H the Old W1 is gone from the shell sources, which I confirmed by Grep.

**S-C1**
- "through a drag" True. `WorkingCanvas.tsx`'s `onViewStateChange` calls `reportViewport` on every tick.
- "120 ms debounce after its last camera change" True. `debounce` is trailing-edge and restarts its timer on each call, and `VIEWPORT_QUERY_MIN_INTERVAL_MS` is 120.
- "only marks the change pending and restarts the debounce" True. `onViewportChanged` sets `pendingViewportChange` and calls `debounced.call`.
- "no stream is outstanding to send another status" True. `settled-complete` needs `trackedTileCount === 0` and no untiled stream.
- "the old words had the same gap" True. No condition changed.

**S-C2**
- "clears the budget flag" True. `handleViewportChange` calls `setOverBudget(!fits…)` with `fits` true.
- "sends nothing until that fill settles" True. The over-budget emission set `standingWithinBudgetComplete = false`, so the not-settled branch returns with nothing sent.
- "the old words had the same gap" True.
- "its behaviour goes to the node that SR-A3's comment names" Cannot say. SR-A3's comment ("the node's notes, not this piece") refers to a node but gives no id, and `governance/PLAN.yaml` was not given to me. See F2.

## 3. The in-place rule

- `residencyStatus.ts` has 507 lines at H (read whole).
- At B it had 507 by arithmetic: the diff is 19 lines added and 19 removed, and §7 records 507 at the read commit. I did not read B directly.
- residencyStatus-U0.diff has 9 hunks: 131,2/2; 351,3/3; 356,3/3; 389,1/1; 444,2/2; 451,4/4; 458,2/2; 487,1/1; 492,1/1. I counted each hunk's lines, and every one deletes as many as it adds.

## 4. The worker's own words

- **The last line of W2's doc** ("An earlier first look is never read as current after a reissue …"): true.
  - In the sink's `onTerminal`, `wasCurrent` also compares `lookGeneration` with `untiledLookGeneration`.
  - `reissueUnrestricted` raises it before any await; only the synchronous `sessionEnded` return comes first.
  - Everything in that sink that emits a status is gated on `wasCurrent`: the S1 block, the open-fills block and the relinquished re-emit.
  - The session-ended route is not gated, but it emits no residency status. `endCandidateSession` and `App.tsx`'s `handleSessionEnded` set the session-ended refusal and the hover only.
  - The line stays within Amendment 1 item 1: it names the generation check, in place.
- **The W1 and W2 head lines** are true and are what §2.3 asks for (the human's line, block (iii), approved by ADV-2026-12-06-14 item 4, copied by script). I verified the bytes. The "by script" part rests on the worker's report.
  - The label "(that form's section 2.1, in short)" now heads clause-check lines carried over from the stream-refusal form. For W1, one of those lines is unqualified against §2.1: see F1.
- **The block-comment head lines** (C-1 and C-2 as ADV-2026-12-06-08 items 2 and 3 by item 5 of ADV-2026-12-06-14; the arm with a total keeping the words of decisions 24(a)/(b); the connective "Declared gaps … (section 2.2):") are true. The quoted total arm matches the code. They cover §2.3's four points.

## 5. Block-on-sight (§8)

None seen.
- Item 1: by B's commit subject, the span check at 15a6785c was filed. I did not read the record.
- Item 2: 11 files, all in §7's list.
- Item 3: the only `candidateArmSession.ts` change is the `standingWithinBudgetComplete` doc line.
- Item 8: the `layout.mjs` and `regression.mjs` literals are identical. The source `open-fills-fit-view.mjs` derives equals them.
- Item 9: the tag has §2.6's form. L1, M7, M15 and M16 are unchanged above their notes. The reviewer owns the tag check.
- Item 10: KNOWN-LIMITATIONS item 7 matches §2.5's New, and the note follows "ADR-028." and ends before " -->".
- Item 11: no record calls a `verify-mutation` run an observation of a mutation.
- The ceiling: 123 lines over 11 files, against 320 over 11.

## 6. Posture

- (a) **docs/09:** no change to its text, and nothing it governs changes.
- (b) **ADR-019 and ADR-020:** nothing changes. There is no SKP command, admission ticket, data-plane listener, origin or CSP change. I judged this from the whole diff; I did not read the ADR texts.
- (c) **The page's calls:** no Tauri command, capability or binding call is added, removed or changed. The diff holds only strings, tests, suite patterns, comments and documents.

## 7. Findings

**F1. Documentation, does not block, words only, fix before the merge.**
- Place: `residencyStatus.ts`, the doc comment of `FIRST_LOOK_FAILED_NO_FRAME_TEXT`, the clause-check line that begins " * frame, so nothing is drawn; its second holds because …".
- It says W1's second clause holds without the qualifier §2.1 gives it. S-W1, three lines below, states the exception.
- These are not the human's words (a comment carried over from the stream-refusal piece), so the worker applies them with no re-gate and the PR body lists them.
- Replace that one line, in place, with:
  ` * frame, so nothing is drawn; for a file opened directly, its second holds because opening the file again stops the old session`
- Clause check: "for a file opened directly" is `handleAdmitted`, which gives a new session and a new first look. The rest of the line is unchanged and true. The line count and the hunk counts stay equal.

**F2. Documentation, does not block, not words only, fix before the merge.**
- Place: S-C2's last clause, which is also ADV-2026-12-12-13 item 4, against SR-A3's comment in `candidateArmSession.refusal.test.ts`.
- The comment gives no node id, so the clause cannot be resolved.
- S-C2 is byte-fixed (§8 item 7), so I propose no words. The custodian names in the closing amendment the PLAN node id that SR-A3's comment means.
- If no such node exists, the clause is untrue. It then goes to the advisor before a commit (Amendment 1 item 3; §5 invalidator 2).

**F3. Evidence, owed, does not block this read, before the merge.**
- These checks of §9 are not yet seen:
  - `open-fills-fit-view.mjs` at the port, in the piece's own series, with record (c) reading the New C-1;
  - CI's shell run.
- The red run, `npm run verify` and the four mutations rest on the worker's report. Its logs are outside my read set.
- The closing amendment cites each of these.

## Files read
- The form: whole.
- In the reference folder: SIZES.txt, numstat.txt, residencyStatus-U0.diff and worker-report.md, whole; round.diff, whole, in two reads.
- `residencyStatus.ts`: whole.
- `candidateArmSession.ts`:
  - the `hasPlanned` doc;
  - `isFillComplete`, `currentSettledState` and `emitResidencyStatus`;
  - `endCandidateSession`, `ingestAndMaybeEstablishFrame`, `establishFrameFromExtent` and `cancelUntiledStream`;
  - `issueUntiledQuery` with its sink, `debounced`, `handleViewportChange`, `onViewportChanged` and `reissueUnrestricted`;
  - symbol greps.
- `candidateArmSession.refusal.test.ts`: case B, and a Grep for SR-A3 and "node".
- `App.tsx`: `handleSessionEnded`, `handleAdmitted`, `handleReopened`, `heldProject`, and the baseline `issueViewportQuery`; greps.
- `WorkingCanvas.tsx`: `reportViewport` and `onViewStateChange`.
- `debounce.ts`: `debounce`.
- `viewportStreamManager.ts`: the constant, by Grep.
- `extent.ts`: `chooseFitTarget`.
- `tileGrid.ts`: `deriveTileGridFrame`.
- `tileViewportStreamManager.ts`: `establishGridFrame`.
- `tileResidentSet.ts`: `totalResidentFeatures`.
- `kernel/src/project/mod.rs`: `release_ended`, plus a kernel Grep for `project_open_elsewhere` and `OpenElsewhere`.
- Directives, by Grep: the block (iii) filing, ADV-2026-12-06-08 and ADV-2026-12-12-13.
- docs/09: its title, by Grep.
- Greps of `frontends/shell` for the Old strings.

## Paths needed and not given
- `governance/PLAN.yaml`. Without it, F2 stays open.
- The worker's run logs (D:/wt-data/gst-1212/w). Without them, I take the red run, verify and the mutations from the report (F3).
- The span-check record under state/consults. For it I rely on B's subject line.
- The approved ADV-2026-12-06-14 draft under state/consults. For its item numbers I rely on the form's Authority.

## Departures from the brief
1. I read kernel source (`kernel/src/project/mod.rs`, and a Grep under `kernel/`) to check S-W1's clause on the refused reopen. It is in D:/wt/gst but outside the listed kinds of file.
2. One Grep failed with "Path does not exist" on a guessed path, `frontends/shell/src/residency/tileViewportStreamManager.ts`. I found the file with a Grep under `frontends/shell/src`. That was an error, not a refusal.
3. Round 25 item 2 asks for `<branch> @ <commit>` beside the verdict. It is on the line after the first, so that the brief's first-line form stays exact.

REPORT PATH: state/consults/gates/2026-12-12-strings-g-st-status-line-words-build-architect.md

No call was refused.
