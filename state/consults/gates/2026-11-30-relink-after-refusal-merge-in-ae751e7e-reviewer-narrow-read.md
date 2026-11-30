*Filed by the custodian: the hand-back of the reviewer's narrow read of PR 363's merge of main at ae751e7eab0a4541dd94c701b2bc299cdd2e09c6 (ADV-2026-11-30-02 item 5), read by git in the read checkout D:/wt/read-1130b and in D:/wt/relink. It is no gate verdict and takes no gate-log row. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-11-30T01:39:52Z and received at 2026-11-30T01:44:07Z (date -u). By the facts script, its records run from 2026-11-30T01:39:42Z to 2026-11-30T01:43:23Z, 40 on claude-opus-5-5; its calls: Bash 40, Read 2, SubagentHandback 1; 20 of its calls name the main checkout only as the shell's starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 10247 bytes, sha256 9a6d3d604dd30e0927db9e86795307698d36c54624cb51be6caa5baf743bc273. Its words are the reviewer's.*

---

NARROW READ: PR 363's merge-in at ae751e7e: PASS; parents ok; own diff unchanged; main's side no effect; message ok; push runs 4 running

Reviewed: cut/relink-after-refusal @ ae751e7eab0a4541dd94c701b2bc299cdd2e09c6

The brief's patch-id comparison does not match, but the PR's own diff is unchanged. The old range 4b9fd558..bf11959d also held the heads of PRs 353, 358 and 359, which the branch had taken in as its bases. They are on main now. Compared against the PR's own commits, the patch-id is identical (check 2).

**1. Parents**
- `git -C D:/wt/read-1130b fetch -q origin` gave rc=0.
- `git rev-list --parents -n1 ae751e7eab0a4541dd94c701b2bc299cdd2e09c6` printed: `ae751e7eab0a4541dd94c701b2bc299cdd2e09c6 bf11959dc4f4a83bd3ce10de73d8b35062ed7b16 26fe5604db8b38c0c6625ae1167c46a31af239d7`. First parent is the old head, second is main.
- `git rev-parse origin/cut/relink-after-refusal` printed `ae751e7eab0a4541dd94c701b2bc299cdd2e09c6`. `git rev-parse origin/main` printed `26fe5604db8b38c0c6625ae1167c46a31af239d7`.
- `git merge-base bf11959d… 26fe5604…` printed `4b9fd558d0437b3249e1bba58334a6d55074c199`, as the brief says.
- Result: ok.

**2. No resolution content, and the PR's own diff**
- `git diff-tree --cc ae751e7e…` printed only the commit id, with no hunk.
- `git show --remerge-diff --format=%H ae751e7e…` printed only the commit id, with no file.
- Patch-ids (`git diff <a> <b> | git patch-id --stable`):
  - `git diff 26fe5604… ae751e7e…` gives `1bb55d59d0fd2314165c201aa5719309c92b7ed7`.
  - `git diff 4b9fd558… bf11959d…` gives `c8bd55758f1b3aef4c7461f540ffb9fde0be2d4b`, which differs. That range lists 31 files (2158+/199-).
