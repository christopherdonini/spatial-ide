# The strings piece G-Y4 (strings-g-y4-current-view-reason), the reviewer's build gate at 09f24d16: PASS WITH NOTES

*Filed by the custodian. The reviewer's report (Opus), one of the two full build gates the form names (`governance/forms/frontends/G-Y4-CURRENT-VIEW-REASON-PREREGISTRATION.md`, section 9), of the build head 09f24d167a905616c803a175efb158ce2a7b718f on draft PR 416. By the facts script its first call was at 2026-12-14T23:41:58.912Z and its last at 2026-12-14T23:48:39.529Z, on claude-opus-5-5 alone, its calls Bash 62, Read 30, Grep 22, SubagentHandback 1. The 31 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the script lists none that names it. Received before 2026-12-14T23:49:43Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (18902 bytes, sha256 ce836c857c142db63599afb370b5f3d722b38b915d40507ee19c7b4a25dd5adf). Gate-log row 1128. Its findings are words only; the PR body takes the reviewer's words for its findings 1 and 2, which cover the architect's finding 1. The worker's report (`state/consults/gates/2026-12-14-strings-g-y4-current-view-reason-build-worker-report.md`) says its byte check passed 19 checks; both gates count 18 PASS lines in its log. The filed report is not edited.*

---

G-Y4 BUILD AT 09f24d167a905616c803a175efb158ce2a7b718f, REVIEWER: PASS WITH NOTES; byte check: 5 of 5 steps; clauses untrue: 0; D-1/D-2 untrue in ordinary use: 0; 4 files, 10 lines; mutations as the form: 3 of 3; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 2, of which before the merge: 2; cut/strings-g-y4-current-view-reason @ 09f24d167a905616c803a175efb158ce2a7b718f

All files below are in D:/wt-data/gy4-g1-1214/rv.

**Preconditions.** All three passed with rc=0.
- r-01-head.txt: HEAD is H.
- r-02-lsremote.txt: the remote branch is at H.
- r-03-status.txt: 0 bytes, so the tree is clean.
- r-05-log.txt: there is one commit in B..H, and its parent is B.
- r-06-mergebase.txt: the merge base with origin/main is B.
- r-07-diff.txt is byte-identical to ref/round.diff (cmp rc=0).
- r-37-sizes.txt: the ref files match SIZES.txt.

## Correctness
No finding.

## Evidence
No finding.

## Documentation (both must be fixed before the merge; neither blocks)
See findings 1 and 2 under item 13.

---

### 1. The byte check, my own (form §4.5)
Script r-10-bytecheck.mjs, output r-11-bytecheck.log, rc=0. It read the New from the filed Y4 line and the doc comment from the fence of ADV-2026-12-14-14 item 5, both in D:/wt/gy4.

