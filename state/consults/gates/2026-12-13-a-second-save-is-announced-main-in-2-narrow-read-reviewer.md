# PR 373 at e4078462: the reviewer's read of the second merge of main alone

*Filed by the custodian. The report of the reviewer (Opus, by its agent definition; by the facts script its first call was at 2026-12-13T21:49:36.028Z and its last at 2026-12-13T21:53:04.314Z, on claude-opus-5-5 alone, its calls Bash 38, Read 10, SubagentHandback 1; the 19 calls the script lists under the main checkout are the Bash tool's starting folder, not a command into it), the read that ADV-2026-12-13-21 item 3 (`state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-21-the-order-of-the-reload-keys-and-pr-373-the-keys-merge-first-after-all-replacing-item-6-of-adv-2026-12-13-20.md`) orders of the second merge alone: that nothing of step 4's read at de88ad90 is changed by it. Gate-log row 1112. Its hand-back is below as received, its two-space indent removed.*

---

PR 373 MAIN-IN 2 READ AT e4078462, REVIEWER: PASS; git's own merge yes; lines by hand none; brings main's paths only yes; A's nine paths unchanged yes; step 4's read changed nothing; dependency/lockfile/workflow of A's none; posture (a) changes nothing (b) changes nothing (c) changes nothing — cut/a-second-save-is-announced @ e4078462

I reviewed cut/a-second-save-is-announced @ e407846287ca2cfd42314ed631f7d197d09ad2b5 (H). Main is at 5f3a5d1b20c7f5b84691ddf723ad52a52882f7c2 (M2), A is de88ad90473571cb99f954f611102bd6623ee11e, B is f1f6210ce30d9e33f3e6118b491b9782cba61c05, and MAIN1 is 43e38f0a027b1cad0c977086dd032dceae0ef9b3.

**Start checks (all passed)**
- **Ref folder.** One node script, rv/f-01-sizes.mjs, named each file by its full path. All four files (mainin2-report.md, ruling-20.md, ruling-21.md, step4-read.md) match SIZES.txt in size and sha256. Exit 0.
- **D:/wt/read-a2save-1213.** HEAD is e407846287ca2cfd42314ed631f7d197d09ad2b5 and porcelain is empty.
- **D:/wt/read-main-a2save-1213.** HEAD is 5f3a5d1b20c7f5b84691ddf723ad52a52882f7c2 and porcelain is empty.
- **Remote.** `ls-remote origin refs/heads/cut/a-second-save-is-announced` printed e407846287ca2cfd42314ed631f7d197d09ad2b5.

**1. Git's own merge** (rv/f-04-q1-masked.txt)
- `git rev-parse H^1 H^2 H^{tree}` printed:
  - de88ad90473571cb99f954f611102bd6623ee11e
  - 5f3a5d1b20c7f5b84691ddf723ad52a52882f7c2
  - ba00bd1ab6cc6098789242d0de4f35e24e863e5b
- `git merge-tree --write-tree A M2` printed one tree id alone, ba00bd1ab6cc6098789242d0de4f35e24e863e5b, with rc 0. It equals H's tree: yes.
- `merge-base --all A M2` gives one base, B.
- **No line that neither parent has.**
  - `git show --cc H` prints no hunk.
  - 42 of the 43 merged paths equal one parent's blob (question 2 and question 3).
  - In the one path both sides changed, the e2e README, 0 of H's 1021 lines are missing from both A's file and M2's file (rv/f-16).

**2. What the merge brings in** (rv/f-05, f-06, f-09, f-10, f-11 to f-14)
- `git diff --numstat A H`, whole:
```
4	0	KNOWN-LIMITATIONS.md
60	0	docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md
21	0	frontends/shell/e2e/README.md
57	0	frontends/shell/e2e/source-watch-idle.mjs
144	0	frontends/shell/e2e/webview-chrome-off.mjs
2	0	frontends/shell/src-tauri/Cargo.lock
7	0	frontends/shell/src-tauri/Cargo.toml
38	0	frontends/shell/src-tauri/src/lib.rs
420	0	frontends/shell/src-tauri/src/webview_chrome.rs
2	21	governance/CUSTODIAN-QUEUE.json
1	2	governance/CUSTODIAN-QUEUE.md
4	4	governance/PLAN.yaml
84	0	governance/forms/frontends/A-SECOND-SAVE-IS-ANNOUNCED-PREREGISTRATION.md
100	0	governance/forms/frontends/RELOAD-ASKING-FIRST-OR-OFF-IN-THE-INSTALLED-BUILD-PREREGISTRATION.md
3	2	scripts/plan/cfg-boundary.test.mjs
0	2	scripts/plan/verify-cites-shortened-target.json
8	6	site/data/plan.json
4	3	site/index.html
15	6	state/CUT-STATE.md
30	0	state/consults/gates/2026-12-13-a-second-save-is-announced-main-in-worker-report.md
188	0	state/consults/gates/2026-12-13-a-second-save-is-announced-round-head-narrow-read-reviewer.md
42	0	state/consults/gates/2026-12-13-a-second-save-is-announced-round-worker-report-end.md
39	0	state/consults/gates/2026-12-13-a-second-save-is-announced-round-worker-report.md
159	0	state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-build-gate-architect-run-part.md
212	0	state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-build-gate-reviewer-run-part.md
28	0	state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-doc-b-words-worker-report.md
466	0	state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-e2e-series-at-cec23ae5-tester-report.md
91	0	state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-m-e1-base-run-and-clippy-at-cec23ae5-tester-report.md
112	0	state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-off-read-and-mutations-at-cec23ae5-tester-report.md
111	0	state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-round-follow-up-read-reviewer.md
186	0	state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-round-narrow-read-reviewer.md
57	0	state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-round-worker-report.md
28	0	state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-words-worker-report.md
52	0	state/consults/merge-checks/PR-410-0edfe03540af.md
59	0	state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-20-pr-373-its-merge-of-main-the-two-hand-changes-the-route-and-its-order-with-the-reload-keys.md
28	0	state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-21-the-order-of-the-reload-keys-and-pr-373-the-keys-merge-first-after-all-replacing-item-6-of-adv-2026-12-13-20.md
36	0	state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-22-the-reload-keys-the-three-cannot-say-clauses-a-follow-up-read-then-one-words-commit-then-the-series.md
61	0	state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-23-pr-373-amendment-18-goes-onto-the-form-with-m-a9-taken-and-item-2-b-worded-the-round-starts.md
37	0	state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-24-pr-373-round-the-second-start-of-c-a8s-observation-once-without-the-pretest-build.md
60	0	state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-25-the-reload-keys-both-e-1-runs-owed-clippy-run-once-each-build-gate-ends-with-its-run-part-and-a-verdict.md
30	0	state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-26-the-reload-keys-doc-b-is-met-by-the-comment-line-one-words-commit-no-re-gate-no-new-run.md
134	0	state/drafts/2026-12-13-a-second-save-is-announced-e1-and-older-amendment-architect-draft.md
6	1	state/gate-log.json
```
- **Every path is one main changed.** Each of the 43 paths is in `git diff --name-only B M2` (43 paths): yes.
- **Blobs equal main's.** Script rv/f-09-q2.mjs compared H's blob with M2's for every path except the e2e README; its output is rv/f-10-q2-out.txt. Its last line, verbatim: "paths 43; not in B..M2: 0; compared 42; H!=M2: 0". Exit 0. All 42 are equal.
- **The e2e README**:
  - `git diff A H` for this path (rv/f-11) is one hunk at the end of the file (at A's line 997, +21 lines): main's two "Webview chrome line" entries, the E-1 entry and the off-arm entry with its source comment.
  - `git diff M2 H` for this path (rv/f-12) is one hunk at line 926: A's one-line rewrite of the C-E2 `e2e/conditions.mjs` paragraph (the timed first line and step 1b).
  - Every line A added to this file since B is at H as A has it: yes. diff(B,A) equals diff(M2,H) except for the index line.
  - Every line main added since B is at H as M2 has it: yes. diff(B,M2) equals diff(A,H) except for the index line.
  - Every entry is whole and in the file's order: yes.
    - The specs are appended section by section in the order they landed: Jobs spec, then "Webview chrome line (the reload keys, Parts A and B, E-1)", then "Webview chrome line, the off arm".
    - A's change stays in place inside "Conditions spec (shell-migration-milestone-5, PR A)".

**3. A's own diff, unchanged** (rv/f-07, f-15, f-16, f-22)
- `git diff --name-only M2 H`, whole:
```
frontends/shell/MANUAL-WALKTHROUGH.md
frontends/shell/e2e/README.md
frontends/shell/e2e/conditions.mjs
frontends/shell/src/App.conditions.test.tsx
frontends/shell/src/App.save.test.tsx
frontends/shell/src/conditions/ConditionView.test.tsx
frontends/shell/src/conditions/ConditionView.tsx
frontends/shell/src/project/saveProject.test.ts
frontends/shell/src/project/saveProject.ts
```
- **These are step 4's nine paths: yes.** `git diff --numstat M2 H` (rv/f-22) also equals, line for line, step 4's `git diff --numstat M H` listing in its question 1 (4/4, 1/1, 39/5, 48/5, 9/3, 77/0, 4/2, 89/11, 11/4).
- **The eight paths other than the README.** Script rv/f-15-q3.mjs; output in rv/f-16-q3-out.txt, exit 0, last line verbatim: "paths 9; problems 0".
  - For each, H's blob equals A's: true.
  - For each, `git diff B A -- <path>` and `git diff M2 H -- <path>` are byte-equal: true. The sizes run from 1920 bytes for ConditionView.tsx to 29008 bytes for the walkthrough.
  - B's blob equals M2's on each: main has not touched them since B.
- **The e2e README.** A's own hunk is the same lines in both diffs: yes. Only the index line differs, because the blob ids differ.

**4. Step 4's answers, against the merge** (rv/f-17 to f-21)
- `git diff --name-only MAIN1 M2`, whole (rv/f-17):
```
KNOWN-LIMITATIONS.md
docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md
frontends/shell/e2e/README.md
frontends/shell/e2e/source-watch-idle.mjs
frontends/shell/e2e/webview-chrome-off.mjs
frontends/shell/src-tauri/Cargo.lock
frontends/shell/src-tauri/Cargo.toml
frontends/shell/src-tauri/src/lib.rs
frontends/shell/src-tauri/src/webview_chrome.rs
governance/CUSTODIAN-QUEUE.json
governance/CUSTODIAN-QUEUE.md
governance/PLAN.yaml
governance/forms/frontends/RELOAD-ASKING-FIRST-OR-OFF-IN-THE-INSTALLED-BUILD-PREREGISTRATION.md
scripts/plan/cfg-boundary.test.mjs
scripts/plan/verify-cites-shortened-target.json
site/data/plan.json
site/index.html
state/CUT-STATE.md
state/consults/gates/2026-12-13-a-second-save-is-announced-round-head-narrow-read-reviewer.md
state/consults/gates/2026-12-13-a-second-save-is-announced-round-worker-report-end.md
state/consults/gates/2026-12-13-a-second-save-is-announced-round-worker-report.md
state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-build-gate-architect-run-part.md
state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-build-gate-reviewer-run-part.md
state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-doc-b-words-worker-report.md
state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-e2e-series-at-cec23ae5-tester-report.md
state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-m-e1-base-run-and-clippy-at-cec23ae5-tester-report.md
state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-off-read-and-mutations-at-cec23ae5-tester-report.md
state/consults/merge-checks/PR-410-0edfe03540af.md
state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-24-pr-373-round-the-second-start-of-c-a8s-observation-once-without-the-pretest-build.md
state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-25-the-reload-keys-both-e-1-runs-owed-clippy-run-once-each-build-gate-ends-with-its-run-part-and-a-verdict.md
state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-26-the-reload-keys-doc-b-is-met-by-the-comment-line-one-words-commit-no-re-gate-no-new-run.md
state/gate-log.json
```
- **Step 4 Q1 (the merge of main): unchanged.**
  - The numstat that step 4 gave for M..H is the numstat of M2..H, the same nine paths with the same counts.
  - The first merge commit 22796037 and its R1/R2 resolution lie inside A and are not touched by H.
- **Step 4 Q2 (S1 and S2): unchanged.**
  - App.conditions.test.tsx is the same blob at A and at H, so the C-A8 line is unchanged.
  - The walkthrough is the same blob at A and at H, so row AI5 is unchanged.
- **Step 4 Q3 (the bare saved line): unchanged.**
  - In that list, the e2e suites are source-watch-idle.mjs and webview-chrome-off.mjs. The test files are scripts/plan/cfg-boundary.test.mjs, plus lib.rs and webview_chrome.rs as shell source. There is no walkthrough file.
  - I read main's diff of the two suites, Cargo.toml, Cargo.lock and lib.rs whole (rv/f-21).
  - Script rv/f-19-q4-bare.mjs searched those files and the README at H for the saved line's words ("The project was saved."), `SAVED_NOTICE`, `save-notice`, `saveNotice`, `saveProject`, `e2eSaveProjectToFolder` and the word "saved". The suites and tests had 0 hits.
  - The README's 8 hits all lie in older entries (lines 834 to 973 of H's file). Both sides' hunks lie elsewhere: A's at 929, main's from 1000.
  - None of these files gives the bare saved line as what a save shows.
  - project.mjs, admission-remediation.mjs and conditions-baseline.mjs are byte-equal at A and at H: true, true, true (a143865b, cd333083, 77c65532; rv/f-20).
- **Step 4 Q4 (dependencies): unchanged.**
  - `git diff --name-only M2...H` (three dots; the merge base is M2 itself), whole: the same nine paths as in question 3 above (rv/f-08).
  - No package.json, package-lock.json, Cargo.toml, Cargo.lock, .github/ or capabilities/ path is in it. The filter grep exited 1.
  - H's frontends/shell/src-tauri/Cargo.toml and Cargo.lock equal M2's: blobs 5fc88ecc and 578b5d41 at both (rv/f-10).
- **Step 4 Q5 (A's own diff (i) to (iii)): unchanged.**
  - The eight non-README blobs are identical at A and at H.
  - The README's A-side hunk is the same lines.
  - The only new content at H is main's, so it is class (i).
- **Step 4 Q6 (E1 and "older"): unchanged.**
  - C1's file, ConditionView.test.tsx, and C2's files, ConditionView.test.tsx and App.conditions.test.tsx, are byte-equal at A and at H.
  - ConditionView.tsx is also byte-equal.
  - conditions.ts is not in MAIN1..M2, so `ordered` and `attentionOf` are as step 4 read them.
- **Step 4 Q7 (the posture): unchanged.** See question 5.
- **The form.** `git diff --stat MAIN1 M2 -- governance/forms/frontends/A-SECOND-SAVE-IS-ANNOUNCED-PREREGISTRATION.md` printed nothing (rv/f-18), so the form has not changed on main since step 4's read.
  - A..H shows the form as 84/0 only because main's B..MAIN1 amendments come in with the merge.
  - H's form blob equals M2's (b4b064f9).

**5. The posture** (ADV-2026-11-29-06 (a), (b), (c), as step 4's question 7 restates them)
- For M2...H, which is exactly the nine paths whose content equals A's own change:
  - **(a) What docs/09 covers:** changes nothing.
  - **(b) How the data plane admits a consumer:** changes nothing. No kernel, protocol or data-plane path is in it.
  - **(c) What the page is allowed to call:** changes nothing. There is no App.tsx change, no new command and no file under capabilities/.
- In so many words: M2...H adds no network access, no listening socket, no change to how the data plane admits a consumer, no file under `capabilities/` and no dependency.
- **These three answers equal step 4's:** yes.
- A note, not a finding: the merge itself (A..H) carries main's PR 410 code. That code is the WebView2 context-menu and accelerator-key settings in lib.rs and webview_chrome.rs, plus two Windows-only dependencies, webview2-com 0.38 and windows-core 0.61. PR 410's own gates covered it on main, and it is outside M2...H.

**6. CI** (rv/f-23, f-24, f-25)
- **The PR.** `gh pr view` gives the head as e407846287ca2cfd42314ed631f7d197d09ad2b5, draft true, base main.
- **The checks.** `gh pr checks 373` at 2026-12-13T21:51:46Z exited 0. All checks pass and none is running:
```
cargo fmt --check (workspace and src-tauri)	pass	21s	https://github.com/<owner>/spatial-ide/actions/runs/49168189423/job/151252531218
cfg boundary (PORTABILITY R2)	pass	12s	https://github.com/<owner>/spatial-ide/actions/runs/49168189359/job/151252530966
every commit is signed off	pass	20s	https://github.com/<owner>/spatial-ide/actions/runs/49168191379/job/151252537032
no profile path in the range	pass	20s	https://github.com/<owner>/spatial-ide/actions/runs/49168191429/job/151252536947
ported-notices	pass	11s	https://github.com/<owner>/spatial-ide/actions/runs/49168189333/job/151252530613
ported-notices	pass	10s	https://github.com/<owner>/spatial-ide/actions/runs/49168191403/job/151252536967
tauri build (NSIS, build-only, no signing) / tauri build (NSIS, build-only, no signing)	pass	4m26s	https://github.com/<owner>/spatial-ide/actions/runs/49168189381/job/151252531525
tauri build (NSIS, build-only, no signing) / tauri build (NSIS, build-only, no signing)	pass	4m42s	https://github.com/<owner>/spatial-ide/actions/runs/49168191391/job/151252537540
test · verify:plan · queue/site drift	pass	2m58s	https://github.com/<owner>/spatial-ide/actions/runs/49168189359/job/151252530690
typecheck · build · vitest · cargo test	pass	4m40s	https://github.com/<owner>/spatial-ide/actions/runs/49168189381/job/151252531353
typecheck · build · vitest · cargo test	pass	4m38s	https://github.com/<owner>/spatial-ide/actions/runs/49168191391/job/151252537192
```

**Findings**
- Correctness: none.
- Evidence: none.
- Documentation: none.

**Files read**
- In D:/wt-data/a2save-nr2-1213/ref: SIZES.txt, ruling-21.md, ruling-20.md, step4-read.md and mainin2-report.md, all whole.
- In D:/wt-data/a2save-nr2-1213/rv: my own outputs. I used the Read tool on f-21-main-code-diff.txt.
- Git objects, read by `git -C D:/wt/read-a2save-1213` only: A, M2, H, B, MAIN1.
- At H:
  - the e2e README, its first 25 lines and its section headings;
  - saveProject.ts, the `SAVED_NOTICE` and `saveTimeText` lines;
  - source-watch-idle.mjs, webview-chrome-off.mjs, lib.rs, webview_chrome.rs and cfg-boundary.test.mjs, searched by script;
  - main's MAIN1..M2 diff of the two suites, Cargo.toml, Cargo.lock and lib.rs, read whole.
- My files are f-01-sizes.mjs, f-03-q1-masked.txt (empty), f-04-q1-masked.txt, f-05 to f-08 (name lists and numstat), f-09-q2.mjs, f-10-q2-out.txt, f-11 to f-14 (README diffs), f-15-q3.mjs, f-16-q3-out.txt, f-17-names-MAIN1-M2.txt, f-18-form-stat.txt, f-19-q4-bare.mjs, f-20-q4-bare-out.txt, f-21-main-code-diff.txt, f-22-numstat-M2-H.txt, f-23-q6-time.txt, f-24-q6-checks.txt and f-25-q6-head.txt.

**Paths needed and not given:** none.

**Departures**
- **f-02 was removed, and f-03 is empty.**
  - rv/f-02-q1.txt held `git cat-file -p H` output, which includes the author and committer email.
  - My first masking command failed on a sed syntax error. Its redirect had already created rv/f-03-q1-masked.txt empty, and nothing else ran.
  - I wrote the masked copy as rv/f-04-q1-masked.txt and then removed f-02, so no email stays on disk. f-03 stays, empty; it was not overwritten.
- **gh ran with an explicit repo.** I ran `gh pr checks` and `gh pr view` with `-R`, the repo taken from `git -C D:/wt/read-a2save-1213 remote get-url origin`. The output was masked before it was written. No raw file was kept.
- **One extra gh command.** I ran `gh pr view 373` read-only to confirm the head of the checks.
- **Extra read-only git subcommands.** I used `git merge-base`, `git log --oneline`, `git cat-file`, `git show` and `git remote get-url`, all read-only and in the `git -C <worktree>` form.
- **The Bash tool's start folder.** It starts in the main checkout. No command read from or wrote into it: every git command named a worktree with -C, and gh named its repo with -R.

No call was refused.
