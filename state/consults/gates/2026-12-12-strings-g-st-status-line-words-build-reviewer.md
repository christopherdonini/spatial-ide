# G-ST (strings-g-st-status-line-words): the build at 0d6e07c4, the reviewer's full gate, PASS WITH NOTES

*Filed by the custodian. The report of the reviewer (Opus), G-ST's build at 0d6e07c4, one of its two full gates; by the facts script its first call was at 2026-12-12T11:15:22.894Z and its last at 2026-12-12T11:23:11.348Z, on claude-opus-5-5 alone, its calls Bash 84, Read 10, SubagentHandback 1; the 42 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T11:24:32Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (20121 bytes, sha256 9e657a74486d1f8e658abf0b6b5a37af75ba66d6fc0fe236faf163347f1bcee4). Nothing is changed. Gate-log row 1098. Its finding 1 and the architect's F1 give different words for one line; the advisor's ruling ADV-2026-12-12-17 (`state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-17-g-st-the-comment-line-448-the-reviewers-line-one-worker-commit-no-narrow-read-for-it.md`) takes this report's line, in one worker commit with no narrow read (its items 1 to 3). Its finding 2 is answered in the header of the worker's report.*

---

G-ST BUILD AT 0d6e07c46206bf552c502fbd3ced77e9657e2a45, REVIEWER: PASS WITH NOTES; News byte-equal: 4 of 4; declared sentences byte-equal: 3 of 3; clauses untrue: 0; in place: yes; 11 files, 123 lines; mutations as the form's rows: 4 of 4; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 3, of which before the merge: 3 — reviewed cut/strings-g-st-status-line-words @ 0d6e07c46206bf552c502fbd3ced77e9657e2a45

My folder is D:/wt-data/gst-g1-1212/rv. Every check ran in the foreground, wrote its output to a file there and printed its exit code.

**Verdict.** There are no Correctness or Evidence blocks. The three findings are listed under item 12. Two are Documentation fixes, words only. The third is the port run the form schedules for later, which is owed before the merge.

**First check (r-01-first-check.txt, every rc=0).**
- `rev-parse HEAD` printed H.
- `ls-remote` for the branch printed H.
- `status --porcelain` printed nothing.

**Ref files and diffs (r-02-ref-and-diffs.txt, r-03-round.diff, r-04-rs-U0.diff).**
- The four ref files match SIZES.txt in size and sha256.
- My own `diff B H` is byte-identical to ref/round.diff (cmp rc=0). My `-U0` diff of residencyStatus.ts is byte-identical to ref/residencyStatus-U0.diff (cmp rc=0).
- The branch has two commits: T (parent B, the 4 test files only) and H (parent T, the other 7 files).
- The form is byte-identical at B and at H.

### 1. The four News, byte for byte
Script r-05-bytes.mjs, output r-05-bytes.out (rc=0).

**Byte checks:**
- The script took the 8 fences of §0.1. Each New is in residencyStatus.ts at H exactly once, compares byte-equal there, and is absent at B. Each Old is gone at H and was there once at B.
- Each New equals its filed source:
  - C-1 is the second fence of ADV-2026-12-06-08 item 2.
  - C-2 is the second fence of item 3.
  - W1 and W2 are the spans after "W1: " and "W2: " in the block (iii) filing.
- The form's C-1 and C-2 Olds also equal the ruling's first fences.
- W1 and W2 each carry U+2019 and no ASCII apostrophe. C-2 carries exactly one U+2014, with a space on each side.
- Result: 4 of 4.

**Clauses against the code at H:**

C-1:
- "Showing all features in view": **true when sent.**
  - Only `emitResidencyStatus` sends `candidate-within-budget` with `settled: "complete"`, and only when `currentSettledState()` reads `settled-complete`.
  - `settledState` requires `hasPlanned`, no pending viewport change, `trackedTileCount === 0` and no untiled stream. `isFillComplete` additionally requires not over budget, no truncation, no failed covering terminal and every covering tile complete.
  - The other producers of that kind send `partial` or `partial-failure`, which `residencyStatusText` maps to other text.
  - D-1 and D-2 are declared.
- "N features loaded": **true.** N is `canvas.getResidentCounts().totalResidentFeatures`, which on the candidate arm is `TileResidentSet.totalResidentFeatures`.
- "including any outside the view": **true.** It is the same resident count, not limited to the view, and "any" covers none.

