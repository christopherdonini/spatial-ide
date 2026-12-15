# The kernel owner's index names the slice-budgets form (slice-budgets-owners-index): the reviewer's gate at 7da69382: PASS WITH NOTES

*Filed by the custodian. The reviewer's report (Opus), the one gate of the five-line form (`governance/forms/kernel/SLICE-BUDGETS-OWNERS-INDEX-PREREGISTRATION.md`, ADV-2026-12-05-18 item 1), of the head 7da693828702aefb6f91c20421ee42bca15ba848 on draft PR 419 into main, one commit on c6c5d2e0. By the facts script its first call was at 2026-12-15T03:38:45.296Z and its last at 2026-12-15T03:42:57.851Z, on claude-opus-5-5 alone, its calls Bash 22, Read 2, Grep 2, SubagentHandback 1. The 11 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the script lists none that names it. Received before 2026-12-15T03:43:29Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (10080 bytes, sha256 80d12d4fd9f56cfa50288f8974bf2d1b52810642a1414d81c48cf8d830bf005e). Gate-log row 1133. Its departures are in its own words under its heading for them.*

---

OWNERS INDEX AT 7da693828702aefb6f91c20421ee42bca15ba848, REVIEWER: PASS WITH NOTES; diff is the redraft: yes; pointers only: yes; new pointers resolved: 1 of 1; section lines 46/46 of 60; 1 files, 4 lines; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 2, of which before the merge: 2

Reviewed: cut/slice-budgets-owners-index @ 7da693828702aefb6f91c20421ee42bca15ba848 (base c6c5d2e0f8340df96ebe474d2f29d9204c6f7a96). The PR's CI had not finished when I read it (item 7). This verdict covers the diff and the record. It does not cover CI. The merge check must read every check green.

Preflight (r-01-preflight.txt, exit 0): HEAD is H; ls-remote shows H on refs/heads/cut/slice-budgets-owners-index; porcelain is empty. Read again at the end (r-08-extra.txt): still H and still empty. The six ref files hash to the values in SIZES.txt (r-02-blobs.txt).

## 1. The diff is the redraft, by script
Scripts: r-02 extracted the blobs (r-02-B-README.md, r-02-H-README.md); r-03-check.mjs wrote r-03-check.txt (exit 0).
- The redraft has 4 fenced blocks, each one line long. New1 is Old1 plus the form entry; New2 is Old2 plus the clause. Both are true.
- At B, Old1 and Old2 each stand once as a whole line, and New1 and New2 stand 0 times.
- At H, Old1 and Old2 stand 0 times as whole lines. Each still occurs once as a substring, only because each New begins with its Old. New1 and New2 each stand once.
- Only lines 361 and 391 differ (B and H both have 402 lines). Line 361 goes from Old2 to New2; line 391 goes from Old1 to New1.
- The removed set is {Old1, Old2} and the added set is {New1, New2}.
- Applying the two replacements to B gives H byte for byte: true. No other byte changes.
- CR count is 0 at both B and H. Each ends in exactly one LF.
- `git diff B H` (r-05-diff-BH.diff) is byte-identical to ref/round.diff and to the worker's w-06.diff (r-05-worker.txt).

## 2. Inside the section, pointers only
Source: r-03-check.txt. The section heading is file line 357 at both B and H. No heading follows it, and both changed lines (361 and 391) sit inside the section.
- Change 1 adds one pointer and nothing else: **true**. New1 is Old1 plus one comma-separated backticked path.
- Change 2 adds one clause in the form the line already uses, and names no new pointer: **true**. The clause follows the pattern of the earlier "every pointer the X adds or changes (...) at <commit>" clauses. It names only change 1's pointer and the commit d6556106.

## 3. Each new pointer resolves at H
Source: r-04-pointers-numstat.txt.
- `governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md` exists at H as blob e06deef081e3. The blob is the same at B and at d6556106, and no commit in d6556106..H touches the file.
- d6556106 resolves uniquely to the commit d6556106c7d0b167b1c8fac1f5d0c68354492899, which is an ancestor of B (rc 0). The form path exists at d6556106 (rc 0).
- PLAN.yaml at H has node slice-budgets-cancel-cells-on-trace-pair with status done.
- The clause (paraphrase) says that every pointer the slice-budgets cancellation cells piece adds or changes (its form in the measurement passes list) was verified at d6556106. **True**: the piece adds exactly that one pointer, and it resolves at d6556106 to the same blob as at H.

## 4. The section's size
Counted by r-03-check.mjs (r-03-check.txt), from the heading line to the file's last line, both included: **46 at B and 46 at H**, under the limit of 60.
- The file is identical at d6556106 and at B (402 lines, empty diff; r-08-extra.txt).
- The redraft's "47 … to the last Ceilings line (file line 403)" is therefore a miscount. The file has no line 403. See finding 1.

## 5. The ceiling
`git diff --numstat B H` gives `2	2	kernel/README.md`, and the three-dot form gives the same; name-status shows only `M kernel/README.md` (r-04). That is one file and 4 lines added plus removed, against a ceiling of 4. Within the ceiling.

## 6. Out of scope
None. Only lines 361 and 391 of kernel/README.md change. engine/README.md is untouched, the two owed lines are untouched, and no other file changes.

## 7. The checks owed
**Cite check, from the worker's log** (w-03-verify-cites.log):
- It ends with `rc=0`. Last line, verbatim: "verify:cites PASS — every rooted (in-tree) path:line reference across 5381 file(s) resolves. (308 loose reference(s) advised above.)"
- No line names kernel/README.md (grep count 0; r-05-worker.txt).