- Why they differ:
  - `git log --first-parent 4b9fd558..bf11959d` shows three take-in merges: 08385830 (PR 353 head 09ce1dfe), 61b35603 (PR 358 head 7a3fd37b) and 0f02c164 (PR 359 head 8b8c3881).
  - Above them are the PR's own commits: 3885d02b, 32342fd4, d03eaae7, 06a2825a and e4e6493d. Then comes the merge-in bf11959d.
  - `git merge-base --is-ancestor` gives 0 for each of 8b8c3881, 7a3fd37b and 09ce1dfe against 26fe5604, so all three bases are on main now.
  - The 21 extra files in the old range (Cargo.lock, console/*, command-bar.mjs, console.mjs, package files, data-plane, candidateArmSession and the rest) are those bases' content.
- The like-for-like check:
  - `git diff 0f02c164 e4e6493d | git patch-id --stable` gives `1bb55d59d0fd2314165c201aa5719309c92b7ed7`, the same as the new diff.
  - File by file, the new diff and the own-commit diff have equal patch-ids for all 10 files. For example, KNOWN-LIMITATIONS.md is 7e02c03c1757 in both, reopen.mjs ab143cbc5b4e, and commands.rs 94db418f7f0d.
  - Result: own diff unchanged.
- The 10 files (`git diff --name-only 26fe5604… ae751e7e…`), 387+/23-, are exactly the worker's list:
  - KNOWN-LIMITATIONS.md
  - frontends/shell/MANUAL-WALKTHROUGH.md
  - frontends/shell/e2e/README.md
  - frontends/shell/e2e/reopen.mjs
  - frontends/shell/src/admission/AdmissionPanel.test.ts
  - frontends/shell/src/admission/AdmissionPanel.tsx
  - frontends/shell/src/project/reopenNotices.ts
  - kernel/tests/project_relink_inside_folder_skp.rs
  - protocol/skp/SKP-V0.md
  - protocol/skp/src/v0/commands.rs
- `git diff --name-only 0f02c164 e4e6493d` gives the same 10, so all of them are the PR's own.
- No governance or site file differs from main, so the PR's form at the head is main's.
- KNOWN-LIMITATIONS.md was changed on both sides: main reworded item 67 and the PR rewrites item 73. The PR's patch-id is kept, and the head has no duplicate item numbers (checked with `grep -oE '^[0-9]+\. ' | sort | uniq -d`, which printed nothing).

**3. Main's side**
- `git diff --name-only 4b9fd558… 26fe5604… | grep -vE '^(state|governance|site)/'` lists 45 paths. 22 of them came in through the PR's bases.
- `git diff --stat bf11959d… ae751e7e… -- . ':!state' ':!governance' ':!site'` gives the 23 product paths the merge actually changed in the PR's tree (1167+/144-). For each:
  - **frontends/shell/src/admission/admitDataset.ts** (PR 360). `describeDataset(dataset)` becomes `describeOpened(dataset)`. On success, `describeOpened` returns `await describeDataset(dataset)` unchanged. Only in its `catch` does it send `closeDataset`, wait for that close or at most `DESCRIBE_FAILED_CLOSE_WAIT_MS` (2_000), and then rethrow the same error. No effect on the PR's code paths: the re-link opens and R10 reach `describe` on a good file.
  - **frontends/shell/src/project/openProject.ts** (PR 360). In `admitProject`, `const describe = await describeOpened(dataset);` replaces `describeDataset`. The signature and the outcome shape are unchanged. `AdmissionPanel.tsx` (PR) calls `admitProject` exactly as before, and `relinkOffer` reads only `state`. No effect on success paths.
  - **kernel/src/project/mod.rs** (PR 361). The `Reopen::Opened(o)` arm now calls `self.reply_of(*o)`. `reply_of` returns `opened_of(o)`, and its `ReplyGuard::drop` acts only `if std::thread::panicking()`. The re-link branch of `open_project`, `release_ended`, `read_locations`/`LOCATIONS` and `open_project_command`'s signature are untouched. So K-F1 (`project_relink_inside_folder_skp.rs`) compiles against the same API and runs the same success path.
  - **kernel/tests/project_reopen_skp.rs, skp_admission.rs, skp_filter_cancellation.rs** are main's own tests. The last two drop a retry for an assert. `kernel/tests/watch_support`, which K-F1 uses, is unchanged.
  - **engine/src/cancel.rs, trace.rs, engine/tests/*, ADR-018, engine/README.md, kernel/README.md, kernel/CANCELLATION-AND-TRACING.md** (PR 350) cover the cancel stamp order. The new items in cancel.rs are `pub(crate)` or test-only, so nothing the PR uses changes.
  - **frontends/shell/src-tauri/src/commands.rs, publish.rs** (PR 356) change only `mod tests` temp folders, adding `.join(std::process::id().to_string())`.
  - **frontends/shell/src/command/CommandBar.tsx, App.command.test.tsx** (PR 362) add the `latestDraft` guard in `onKeyDown`. The PR has no command-bar code.
  - **frontends/shell/e2e/console.mjs** (PR 359's later commits) changes only the opt-in MEASURE' path (`CONSOLE_MEASURE=1`). It is not one of the PR's suites.
  - **frontends/shell/src/admission/admitDataset.test.ts and frontends/shell/src/project/openProject.test.ts** are main's tests. The PR's AdmissionPanel.test.ts addition (S-1) tests the pure `relinkOffer` and mocks no `skp/client`, so the new `closeDataset` call cannot reach it.
  - **KNOWN-LIMITATIONS.md** gets main's item 67 rewording, which sits apart from the PR's item 73 (see check 2).
  - **scripts/plan/verify-cites-shortened-target.json** gains 10 entries, all for governance/state records that cite kernel/tests/skp_admission.rs and skp_filter_cancellation.rs. None is a PR file.
- CI on the PR's own files:
  - A grep of the PR's added lines for `path:line` cites (`grep -oE '…\.(ts|tsx|rs|md|mjs|json|toml):[0-9]+…'`) printed nothing, so no cite of the PR's can shift under main's edits.
  - No export or type the PR imports changed. AdmissionPanel.tsx imports `admitProject` and `Reopened` from openProject.ts, and reopenNotices constants. The kernel test imports `Projects`, `PROJECT_FILE_NAME`, `store::{read_locations, LOCATIONS}`, `SkpHost::new` (4 args), `StepRecorder::new` and the `spatial_skp::v0` request types.
  - I find no check CI runs that can now fail on the PR's own files. This is by reading; no build or test was run.
- Main's side: no effect. What rests on a path main changed, for the advisor's re-run decision:
  - **E-REOPEN** (`e2e/reopen.mjs`, R1 to R10 and E-CHANGED) opens and reopens through `admitDataset.ts`/`describeOpened`, `openProject.ts`'s `admitProject`, and the kernel's `open_project_command` → `reply_of`. All three changed on main, but only on failure or panic paths. R10 (the PR's step) goes through all three.
  - **Walkthrough Part AE** (AE0 to AE2) walks the same open, save, reopen and re-link paths. AE0 is the reading of the form.
  - **K-F1** (`kernel/tests/project_relink_inside_folder_skp.rs`) runs through `open_project_command` → `reply_of`.
  - **S-1** (AdmissionPanel.test.ts) rests on nothing main changed.

**4. The message**
`git log -n1 --format=%B ae751e7e…`, with the sign-off masked, printed verbatim:
```
chore: merge main into cut/relink-after-refusal (ADV-2026-11-30-02 item 5)

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
<added by -s>
```
- The subject matches the brief.
- There is exactly one `Signed-off-by:` line (grep count 1), and it is byte-equal to the committer's `%cn <%ce>`, which fits the one `-s` adds.
- Note: the `Co-Authored-By` attribution trailer carries the address noreply@anthropic.com. That is the harness's attribution trailer and not a personal email; the old merge-in bf11959d carries the same trailer. Read literally, "no other line naming an email" would catch it. I record it as ok and leave the call to you.

**5. Push runs at ae751e7e**
`gh run list --commit ae751e7eab0a4541dd94c701b2bc299cdd2e09c6 --json name,status,conclusion,databaseId`, run from D:/wt/read-1130b, printed (shortened):

| Run | ID | Status |
|---|---|---|
| Ported notices | 46335989783 | success |
| Ported notices | 46335989829 | success |
| Rust fmt | 46335989827 | success |
| Rust fmt | 46335989806 | success |
| Exposure scan | 46335989870 | success |
| DCO sign-off | 46335989873 | success |
| Governance CI — plan, queue, site | 46335989781 | success |
| Governance CI — plan, queue, site | 46335989865 | success |
| Product CI — Rust workspace | 46335989810 | in_progress |
| Product CI — Rust workspace | 46335989883 | in_progress |
| Product CI — shell | 46335989846 | in_progress |
| Product CI — shell | 46335989807 | in_progress |

I did not wait for the four that are still running.

Other read: `git -C D:/wt/relink rev-parse HEAD` printed ae751e7eab0a4541dd94c701b2bc299cdd2e09c6, and `status --porcelain` gave 0 lines. Nothing was written, checked out or built.

Verdict: PASS. The two Product CI pairs are still in progress, so you should read their conclusions before the merge check.

REPORT PATH: state/consults/gates/2026-11-30-relink-after-refusal-merge-in-ae751e7e-reviewer-narrow-read.md