- **Step 1, PASS.**
  - One `Y4: ` line.
  - The New is 92 bytes and 88 code points.
  - Its only code points above U+007F are U+2019 and U+2019.
  - It holds no `"` and no `\`, and not the third sentence.
  - Its sha256 is 3d1e0d150aa10e9960da7fde9e0674b8851130bb7e8145cec734fd7b13e48d8e, the same as the worker's t-new.txt.
- **Step 2, PASS.** The declaration line occurs once. The next line has the shape two spaces, literal, `;`. The literal parsed as JSON equals the New byte for byte, and the line has no CR.
- **Step 3, PASS.** Each test line occurs once, ends with the literal followed by `);`, and its literal equals the New.
- **Step 4, PASS.** The line above the declaration equals the one line inside the item-5 fence (the fence spans the ruling's lines 31 to 33; 573 bytes).
- **Step 5, PASS.**
  - The New inside the form's §2.4 New span equals step 1's New.
  - There is exactly one `| G1 |` row, and it holds the span once and `*"`New`"*` once.
  - It holds neither "Not available yet" nor the old data phrase.

**Comparison with the worker's run** (r-13-wbytelogs.txt, r-14-wbytediff.txt):
- w-07-bytecheck2.log agrees with my run on every step and on the counts (92 bytes, 88 code points, 2019,2019).
- Its first run, w-06-bytecheck.log, failed one check, "step5 row G1 once", because it printed "G1 rows 10". Its row finder was `l.startsWith("| G1")||/^\|\s*\**G1\b/.test(l)`, which also matches rows G11 to G19 (lines 342 to 350 of the walkthrough; r-31-g1loose.txt). That makes 10 rows.
- w-07 narrowed the finder to `startsWith("| G1 |")`. That was the only change to the script, and nothing in the tree changed. This agrees with the worker's account.
- w-07 records 18 PASS lines, not the 19 the worker's report and the PR body claim (r-29-wcount.txt). This is finding 1.

### 2. The New, clause by clause, against the code at H
- **"The map hasn’t drawn this file’s data yet": TRUE.**
  - The reason renders only while `currentDisabled` holds (`PublishControls`, `{currentDisabled && (`). `currentDisabled` is `currentViewOptionDisabled(currentViewAvailable)`, where `currentViewAvailable` is `viewBox !== null` from `useSyncExternalStore(subscribeViewBox, getViewBox)` in `PublishPanel`.
  - In App.tsx, `handleAdmitted` sets `viewBox.set(null)` at each open. That is the only null write; the grep found `viewBox.set` only there and in `showBox`.
  - Each open mints a fresh `DatasetHandle` (`open_attempt` in kernel/src/skp.rs). `WorkingCanvas` is keyed on it, so `hasAutoFitRef` starts false.
  - In WorkingCanvas.tsx, `pushBatch` and `pushTileBatch` run the one-shot auto-fit at the first batch with a non-null extent. `fitToExtent(…, false)` calls `render()` and then `onViewShownRef.current`, which reaches `showBox`.
  - While the box is null, no batch with geometry has reached this canvas, so nothing of the file is drawn.
- **"yet": TRUE.** "Hasn't … yet" makes no promise. In the D-1 cases it stays literally true, and a pan or zoom still sets the box.
- **"Pan or zoom the map": TRUE.**
  - `controller: true` is unconditional.
  - A pan or zoom tick runs `onViewStateChange`, then `reportViewport` (with `computeAuthoritativeViewportBbox`), then `onViewportChangedRef`, then App's `onViewportChanged`, then `showBox(bbox)`, and the box becomes non-null.
  - The option is enabled on that render, with no debounce on the availability path.
- **"or choose Whole dataset": TRUE.**
  - The `whole` radio has no `disabled` prop.
  - `resolvePublishScope("whole", …)` returns `{ kind: "whole-file" }` without reading a box.
  - The button's term `(scope === "current" && currentDisabled)` no longer holds.
  - Reading, not a finding: the paragraph also renders while Whole dataset is already the choice, because the condition does not test `scope`. The clause is an offer, and it stays true then.

Untrue clauses: 0. Invalidator 1 is not met.

### 3. D-1 and D-2 (invalidator 2)
- **D-1: not untrue in ordinary use.**
  - In all three cases (no batch with geometry, a session ending before the first draw, the instrumented-only ceiling refusal), the box is null and nothing is drawn, so clause 1 is literally true.
  - A pan or zoom still reaches `showBox` through `onViewStateChange`, so the remedy clause holds for enabling the option. The New says nothing about a summary or an export after that.
  - Cannot say whether the engine admits a zero-row file; the form declares this unchecked. If it does, the above holds.
- **D-2: not untrue.**
  - `fitToBounds` returns false when `chooseFitTarget(fitAnchorRef.current)` is null, so Zoom to layer moves nothing and no box is reported.
  - The New says to zoom the map, not to press that button. A wheel or double-click zoom works.
  - D-2 is reachable only before the first batch with geometry, or in a D-1 case. After any such batch, the auto-fit has already set the box. A later `resetFitForNewGeneration` clears the anchor but never the box.

### 4. The doc comment (§2.2) and row G1's New span (§2.4)
**The doc comment:**
- "shown while the view box is null": TRUE (`PublishControls` condition over `viewBox !== null`).
- "which it is after an open until the map first reports the view it shows (`getViewBox`'s doc)": TRUE. `handleAdmitted` nulls the box, and `showBox` is reached from `onViewShown`, `onViewportChanged` and `onViewportWithinLastQuery`. The `PublishPanelProps.getViewBox` doc says the same (paraphrase).
- "the first two sentences of their answer at the sitting's row Y4 (block (iii), filed 2026-12-06)": TRUE (byte check, step 1; the filed source's title names block (iii), and its file name carries 2026-12-06).
- "approved with ADV-2026-12-06-14 item 4": TRUE. The approved draft's item 4 names Y4 (r-20-adv0614.txt).
- "in place of their words of 2026-10-14 (the form's Amendment 4, item 3)": TRUE as history. That cite is main's own, and it is unchanged.
- "copied by script from the filed source that the form of the strings piece G-Y4 names": TRUE.
  - w-04-texts.mjs cuts the New from the filed Y4 line, and w-05-change.mjs writes only those texts.
  - The doc comment came from the ruling by a line-prefix filter. There is one such line, and my step 4 shows it equals the item-5 fence.
- Reading, not a finding: "the form's section 2.4, OPEN-1 (a)" keeps main's unnamed referent. That referent is EXPORT-CURRENT-VIEW-AFTER-UNREPORTED-FIT-PREREGISTRATION.md, whose §2.4 holds the 2026-10-14 reason and whose Amendment 4 item 3 is the comment's approval. A reader could now take "the form" to be G-Y4's form, because the comment names that form later. The form's §2.2 declares this reading, the words are the advisor's, and the referent is unchanged from main, so I raise no finding.

**Row G1's New span:**
- "a reason paragraph below the two options": TRUE (the `<p className="publish-scope-disabled-reason">` comes after both labels inside the fieldset).
- "reads, verbatim, *"…"*": TRUE byte for byte (step 5).
- "the human's words, given at the sitting's row Y4": TRUE.
- The rest of row G1 is unchanged (r-35-restcheck.log: the removed line with the Old span swapped for the New equals the added line).
- Rows Y1 and Y4 are unchanged: the only walkthrough hunk is line 333. Both stay true by item 2.

### 5. The ceiling (§7)
- Source: r-04-numstat.txt, identical to ref/numstat.txt (r-36-refs.txt).
- Files: PublishPanel.tsx 2/2, PublishPanel.test.ts 1/1, App.selection.test.tsx 1/1, MANUAL-WALKTHROUGH.md 1/1.
- That is 4 files, all §7's, and 10 lines against a ceiling of 40. The merge base is B.

### 6. Declared unchanged (§5)
None changed.
- The diff's only code line is the literal of `CURRENT_VIEW_DISABLED_REASON`.
- `currentViewOptionDisabled`, `resolvePublishScope`, `PublishControls` (apart from the constant), every panel state, `handleAdmitted`, `showBox`, the three callbacks, WorkingCanvas.tsx, S-24 and its test, KNOWN-LIMITATIONS, the e2e suites and README, the commands, `capabilities/`, and the kernel, engine, protocol and ADRs do not appear in the diff.
- r-17-shas.txt: `git diff --quiet B H` over App.tsx, WorkingCanvas.tsx and src-tauri gives rc=0. r-28-posture.txt: a scoped numstat over docs, protocol, kernel, engine and src-tauri is empty.

### 7. The places (§2.2 to §2.5)
- **Every hunk is a §2 place** (r-33-oldcheck.log, r-35-restcheck.log). There are five changed lines:
  - the literal (§2.2), whose Old equals the form's fence at line 35;
  - the doc comment (§2.2): its Old equals the fence at line 122, and its New the fence at line 126;
  - UPP1 (§2.3), whose Old equals the fence at line 143;
  - RCV3 (§2.3), whose Old equals the fence at line 148;
  - G1 (§2.4), whose Old span is the fence at line 158 and whose New span is the fence at line 162.

  Each test line and the G1 line differs only in its span. Invalidator 5 is not raised.
- **§2.5's places are unchanged.** They are rows Y4 and Y1, Part G's `OPEN` row, the history lines, KNOWN-LIMITATIONS, styles.css, the RECORDED MUTATION comments, S-24 and its test, and the forms. None of them is in a hunk, and each file has exactly one changed line (two in PublishPanel.tsx).

### 8. The tests and the mutations
- **No test is added.** Each test file's numstat is 1/1, and each changed line differs only in its `toBe` literal (r-35-restcheck.log).
- **Mutation script.** w-11-mut.mjs applies each mutation as the form specifies:
  - M-Y4-1 replaces U+2019 with U+0027 between the declaration and its `;`;
  - M-Y4-2 makes one replacement of `{currentDisabled && (` with `{true && (`;
  - M-Y4-3 removes the one `showBox(bbox);` line followed by `// Debounced to settle`, inside `onViewportChanged`.

  It then runs vitest on the two files, restores the file and logs its sha256 before and after.
- **M-Y4-1** (w-11-M-Y4-1.log): 2 failed, 87 passed.
  - UPP1 failed at its `toBe`, line 428 of PublishPanel.test.ts.
  - RCV3 failed at its text `toBe`, line 784 of App.selection.test.tsx.
  - RCV2 is not among the failures. As the form says.
- **M-Y4-2** (w-11-M-Y4-2.log):
  - UPP1 failed at `not.toContain("publish-scope-disabled-reason")`, line 430.
  - RCV3 failed at "no reason", line 788.
  - RCV2 stayed green. As the form says.
- **M-Y4-3** (w-11-M-Y4-3.log):
  - RCV2 failed at "A has reported a box", line 766.
  - The whole of PublishPanel.test.ts passed, so UPP1 is green, and RCV3 is not among the failures.
  - RB17 also failed. The worker's report records it by name and assertion (`expect(shown(".feature-outside-view")).toContain(": 0")`, line 710), as §4.4's second bullet asks.
- **sha256 before and after** are equal for each mutation (w-11-mut.log): PublishPanel.tsx is e54ba99f…, and App.tsx is 0cd443bb…. Both equal the blobs at H (r-17-shas.txt).
- **Timing.** H was committed at 00:19:23 +01:00, and the runs started at 00:34 local, so the mutated files were H's.
- **`npm run verify`** (w-09-verify.log, r-18-verify.txt): the vitest summary is 141 files and 1763 tests passed, every sub-suite printed 0 failed, and the final line is rc=0. It ran on the working tree just before the commit; the commit holds the same four changes (w-08-checks.log).
- **verify-mutation.** No record calls a `verify-mutation` run an observation. The worker states that it ran none, and the PR body does not mention one.

### 9. The suites and the e2e README (§2.6)
They are out of the piece (r-21-e2e.txt).
- No file under frontends/shell/e2e holds the class, the constant, the Old or the New (grep rc=1).
- The README's export-view paragraph says E-CV-OPEN asserts only that the radio is not disabled, and export-view.mjs at line 113 confirms it.
- No README sentence is made untrue by H.

### 10. CI
r-22-prchecks.txt (rc=0) and r-23-prview.txt (rc=0). The PR head is H, the base is main, the PR is a draft and it is open. Each check ran twice, once per event, and all passed:
- every commit is signed off;
- no profile path in the range;
- ported-notices;
- tauri build (NSIS, build-only, no signing);
- typecheck · build · vitest · cargo test.

### 11. Block-on-sight (§8)
None seen.
- On item 1, r-25-order.txt and r-27-spancheck.md give this order:
  - the form was committed at 79b17242, at 00:00:10 +01:00;
  - the span check ran at its commit at 2026-12-14T23:00:22Z;
  - the worker was sent at 23:01:25Z;
  - the tree was edited around 00:03 local;
  - the span check was filed at 564fb019, at 00:16:20 +01:00;
  - H was committed at 00:19:23 +01:00.

### 12. Posture (§9)
- (a) docs/09 (Security and Privacy): changes nothing. One display string, a comment, two test literals and a walkthrough cell change. Nothing touches network, grants or logging.
- (b) ADR-019 and ADR-020, how the data plane admits a consumer: changes nothing. No protocol, kernel, engine or src-tauri path is in the diff. I did not open the ADR texts; the diff's paths settle the question.
- (c) The page's calls (the app's commands and `capabilities/`): changes nothing. src-tauri is not in the diff, and capabilities/default.json is unchanged.

### 13. Findings
**1. The byte check's check count is misstated.**
- **Place:**
  - the worker's report, which says "all 19 checks PASS" (ref/worker-report.md; filed as state/consults/gates/2026-12-14-strings-g-y4-current-view-reason-build-worker-report.md);
  - the PR 416 body, which says "all 19 checks passing".
- **What the evidence shows:** w-07-bytecheck2.log has 18 PASS lines and 0 FAIL lines, and the script's `ok(` calls in w-07-bytecheck2.mjs total 18 (r-29-wcount.txt).
- **Class:** Documentation.
- **Before the merge:** yes.
- **Words only:** yes.
- **Not the human's wording.** Replacement words for the PR body bullet:
  "the byte check exited 0, all 18 of its checks passing (w-07-bytecheck2.log; the first run, w-06-bytecheck.log, failed one check because its row finder also matched rows G11 to G19)"

  Clause check:
  - "exited 0": w-11 is not involved; the worker's report and w-07 show exit 0.
  - "18": r-29-wcount.txt.
  - "failed one check": w-06 has 1 FAIL line.
  - "rows G11 to G19": r-31-g1loose.txt.

  The filed worker report is corrected by the custodian's record mechanism, not by an in-place edit.

**2. The PR body does not record the mutations as §4.4 requires.**
- **What §4.4 requires:** each mutation is recorded in the PR body, with each failure by test name and assertion, at the build commit. RB17 is recorded by name and assertion.
- **What the body has:** only "each failed as the form predicts", and RB17 by name without its assertion.
- **Place:** the PR 416 body.
- **Class:** Documentation.
- **Before the merge:** yes.
- **Words only:** yes.
- **Not the human's wording.** Replacement words for that bullet:
  "the three mutations, each applied to the tree at 09f24d167a905616c803a175efb158ce2a7b718f, run with vitest over PublishPanel.test.ts and App.selection.test.tsx, and reverted, each file's sha256 the same before and after: M-Y4-1 failed UPP1 at its `toBe` (PublishPanel.test.ts line 428 at 09f24d16) and RCV3 at its text assertion (App.selection.test.tsx line 784 at 09f24d16); M-Y4-2 failed UPP1 at `not.toContain("publish-scope-disabled-reason")` (line 430) and RCV3 at "no reason" (line 788); M-Y4-3 failed RCV2 at "A has reported a box" (line 766), and RB17 failed too, at `expect(shown(".feature-outside-view")).toContain(": 0")` (line 710), recorded and not a falsification (form §4.4). RCV2 stayed green under M-Y4-1 and M-Y4-2, and UPP1 and RCV3 under M-Y4-3."

  Each clause was checked against w-11-mut.mjs, w-11-mut.log, w-11-M-Y4-1.log to w-11-M-Y4-3.log and r-17-shas.txt.

---

**Files read:**
- **In D:/wt/gy4:**
  - the form;
  - state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md (lines 1 to 8 and the Y4 line);
  - the ADV-2026-12-14-14 ruling;
  - the ADV-2026-12-06-14 draft (by grep);
  - frontends/shell/src/publish/PublishPanel.tsx (lines 78 to 117 and 300 to 674);
  - App.tsx (lines 1225 to 1254, 2530 to 2644, and greps);
  - canvas/WorkingCanvas.tsx (lines 1108 to 1121, 1430 to 1466, 1570 to 1674, 1812 to 1831 and 2115 to 2219, and greps);
  - kernel/src/skp.rs (lines 1225 to 1244, and a grep over *.rs);
  - governance/forms/frontends/EXPORT-CURRENT-VIEW-AFTER-UNREPORTED-FIT-PREREGISTRATION.md (greps, and Amendment 4);
  - MANUAL-WALKTHROUGH.md (greps);
  - frontends/shell/e2e (greps), including README.md and export-view.mjs;
  - docs/09 (lines 1 to 5);
  - a listing of src-tauri/capabilities.
- **In D:/wt-data/gy4-g1-1214/ref:** all four files.
- **In D:/wt-data/gy4-build-1214/w:**
  - w-04-texts.mjs and its .log;
  - w-05-change.mjs and its .log;
  - w-06-bytecheck.mjs and its .log;
  - w-07-bytecheck2.mjs and its .log;
  - w-08-checks.mjs and its .log;
  - w-09-verify.log (head, tail and grep);
  - w-11-mut.mjs, w-11-mut.log, and w-11-M-Y4-1.log to w-11-M-Y4-3.log;
  - a folder listing.

  No m-* file and no t-*.txt content was opened.
- **By git show, with a format that prints no name:** the file list of commit 564fb019 and its span-check record.

**Paths needed and not given:** none.

**Departures from the brief:**
- I read PR 416's body and head (`gh pr view --json body` and `--json headRefOid,…`, read-only) to check items 8 and 10 against the PR record.
- I read the span-check commit 564fb019 by `git show` to settle block-on-sight item 1.
- The first line adds `<branch> @ <commit>` at its end, as Round 25 item 2 in my agent definition requires.
- r-07-diff.txt, the build diff with B and H written as full ids, is my own copy of round.diff and identical to it.

REPORT PATH: state/consults/gates/2026-12-14-strings-g-y4-current-view-reason-build-reviewer.md

No call was refused.