C-2:
- "Showing N features": **true.** It is the same N.
- "parts of this view are not drawn": **true at a covering tile's grain.** The flag comes from `manager.setOverBudget(true, …)` in `ingestAndMaybeEstablishFrame`'s trimmed-batch branch, or from `setOverBudget(!fits, …)` in `handleViewportChange`. For a trim lying only outside the view I **cannot say**; that case is declared as D-3.
- "to stay within the render budget": **true when sent.** D-4 is declared.
- "Zoom in to see more detail": not judged, as the form says (D-5).

W1:
- "The map couldn’t load data from this file": **true.**
  - `candidate-first-look-failed` is sent only from `issueUntiledQuery`'s `onTerminal`, gated on `wasCurrent && !wasSelfCancelled && !relinquishedReEmitted`, a non-`Completed` terminal and `!hasPlanned`.
  - A session-ended terminal returns earlier.
  - It is `frame: false` only with `manager.gridFrame` null, so no extent was admitted.
- "Reopen the file to try again": **true for a file opened directly.** The App's admitted effect cleanup calls `void session.stop()`, and the new effect calls `reissue(null, …)`, a new first look. In a session opened from a project it is **untrue**, as declared by S-W1 / D-6.

W2:
- "The map couldn’t load data for this view": **true.** It needs a frame and `untiledRowsSeen === 0` (the `else if (… untiledRowsSeen > 0)` arm takes the other case).
- "Pan or zoom to try again": **true.**
  - `onViewportChanged` leads through the debounce to `handleViewportChange`.
  - With a frame, `onCameraChange` returns `planned`.
  - `firstLookFailureStanding` then sends `candidate-fill-progress`, which clears the sentence.

### 2. S-W1, S-C1 and S-C2
Same script (r-05).

**Byte checks:**
- The 3 blockquotes of §2.2 were extracted, and S-W1 was split before " The stream-refusal piece".
- S-W1's first sentence is at line 451 (prefix " * ", suffix " */"). S-C1 is at line 357 and S-C2 at line 358 (prefix " * "). Each appears exactly once and is byte-equal.
- S-W1's second sentence is in the source 0 times (Amendment 1 item 2 holds).
- S-W1 in full is in the refreshed draft once.
- Result: 3 of 3.

**S-W1 clauses:**
- "refused while this session holds it (`skp.project_open_elsewhere`)": **true.** `Projects::release_ended` retains the entries whose dataset is open; `ProjectLock::try_lock` maps `LockRefused::Held` to `OpenFailure::OpenElsewhere`, which maps to `SkpError::project_open_elsewhere` (kernel/src/project/mod.rs). The `"held"` case exists in kernel/tests/project_reopen_skp.rs.
- "opening the data file directly starts a new first look in a window that no longer holds the project": **true.** `handleAdmitted` writes `admittedDatasetRef` first, and `heldProject()` returns null once `held.dataset` no longer matches it.
- "is not true until the piece … merges": **true** as a statement of what is missing today. Whether that piece will make it true I **cannot say**, because it is unbuilt. The PLAN node `strings-g-st-project-sentence-after-a-reopen` exists.

**S-C1 clauses:**
- "through a drag": **true.** `WorkingCanvas.tsx`'s `onViewStateChange` calls `reportViewport` on every tick.
- "120 ms debounce": **true.** `debounce` is trailing-edge and restarts on each call, and `VIEWPORT_QUERY_MIN_INTERVAL_MS = 120`.
- "only marks the change pending and restarts the debounce": **true.** `onViewportChanged` is exactly `pendingViewportChange = true; debounced.call(bbox)`.
- "no stream is outstanding": **true.** `settled-complete` requires `trackedTileCount === 0` and no untiled stream.
- "same gap": **true.** The conditions are unchanged.

**S-C2 clauses:**
- "clears the budget flag": **true.** `setOverBudget(!fits, …)` runs with `fits` true.
- "sends nothing until that fill settles": **true.** `emitResidencyStatus` reads not-settled while `trackedTileCount > 0`, and `standingWithinBudgetComplete` is false after an over-budget dispatch, so it returns silent.

### 3. The in-place rule
Script r-09-hunks-tests.mjs, output r-09-hunks-tests.out (rc=0).
- residencyStatus.ts has 507 lines at B and at H.
- There are 9 hunks: −131,2/+131,2; −351,3/+351,3; −356,3/+356,3; −389,1/+389,1; −444,2/+444,2; −451,4/+451,4; −458,2/+458,2; −487,1/+487,1; −492,1/+492,1.
- Every hunk deletes as many lines as it adds.

### 4. The ceiling
Output r-09 and r-02.
- The diff touches 11 files, all of them §7's eleven and no other.
- It adds 62 lines and removes 61, so 123 lines change (≤ 320).

