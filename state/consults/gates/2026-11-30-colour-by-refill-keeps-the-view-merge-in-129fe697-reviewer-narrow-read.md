*Filed by the custodian: the hand-back of the reviewer's narrow read of PR 365's merge of main at 129fe6979ce5e0a4c3165e5a298c8ba87b4af436 (ADV-2026-11-30-08 item 4), read in D:/wt/read-1130b at main 02ea3e0a12d67663cd51f3d616edb7bf87ae8399 and in D:/wt/colour. The reviewer was dispatched as logged at 2026-11-30T03:23:42Z and received at 2026-11-30T03:31:39Z (date -u). By the facts script, its records run from 2026-11-30T03:23:37Z to 2026-11-30T03:30:53Z, 73 on claude-opus-5-5; its calls: Bash 68, Grep 4, Read 6, SubagentHandback 1; 34 of its calls name the main checkout only as the shell's starting folder. Its record note, that ADV-2026-11-30-08 was not filed at 02ea3e0a12d67663cd51f3d616edb7bf87ae8399, is answered by the filing of `state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-08-pr-363-hold-for-the-humans-word-the-draft-adv-2026-11-30-07-pr-365-takes-main-in-now.md` in the same commit as this report. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 12013 bytes, sha256 8cafbe8dda649574315efaf0a4ff2f3c8c46572d21b52ed078fb24dcb50516b1. It is no gate verdict and takes no gate-log row. Its words are the reviewer's.*

---

NARROW READ: PR 365's merge-in at 129fe697: PASS; parents ok; own diff unchanged (the patch-id of the whole diff differs, but only because PR 358/359 hunks the branch carried are now on main; every hunk that is the PR's own is byte-identical, see check 2); main's side effect: frontends/shell/src/admission/admitDataset.ts, frontends/shell/src/project/openProject.ts, kernel/src/project/mod.rs (these lie on the suites' paths, not on the PR's lines; no conflict, no line the PR's tests rest on); message ok; push runs 2 running (Product CI — Rust workspace ×2), the rest success; cut/colour-by-refill-keeps-the-view @ 129fe6979ce5e0a4c3165e5a298c8ba87b4af436

All git was read-only, as `git -C D:/wt/read-1130b …`. `fetch -q origin` gave rc=0. origin/main is 02ea3e0a12d67663cd51f3d616edb7bf87ae8399, the same as HEAD of the read checkout. D:/wt/colour: `rev-parse HEAD` gave 129fe6979ce5e0a4c3165e5a298c8ba87b4af436 and porcelain was empty. No hook refused a call. I wrote nothing, checked out nothing, built nothing and ran no tests.

**1. Parents**
- `rev-list --parents -n1 129fe697…` printed `129fe6979ce5… b6f021eed774… 02ea3e0a12d6…`, so the first parent is the old head and the second is main. ok.
- `rev-parse origin/cut/colour-by-refill-keeps-the-view` printed `129fe6979ce5e0a4c3165e5a298c8ba87b4af436`. ok.
- The old head: `rev-list --parents -n1 b6f021ee…` printed `b6f021ee… 639a96cc… b9d3c785…`, as the brief says.

**2. No resolution content**
- `diff-tree --cc 129fe697…` printed only the commit id and no hunk. `show --remerge-diff --format=%H 129fe697…` printed only the commit id and no file. ok.
- **Patch-ids.**
  - `diff 02ea3e0a 129fe697 | patch-id --stable` gave `49a3cedaa4ea…`.
  - `diff b9d3c785 b6f021ee | patch-id --stable` gave `efec9ca59b8c…`.
  - They differ, with 31 files in the old diff and 19 in the new. I traced why.
