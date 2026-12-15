# The engine owner's index names the null piece's test and form (identity-scan-null-engine-owners-index): the reviewer's gate at e0a0a98a: PASS WITH NOTES

*Filed by the custodian. The reviewer's report (Opus), the one gate of the five-line form (`governance/forms/engine/IDENTITY-SCAN-NULL-ENGINE-OWNERS-INDEX-PREREGISTRATION.md`, ADV-2026-12-11-20 item 1, by the route of ADV-2026-12-05-18), of the head e0a0a98a64ebacdfdcf8db6cfdc8c981af315c58 on draft PR 420 into main, one commit on 88d817ae. By the facts script its first call was at 2026-12-15T05:48:55.422Z and its last at 2026-12-15T05:54:33.563Z, on claude-opus-5-5 alone, its calls Bash 48, SubagentHandback 1. The 24 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the script lists none that names it. Received before 2026-12-15T05:55:08Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (10130 bytes, sha256 35a3d5fc4eb3be6c1c08b1b825e6fb010e6390df7d643371bb54a614960979cb). Gate-log row 1134. Its departures are in its own words under its heading for them. Its finding 1 is recorded as a finding under the human's message of 2026-11-22, item 1, in the ledger row 1215u, before any rerun.*

---

ENGINE POINTERS AT e0a0a98a, REVIEWER: PASS WITH NOTES; diff is the draft: yes; pointers only: yes; new pointers resolved: 2 of 2; section lines 35/35 of 60; 1 files, 6 lines; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 1, of which before the merge: 1

Reviewed: cut/identity-scan-null-engine-owners-index @ e0a0a98a64ebacdfdcf8db6cfdc8c981af315c58 (base B = 88d817aee30e85a80e2d2ad5c88d51766537e87b). My folder is D:/wt-data/engine-pointers-g1-1215/rv.

## Preflight (all three checks passed; exit codes printed)
- r-01-head.txt: rev-parse HEAD gives H, rc=0.
- r-02-lsremote.txt: the remote branch is at H, rc=0.
- r-03-status.txt: porcelain is empty (0 bytes), rc=0.

## 1. The diff is the draft, by script: yes
Script r-04-diff-check.mjs, output r-04-diff-check.out, rc=0. The script read the blobs from `git show` at B and at H, and the six fenced blocks of ref/draft.md. The sha256 of draft.md equals the sha256 of state/drafts/2026-12-15-null-piece-engine-pointers-lead-data-draft.md at B (27b6fb2d…).
- Each Old is a whole line once at B and is gone at H.
- Each New is absent at B and is a whole line once at H.
- Replacing each Old with its New in B's blob gives H's blob byte for byte. So no other byte of the file changes.
- Neither blob has a CR. Both end in exactly one LF. Both have 568 lines.
- The changed lines are file lines 538 (Old3/New3), 540 (Old1/New1) and 558 (Old2/New2).
- r-06-numstat.out also shows that the `git diff B H` output equals ref/round.diff (cmp SAME).

## 2. Inside the section, pointers only
Scripts r-04 and r-05-pointers.mjs, output r-05-pointers.out, rc=0.
- **Inside the section: true.** The heading "## Owner's index (data-path lead; a current-state summary, edited in place)" is file line 534 at both B and H. No heading follows it. Lines 538, 540 and 558 all fall inside it.
- **Change 1: true.** New1 is Old1 followed by `, ` and one backticked pointer, `engine/tests/identity_null_refusal.rs::a_single_null_in_an_otherwise_unique_integer_id_is_refused_by_name_as_a_null`, placed at the end of the row's list. Nothing else changes.
- **Change 2: true.** New2 is Old2 with exactly one backticked path, plus `, `, inserted right after the one occurrence of `engine/GEOMETRY-POINTS-PREREGISTRATION.md`, . Its file-name neighbours are in order: GEOMETRY-POINTS, then IDENTITY-SCAN-REFUSES, then LARGE-UTF8.
- **Change 3: true.** New3 is Old3 plus the clause "; the Open and admission row's null-by-name test and the preregistration list's path for its form, at 08459400". The clause has no backtick, so it names no new pointer. Old3 already carries the parallel clause for the single-file bracket-name test at e05a8b90, so the new clause is in the form the line already uses.