### 5. The places
Scripts r-07-reconstruct.mjs (it failed rc=1 on my own fence regex for indented fences; I kept it) and r-08-reconstruct.mjs, output r-08-reconstruct.out (rc=0, 29 of 29 PASS). Also r-03 and r-13.

- **KNOWN-LIMITATIONS.md at H** equals B with §2.5's Old replaced by its New, plus the note (date 2026-12-12, piece filled in) after the comment's last word `ADR-028`, joined by ". " and ending before " -->". It is whole-file equal, so item 56 and the rest are unchanged.
- **candidateArmSession.ts** differs in one line only (line 542, inside `standingWithinBudgetComplete`'s doc). It takes the New, prefixed "C-1, ".
- **The suite patterns:**
  - layout.mjs `WITHIN_BUDGET_PATTERN` and regression.mjs `FIND_WITHIN_BUDGET_PATTERN` are byte-identical to each other and to the §2.7 fence.
  - open-fills-fit-view.mjs's `WITHIN_BUDGET_PATTERN`, built by evaluating only its two `const` lines, has a `.source` equal to theirs, with no flags.
  - All three match a C-1 sample and refuse the Old.
- **Every residencyStatus.ts hunk is a §2.3 place:**
  - the `candidate-fill-progress` doc;
  - the block comment (two hunks);
  - the Item B paragraph;
  - the W1 doc head;
  - W1's tail, its constant and the W2 head;
  - W2's tail and its constant;
  - the two returns.
- **The §2.4 comments that stay are unchanged:**
  - The two fault-injector "Not covered" lines are at H lines 450 and 457, unchanged.
  - The within-budget case comments are unchanged.
  - `hasPlanned`, should-fix 1 and Item B in candidateArmSession.ts are unchanged, since only line 542 differs.
  - candidateArmSession.test.ts changes only one assertion, inside U-FL3.
  - open-fills' record name and layout.mjs's comment over its pattern are unchanged.
  - App.lateResult.test.tsx, e2e/source-changed.mjs and e2e/README.md are not in the diff.
- **The arm with a total** (line 491) is unchanged.

### 6. The walkthrough
Output r-06-rows.out (r-06-rows.mjs, rc=0) and r-08.
- Only lines 765, 766, 837, 842, 903, 911 and 912 differ; the line count is 2215 at both commits.
- K2, K3 and L6 at H each equal B with the tag plus one space at the head of the Expected cell and §2.6's Old spans replaced by their New spans. Each Old was there once.
- The tag `**[CHANGED 2026-12-12 by strings-g-st-status-line-words, by reading; not sighted since.]**` appears 3 times, each equal to §2.6's form with the date filled in.
- L1, M7, M15 and M16 at H equal their B rows with the dated note added at the end of the Expected cell, so no word above a note changes.
- L6's Old span appears once in the walkthrough at B (Amendment 1 item 6).
- The `<date>` places are 7 in the walkthrough plus KNOWN-LIMITATIONS item 7's note, all 2026-12-12 (w-07-date.txt reads `date -u +%F -> 2026-12-12`).

### 7. The tests
Output r-09 and r-13; the worker's logs in D:/wt-data/gst-1212/w, read only.

**Which tests changed:**
- Every test-file hunk sits in a test or constant that the §4.1 table names, or in the comment above the first describe (§4.1 asks for that change).
  - residencyStatus.test.ts: within budget; NO honest total; NOT stalled; stalled; settled partial; settled complete; both stalled and settled; RS-F1's W1/W2.
  - candidateArmSession.refusal.test.ts: the constants W1, W2 and OVER_BUDGET; SR-A4; SR-A-apply-success.
  - candidateArmSession.test.ts: U-FL3.
  - App.streamFailure.test.tsx: the constant W1.
- No other test changed.
- The test-name sets are equal except for exactly the three renames §4.1 marks.
- No new name holds an Old span ("Showing all {N} features in view", "byte-identical to the pre-existing", "unamended", "farthest").

**Red first:** w-06-red.log shows 18 failed and 147 passed (165), with all 4 files failing. Every failure is a `toBe` AssertionError with Expected = New and Received = Old. The 17 AssertionError blocks cover 18 tests because the two SR-B2-open cases share one block.

**Green:** w-10-verify.log shows `npm run verify` at rc=0, with 134 files and 1711 tests passed.

**Mutations:** w-11-mutations.log shows that before each run residencyStatus.ts's sha256 was b3b7a0c6d2eb1b3ab6763c6011e05fa07147fbe193cae9cd148f618329b43de6. That is the blob at H (I recomputed it), and the file was restored to it after every run. Each mutation failed exactly the tests its row names:
- **M-SL1** (5 failed): the two renamed within-budget tests, U-FL3, SR-A4 and SR-A-apply-success.
- **M-SL2** (8 failed): NO honest total; NOT stalled (renamed); stalled; settled partial; both stalled and settled; SR-A3; SR-C; SR-C2.
- **M-SL3** (4 failed): APP-SR1, RS-F1 and SR-B2-open × 2.
- **M-SL4** (2 failed): SR-B2-apply and RS-F1.

Each failure is an AssertionError at a `toBe` line, and every run exited rc=1. The result is 4 of 4. These are applied mutations; no record calls a `verify-mutation` run an observation.

### 8. The worker's own words
All at H, in residencyStatus.ts unless named.
- **W2 doc, last line** ("An earlier first look is never read as current after a reissue: …"): **true.**
  - `wasCurrent` in `issueUntiledQuery`'s `onTerminal` compares `lookGeneration === untiledLookGeneration`.
  - `reissueUnrestricted` raises `untiledLookGeneration` as its first statement after the synchronous `sessionEnded` check, before any await.
  - The status emits (the re-emit, the S1 block, the plan block) are all gated on `wasCurrent`.
  - The session-ended route is ungated but sends no residency status.
- **Block comment head**, lines 351–353 ("C-1 and C-2 are now ADV-2026-12-06-08 items 2 and 3 … go in by item 5 of the human's approved ADV-2026-12-06-14 …; The arm with a total keeps decisions 24(a)/(b)'s …"): **true.** The returns are at lines 487 and 492, and line 491 is unchanged. Item 5 of the approved draft in state/consults is "The advisor's two status sentences of ADV-2026-12-06-08 … go the same way".
- **Line 356** ("Declared gaps … in the form … (section 2.2)"): **true.**
- **The constants' head lines** ("the human's line W1/W2 of the block (iii) filing, approved by ADV-2026-12-06-14 item 4, copied from the form … by script"): **true.**
  - Item 4 of the approved draft names "Y4, W1 and W2".
  - The worker's w-03-extract.mjs reads the form's fences, and w-07-source.mjs writes from those files.
- **"(that form's section 2.1, in short)"** on both docs: true for W2. For W1 it is true but for one retained line; see finding 1.

### 9. CI
`gh pr checks 406` went to r-10-pr-checks.txt (rc=0). PR 406 is open and a draft, and its head is H (r-11-pr-view.txt, rc=0). r-12-run-heads.txt (rc=0) shows every run's headSha is H. All checks pass:
- every commit is signed off: pass
- no profile path in the range: pass
- ported-notices (push): pass
- ported-notices (pull_request): pass
- tauri build (NSIS, build-only, no signing) (push): pass
- tauri build (NSIS, build-only, no signing) (pull_request): pass
- typecheck · build · vitest · cargo test (push): pass
- typecheck · build · vitest · cargo test (pull_request): pass

### 10. Block-on-sight (§8)
None seen.
- For item 1: the form's commit 15a6785c is an ancestor of B, B's subject records the span check at 15a6785c, and Amendment 1 answers open point 1 (r-15-order.txt, rc=0).
- Items 2 to 12 were checked by items 3 to 8 above.

### 11. Posture
Output r-13-posture.txt. Its rc=1 comes only from the final `grep -c` counting 0.
- **(a) docs/09:** no change to its text, and nothing it governs changes. No path under docs/, kernel/, protocol/, engine/ or renderer/, no src-tauri path and no capability file is in the diff.
- **(b) ADR-019 and ADR-020:** nothing changes. There is no SKP command, admission ticket, data-plane listener, origin or CSP change.
- **(c) The page's calls:** no Tauri command, capability or binding call is added, removed or changed.
  - Of the 102 changed lines in .ts/.tsx/.mjs files, 50 are comments.
  - The other 52 are string literals, regex literals, `it(` names or `toBe` arguments, listed in r-13.
  - 0 changed lines mention invoke, @tauri, a capability or `listen(`.

### 12. Findings

**1. Documentation (must-fix before the merge). Words only; does not block.**
- **Where:** frontends/shell/src/residency/residencyStatus.ts, the doc of `FIRST_LOOK_FAILED_NO_FRAME_TEXT`, line 448 at H.
- **The problem:**
  - The retained clause-check line says W1's second clause holds without qualification.
  - Line 451 (S-W1) in the same comment says it is not true in a session opened from a project.
  - §2.3 asks for §2.1's check "in short", and §2.1 qualifies it ("True for a file opened directly … Untrue in a session opened from a project").
- **It is not the human's wording.** The worker applies these words with no re-gate, and the PR body lists them.
- **Current line, verbatim:** ` * frame, so nothing is drawn; its second holds because opening the file again stops the old session`
- **Replacement, verbatim:** ` * frame, so nothing is drawn; its second holds for a file opened directly, because opening the file again stops the old session`
- **Clause check of the replacement:**
  - "for a file opened directly": the §2.1 W1 row; S-W1 at line 451 states the project case.
  - "opening the file again stops the old session": App.tsx's admitted effect cleanup calls `void session.stop()`.
  - "and starts a new first look" (line 449, unchanged): the same effect calls `reissue(null, activeFilterRef.current)`.
  - It replaces one line with one line. The file stays at 507 lines and the hunk stays equal-count.

**2. Documentation (record; must-fix before the merge). Words only; does not block.**
- **Where:** D:/wt-data/gst-g1-1212/ref/worker-report.md, RUNS section, the line about the residencyStatus.ts sha256 before the mutations.
- **The problem:** the hash is written with 63 hex digits, `…329b43de`. The full value, from w-11-mutations.log and recomputed from the blob at H, is b3b7a0c6d2eb1b3ab6763c6011e05fa07147fbe193cae9cd148f618329b43de6 (r-14-report-hashes.txt, rc=0). Every other hash in the report is 64 digits.

**3. Evidence (owed before the merge). Not failed; does not block this gate.**
- **Where:** the form's §1 (may claim), §5 (prediction 3) and §9 (Checks).
- **What is owed:** `frontends/shell/e2e/open-fills-fit-view.mjs` at the port, in the piece's own series, with its record (c) reading the New C-1. The worker's report says it is not yet run.
- **Until then:** the §1 port claim and §5 prediction 3 stay open.

### Files read
- D:/wt/gst:
  - the form (whole);
  - frontends/shell/src/residency/residencyStatus.ts (lines 340–507 at H, plus the diffs);
  - candidateArmSession.ts (lines 690–889 and 1290–1819, plus greps);
  - frontends/shell/src/streaming/debounce.ts;
  - frontends/shell/src/canvas/tileResidentSet.ts (lines 100–125);
  - frontends/shell/src/canvas/WorkingCanvas.tsx (lines 1116–1135, 1680–1695 and 2105–2240, plus greps);
  - frontends/shell/src/App.tsx (lines 1216–1240, 1296–1302 and 1905–1925, plus greps);
  - kernel/src/project/mod.rs (lines 255–285 and 770–800, plus greps);
  - a grep of kernel/tests/project_reopen_skp.rs;
  - the three e2e files at the pattern sites;
  - the four test files (by script and grep);
  - MANUAL-WALKTHROUGH.md and KNOWN-LIMITATIONS.md (by script);
  - in state/directives, the ADV-2026-12-06-08 ruling and the block (iii) filing;
  - state/consults, the ADV-2026-12-06-14 approved draft;
  - state/drafts, the refreshed architect draft (by script);
  - a grep of governance/PLAN.yaml;
  - a grep of docs/README.md.
- D:/wt-data/gst-g1-1212/ref: all five files.
- D:/wt-data/gst-1212/w: w-03-extract.mjs and .out (greps), w-07-source.mjs (grep), w-07-date.txt, w-11-mutations.mjs and .log, lib.mjs, w-06-red.log, w-10-verify.log, and w-12-M-SL1 to w-12-M-SL4.

### Paths needed and not given
None. Everything read outside ref/ and w/ is inside D:/wt/gst.

### Departures from the brief
1. Two of my calls began with `cd` (`cd /d` in the r-02 call; `cd /d/wt/gst` in one grep call), against "no cd". All their paths were absolute.
2. Beyond `gh pr checks 406`, I ran two more read-only gh calls: `gh pr view 406` (r-11) and `gh run view` for the six run ids (r-12).
3. r-07-reconstruct.mjs failed (rc=1) on my own fence regex. I kept it and its output, made r-08-reconstruct.mjs from it by `sed` (a new file, nothing overwritten) and re-ran.
4. My file numbers r-11 to r-15 differ from the brief's item numbers; each item above names its own file.

REPORT PATH: state/consults/gates/2026-12-12-strings-g-st-status-line-words-build-reviewer.md

No call was refused.