- **Why the old diff had 12 more files.** `merge-base --all b6f021ee 02ea3e0a` printed three bases: b9d3c785, 8b8c3881 (PR 359's head) and 7a3fd37b (PR 358's head). `log 02ea3e0a..b6f021ee` lists 0f02c164 "take in PR 359 head 8b8c3881…" and 61b35603 "take in PR 358 head 7a3fd37b…". Both are now ancestors of main (`merge-base --is-ancestor` said yes).
- **The 12 files that left the diff**, with blob ids compared:
  - Nine files have blob O = M = N, so nothing remains to diff: e2e/command-bar.mjs, the eight console/* files and candidateArmSession.mintWindow.test.ts.
  - e2e/console.mjs: O = 3e3dc107 (PR 359's head), M = N = eda12f03. Main moved on from PR 359's head (f2788aa5, edb4e096), the branch did not touch the file, and the join took main's version.
- **Per-file patch-ids of the 19 files** (old diff against new diff):
  - 15 files are identical: MANUAL-WALKTHROUGH.md, colour-refill.mjs, App.colourRefill.test.tsx, App.tsx, AdmissionPanel.test.ts, AdmissionPanel.tsx, WorkingCanvas.test.ts, WorkingCanvas.tsx, WorkingCanvas.wiring.test.tsx, reopenNotices.ts, refillKeepsView.test.ts, manual_walkthrough_fixtures.rs, project_relink_inside_folder_skp.rs, SKP-V0.md and commands.rs.
  - 4 files differ, each only by hunks from the base PRs:
    - candidateArmSession.ts: M = 983ca1a9 = PR 358's head blob, and N = O = 7c797db9. The old diff held PR 358's mint-window hunks. The new diff holds only PR 365's 3 hunks: the `options?: { keepCamera: true }` parameter, its doc, and `resetFitForNewGeneration(options)`.
    - e2e/reopen.mjs: M = 4614231c = PR 359's head blob, and N = O. The old diff held PR 359's one comment line ("keeps 128 entries of each kind"). The new diff holds only R10 and M-E1.
    - e2e/README.md: M = a845a81f = PR 359's head blob, and N = O. Same pattern.
    - KNOWN-LIMITATIONS.md: a real three-way join, with O = 174dd37b, M = 23ab72d6 and N = 3ff9ee64. I compared the -U0 hunk lines of the old diff with the new. The only difference is the item-68 hunk, which came from PR 358's head and is now on main. Main's later edits to items 67 and 68 (85b60b05, 1e46d08b, 17845a0c, b119889b, 55a6be79) are kept whole in N, since `diff M N` has no hunk at 67 or 68. The PR's hunks at items 51, 61, 69 and 73 are byte-identical.
- **The 19 files** (`diff --name-only 02ea3e0a 129fe697`, count 19) match the worker's list. The `log --no-merges` split, with e4e6493d as PR 363's carried head:
  - PR 363's (carried): e2e/reopen.mjs, AdmissionPanel.test.ts, AdmissionPanel.tsx, project/reopenNotices.ts, kernel/tests/project_relink_inside_folder_skp.rs, protocol/skp/SKP-V0.md and protocol/skp/src/v0/commands.rs.
  - PR 365's: e2e/colour-refill.mjs, App.colourRefill.test.tsx, App.tsx, WorkingCanvas.test.ts, WorkingCanvas.tsx, WorkingCanvas.wiring.test.tsx, candidateArmSession.refillKeepsView.test.ts, candidateArmSession.ts and kernel/tests/manual_walkthrough_fixtures.rs.
  - Both: KNOWN-LIMITATIONS.md (PR 363: d03eaae7, e4e6493d; PR 365: 95d9621c, 639a96cc), MANUAL-WALKTHROUGH.md (PR 363: Part AE; PR 365: AC12) and e2e/README.md.
- **Against PR 363's open head.** `gh pr view 363` gives head ae751e7e…, OPEN.
  - All seven of PR 363's files have the same blob at ae751e7e and at 129fe697.
  - `diff --stat ae751e7e 129fe697`, with state/, governance/ and site/ excluded, lists only PR 365's 12 files.
  - ae751e7e's second parent, 26fe5604, is on main. `diff --quiet 26fe5604 02ea3e0a` over the same paths gave rc=0, so the two have the same product tree.
  - So the product tree at 129fe697 is PR 363's head ae751e7e (whose E-REOPEN is filed green per 02ea3e0a's subject) plus PR 365's files.

**3. Main's side**
- **The paths.** `diff --stat b9d3c785 02ea3e0a`, with state/, governance/ and site/ excluded, lists 24 paths: KNOWN-LIMITATIONS.md; e2e/README.md, command-bar.mjs, console.mjs and reopen.mjs; App.command.test.tsx; admitDataset.ts and its test; command/CommandBar.tsx; the eight console/* files; project/openProject.ts and its test; candidateArmSession.mintWindow.test.ts; candidateArmSession.ts; kernel/src/project/mod.rs; kernel/tests/project_reopen_skp.rs.
- **Already on the branch.** 14 of the 24 were already on the branch through the PR 358/359 take-ins, with blob M equal to blob O. `diff --stat b6f021ee 129fe697` over the same paths shows the 10 that are new to the branch: KNOWN-LIMITATIONS.md (item 67), console.mjs, App.command.test.tsx, admitDataset.ts and its test, CommandBar.tsx, openProject.ts and its test, kernel/src/project/mod.rs and project_reopen_skp.rs. They come from PR 360, PR 361, PR 362 and PR 359's later commits.
- **The two files both sides change.**
  - candidateArmSession.ts: B = f522a526, O = N = 7c797db9, M = 983ca1a9 (= PR 358's head). Main's lines reached the branch before this merge through 61b35603, so git's join is O's file unchanged. Both sides' lines are whole. PR 365's 3 hunks (keepCamera) do not overlap PR 358's mint-window lines. Main's mintWindow.test.ts has the same blob at O, M and N, and it already ran against PR 365's lines in the series at b6f021ee.
  - e2e/reopen.mjs: B = 43e074af, M = 4614231c (= PR 359's head), O = N = 1fdea9cd. Main changed one comment line (line 15, the ring of 128 entries of each kind). It was already in O. R10 does not rest on it. Both sides are whole.
- **admitDataset.ts** (PR 360): a new `describeOpened` sends `close_dataset` on any describe rejection and waits at most 2000 ms. It changes only the path where describe fails. The PR's tests: App.colourRefill.test.tsx's mock of skp/client already exports `closeDataset` (line 57), and its describe never fails. AdmissionPanel.test.ts imports types only and has no vi.mock. refillKeepsView.test.ts spreads the real client. No test of the PR rests on these lines.
- **openProject.ts** (PR 360): `admitProject` now calls `describeOpened`. The PR does not change this file. PR 363's re-link reaches it after an `opened` reply. It changes behaviour only when that describe fails.
- **kernel/src/project/mod.rs** (PR 361): `reply_of` wraps `opened_of` with a guard that acts only on an unwind (`std::thread::panicking()`). Searching the diff for `pub` changes found none (rc=1). PR 363's kernel test touches no changed signature. Its imports are Projects, PROJECT_FILE_NAME, store, StepRecorder and SkpHost.
- **CommandBar.tsx and App.command.test.tsx** (PR 362): the command bar's latest-draft ref and one new test. That test applies a filter. It does not use Colour by or keepCamera, and it does not rest on the PR's App.tsx lines.
- **console.mjs**: a test suite only. None of §4's suites imports it: colour-refill.mjs imports only node: modules, and filter-panel and open-fills-fit-view import lib.mjs, which main did not change.
- **CI on the PR's own files.** Of the PR's added lines, none cites a file main changed by line (a grep over the PR's added lines found no `path:N` into those files). KNOWN-LIMITATIONS.md gains no line between O and N (3 lines replaced by 3), and candidateArmSession.ts and App.tsx are unchanged from O to N, so no line cite shifts. The shell CI passed at this head (check 5). Two Rust runs are still in progress, so whether the Rust workspace check fails at this head is not yet known. Main's kernel change touches no item that PR 363's kernel test names.
- **What the series at this head covers beyond b6f021ee.** The 10 paths above are new to the series. All six of §4's suites and E-RK1 open a file through the admission panel, so they rest on admitDataset.ts's `describeOpened` (it acts only when describe fails). regression.mjs's typed-refusal steps (around line 2380) read the refusal panel. reopen.mjs (R1 to R10, E-CHANGED) also rests on openProject.ts and on kernel `open_project`'s `reply_of`. No suite uses the command bar, so CommandBar.tsx is on no suite's path. Walkthrough rows: AC12 (PR 365) rests on admitDataset.ts. Part AE (AE1, AE2; PR 363) rests on admitDataset.ts, openProject.ts and kernel/src/project/mod.rs.
- **Record note, Documentation.** Amendment 12 item 2 of PR 365's form, and ADV-2026-11-30-02 item 5, put this merge-in after PR 363's merge, and PR 363 is still OPEN. ADV-2026-11-30-08, which the subject cites, is not in state/directives at 02ea3e0a: searching the read checkout's state/ and governance/ found no file naming it. I could not read its item 4, so I cannot confirm from a record that it allows this order. The record needs it filed before the series is read as §4's.
- **Aside, outside this read, Documentation, PR 363's text.** At 129fe697, reopen.mjs:15 says that R5, R8, R9 and E-CHANGED read `close_dataset` rows, but R10 also reads one (`waitClosed(page, known, "P3's data handle")` in stepR10). The merge did not cause this. It belongs to PR 363.

**4. The message.** From `log -1 --format=%B 129fe697…`, verbatim except the sign-off:
```
chore: merge main into cut/colour-by-refill-keeps-the-view (ADV-2026-11-30-08 item 4)

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
<added by -s>
```
- The subject matches the brief.
- `grep -c '^Signed-off-by:'` gave 1, and that line is byte-equal to the committer's `%cn <%ce>`.
- Lines with '@' are lines 3 and 4. Line 3 is the harness's attribution trailer, and the old merge-in b6f021ee and d8f127a8 carry the same trailer. I read it as attribution, not a personal email, as the earlier narrow reads on main did (the 2026-11-27 merge-in reads and the 2026-11-30 ae751e7e read). Read literally, "no other line naming an email" would catch it. ok on that reading.

**5. Push runs at 129fe697**, from `gh run list --commit 129fe6979ce5e0a4c3165e5a298c8ba87b4af436 --json name,status,conclusion,databaseId`:
- success: Exposure scan 46346552737, Ported notices 46346552608 and 46346549475, DCO sign-off 46346552606, Rust fmt 46346552691 and 46346549447, Governance CI — plan, queue, site 46346552720 and 46346549395, Product CI — shell 46346552732 and 46346549463.
- in_progress: Product CI — Rust workspace 46346552625 and 46346549427. I did not wait for them.

REPORT PATH: state/consults/gates/2026-11-30-colour-by-refill-keeps-the-view-merge-in-129fe697-reviewer-narrow-read.md