## 3. Each new pointer resolves at H: 2 of 2
From r-05-pointers.out:
- At H, engine/tests/identity_null_refusal.rs exists. It defines fn a_single_null_in_an_otherwise_unique_integer_id_is_refused_by_name_as_a_null once, at line 92, after a `#[test]` line.
- At H, governance/forms/engine/IDENTITY-SCAN-REFUSES-A-NULL-BY-NAME-PREREGISTRATION.md exists.
- 08459400 is a commit: 08459400eeb70a8b5c480a9d16635d3e249b92a1. It is an ancestor of B; in fact it is B's sole parent. H's parent is B.
- At 08459400 both the function (line 92) and the form path exist. Neither target file differs between 08459400 and H.

What the clause claims (paraphrase): the Open and admission row's new test pointer and the list's new form path were checked at 08459400. True.

## 4. The section's size
r-04: counted from the heading at line 534 to the last line, 568, both included. It is 35 at B and 35 at H, within 60.

## 5. The ceiling
r-06-numstat.out: `diff --numstat B H` gives 3 added and 3 removed, one file, engine/README.md, 6 lines in total. The commit list B..H is H alone. The merge base of origin/main (221b01ed) and H is B, and `origin/main...H` numstat is the same.

## 6. Out of scope
None.
- No line other than 538, 540 and 558 changes. The Proposed ADRs line, file line 561, is unchanged.
- kernel/README.md and every other file are unchanged.
- r-07: main since B changes neither engine/README.md nor kernel/README.md.

## 7. The checks owed
- **The worker's cite log (w-05-verify-cites.log):** it ends "rc=0". 0 lines name engine/README.md (grep -c is 0).
- **My cite run at H:** r-10-verify-cites.out, rc=0. Verbatim line from the output: "verify:cites PASS — every rooted (in-tree) path:line reference across 5390 file(s) resolves. (308 loose reference(s) advised above.)". 0 lines name engine/README.md. The output is byte-identical to w-05 apart from w-05's trailing "rc=0" line.
- **CI:** r-11-pr-checks.out, `gh pr checks 420`, rc=1, because one check failed and one is pending. Run details are in r-12-runs.out, r-14 to r-17.
  - **Push run 49472158246** (Rust workspace, on H): macos-latest pass, ubuntu-24.04 pass, windows-latest pass.
  - **Pull-request run 49472332896** (Rust workspace, on the merge ref):
    - macos-latest: **fail**.
    - ubuntu-24.04: pass.
    - windows-latest: **pending (running)**.
  - **Other checks, all pass:**
    - every commit is signed off;
    - no profile path in the range;
    - ported-notices (push and pull_request);
    - tauri build (NSIS, build-only, no signing) (push and pull_request);
    - typecheck · build · vitest · cargo test (push and pull_request).
  - **The macOS failure** (r-17-macos-failure-excerpt.out):
    - Step 8, "Run the ordinary suite", failed.
    - kernel/tests/session_end_event.rs, test an_end_on_the_drop_path_emits_once, panicked. Its message, verbatim: "one event, via the drop path: Timeout".
    - The job checked out a merge of H into B (log: "Merge e0a0a98a… into 88d817ae…"). That merge's tree is H's tree. The push run passed macOS on the same tree.
    - The diff touches no code, and that test file was last changed on 2026-11-27 (8e4247d88).