**Cite check, my own run at H:** `node D:/wt/owners-index/scripts/plan/verify-cites.mjs` wrote r-06-verify-cites.log, **exit 0**.
- The last line is the same PASS line (5381 files, 308 loose).
- 0 lines name kernel/README.md.
- The log is byte-identical to the worker's apart from the worker's appended rc line.

**CI:** `gh pr checks 419 -R <remote>` wrote r-07-pr-checks.txt, **exit 8**, which means checks were still pending.
- Pass: every commit is signed off; no profile path in the range; ported-notices (2 runs).
- Pending, not yet reported (2 runs each): L1 portable correctness · cargo test --workspace (macos-latest); the same on ubuntu-24.04; cargo test --workspace (windows-latest); tauri build (NSIS, build-only, no signing); typecheck · build · vitest · cargo test.
- PR facts (r-07-pr-view.txt): head H, base main, draft, and the only file is kernel/README.md.

I ran no test, suite or app.

## 8. The worker's account
- **Step 2.** There is no w log of w-01's output; the only record of its exit 0 is the worker's word. The four lines the worker reports are what w-01-change.mjs prints for this B and H. r-03 independently shows Old once and New absent at B, Old gone and New once at H, so the outcome holds whatever the exit code was.
- **Step 3.** w-02-checks.log shows FAIL removed=Old and FAIL added=New. w-04-checks.log shows every check PASS. The two scripts differ only in the order of the comparison arrays (bl[0],bl[2] became bl[2],bl[0], and the same for the News), which matches the worker's explanation: the diff lists line 361 before line 391. The w-04 output in the report matches the log.
- **Other report claims:** "46, not 47", the hunk lines 361 and 391, numstat 2 2, and "no line names kernel/README.md" are all true.
- **Commit message** (Signed-off-by dropped; r-05-worker.txt): one parent, c6c5d2e0; the subject line and a Co-Authored-By trailer. It matches w-05-msg.txt except for git's trailing newline. One Signed-off-by line was dropped.
- Nothing the worker says is untrue.

## 9. Posture
- (a) docs/09 coverage: **changes nothing**. The only change is two index lines in kernel/README.md.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing**. No code, protocol or ADR file is touched.
- (c) What the page may call (the app's commands and the files under `capabilities/`): **changes nothing**. No shell or capabilities file is touched.

## 10. Findings
1. **The 47-line miscount is left open in the PR body.**
   - Place: PR 419 body, the Size bullet, which says "(the redraft's 47 is lead-data's count)" (verbatim).
   - The redraft's 47 / "file line 403" is a miscount: the file is 402 lines at both d6556106 and B, and the section runs from line 357 to line 402, which is 46 lines.
   - The filed draft is not edited.
   - Class: Documentation. Must-fix before the merge: yes. Words only: yes. Not the human's wording.
   - Replacement words for the parenthesis: "(the redraft's 47, counted to a file line 403, is a miscount: kernel/README.md has 402 lines at d6556106 and at c6c5d2e0, and the section runs from line 357 to line 402, 46 lines, by the worker's w-04 and the reviewer's r-03)"
2. **The PR body's checks bullet leaves out the failed first run.**
   - Place: PR 419 body, the bullet "Checks (the worker's logs): the change script and the checks script exit 0; the cite check exit 0." (verbatim).
   - The first checks run (w-02) failed two checks because of a bug in the script itself, and no log records w-01's exit code.
   - Class: Documentation. Must-fix before the merge: yes. Words only: yes. Not the human's wording.
   - Replacement words: "Checks (the worker's logs): the change script's four lines as reported (its exit code is in the worker's report, not a log); the first checks script (w-02) failed two comparisons through its own array order, and the corrected script (w-04) passed every check; the cite check exit 0, and the reviewer's own run at the head exit 0."

Outside this piece's scope, and not a finding against it: the six older entries on the measurement passes line name pre-move `kernel/…` paths. At H those files exist only under governance/forms/kernel/, and governance/MOVED.tsv maps them (for example its row for kernel/PROBE-PREREGISTRATION.md, move a8ae51d9). The form puts those lines out of scope.

## Files read
- ref: SIZES.txt, numstat.txt, form.md, ruling-05-18.md, redraft.md, worker-report.md, round.diff.
- w: the w-01 to w-06 files, after listing that folder.
- D:/wt/owners-index, all through git at the named commits:
  - kernel/README.md at B, H and d6556106;
  - the cancel-cells form's blob ids;
  - PLAN.yaml at H (the node lines only);
  - MOVED.tsv at H (one grep);
  - the redraft and the owners-index form at B and H (cmp against ref);
  - the commit message.
- A Grep of scripts/plan/verify-cites.mjs for how it finds the repository root.
- PR 419's checks, head facts, title and body, through gh.

## Paths needed and not given
None.

## Departures from the brief
- I ran gh as `gh … -R <the worktree's origin URL>` so that gh did not resolve the repository from the main checkout, which was my working directory.
- Beyond `gh pr checks 419`, I ran two read-only `gh pr view 419` calls: head and files (r-07-pr-view.txt), and title and body (r-09-pr-body.txt).
- I listed the worker's folder D:/wt-data/owners-index-1215/w, which the brief gave me.
- My r-02 blob files are copies of kernel/README.md at B and at H, saved in my folder.

REPORT PATH: state/consults/gates/2026-12-15-slice-budgets-owners-index-build-reviewer.md

No call was refused.