## 8. The worker's account
Read against w-02, w-04, w-05, w-08, w-01/w-03/w-06/w-07 and blocks.json. r-09-worker-files.out shows blocks.json equals the draft's six blocks, and that w-03 and w-07 differ only in lines 13 and 14, which make the two diff comparisons order-independent.
- The step 2 lines match w-02.
- The step 3 lines match w-08.
- The first run (w-04) failed only "removed == Old1..3" and "added == New1..3", as the report says.
- The file order Old3, Old1, Old2 (lines 538, 540, 558) is true.
- The claim "confirmed the match by index in w-06.mjs" has no log in w. I cannot check it from the logs, but r-04 confirms the substance independently.
- "The README was not touched between the two runs": I cannot say from the logs. No w script after w-01 writes the file, and H equals the draft.
- The cite-check claims are true. The commit has one Signed-off-by line (r-08). The message without it equals w/msg.txt (r-18, r-19).
- Commit message (r-07, Signed-off-by dropped): the subject begins "docs: engine/README.md owner's index: the null piece's T1 test and its form…". It has one body paragraph and a Co-Authored-By trailer, as the worker states.

Nothing the worker says is untrue.

## 9. Posture
- (a) docs/09 coverage: changes nothing.
- (b) Data-plane consumer admission (ADR-019, ADR-020): changes nothing.
- (c) What the page may call (the app's commands, `capabilities/`): changes nothing.

The diff is three lines of README prose in engine/README.md and nothing else.

## 10. Findings
1. **CI on PR 420 is not complete green.**
   - Place: pull-request run 49472332896 of "Product CI — Rust workspace". Its macOS job failed in kernel/tests/session_end_event.rs, an_end_on_the_drop_path_emits_once (a Timeout), and its windows-latest job is still running.
   - Class: Evidence, the CI the form owes.
   - Why it does not fail this verdict: it is not attributable to the diff. The same tree passed all three OS in push run 49472158246, and the change is README-only.
   - Before the merge: yes. The pull-request run must finish, and the macOS job must be re-run green or recorded as a flake by the merge check.
   - Words only: no.
   - A lead for the ledger: a macOS timeout flake in that kernel test.

## Files read
- ref: SIZES.txt, round.diff, numstat.txt, worker-report.md, form.md, ruling-12-11-20.md, ruling-05-18.md, draft.md.
- Worker folder: w-01.mjs, w-02-step2.log, w-03.mjs, w-04-step3.log, w-05-verify-cites.log, w-06.mjs, w-07.mjs, w-08-step3b.log, blocks.json, msg.txt.
- D:/wt/engine-pointers:
  - engine/README.md at B and at H;
  - engine/tests/identity_null_refusal.rs and the null piece's form at H and at 08459400, by script;
  - the draft at B (hash only);
  - scripts/plan/verify-cites.mjs, a grep for how it finds its root (the script's own repo);
  - commit metadata and the message.
- GitHub: PR 420 checks, the run metadata, and the failed macOS job's log (r-16-macos-job.log).

## Paths needed and not given
None strictly needed. I read the CI run metadata and the macOS job log through `gh api` to name the failure, beyond `gh pr checks`.

## Departures
- **gh calls:** I ran `gh pr checks 420` with `--repo` derived from the worktree's origin URL, not bare, so that gh would not take its repository from the main checkout's directory.
- **The log fetch:** r-13's first log fetch returned gh's own error, verbatim: "the response contains terminal escape sequences; pass --allow-escape-sequences to output it anyway". I fetched the log again with that flag (r-16). This was gh's output guard, not a permission or hook refusal, and I disclose it.
- **Saved outputs:** two of my command outputs were large, and the harness saved them to files under the profile folder. I did not open those files.
- **Exit codes:** the r-10 call's Bash exit code 1 came from a `cmp`, not from verify-cites, which returned rc=0.
- **Listings:** I listed my own folder (empty) and the worker's w folder.
- **Owner name:** r-11-pr-checks.out and r-16-macos-job.log in my folder carry the repository owner's name in URLs. Do not file them whole.

REPORT PATH: state/consults/gates/2026-12-15-identity-scan-null-engine-owners-index-build-reviewer.md

No call was refused.
