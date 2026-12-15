# The second-open suite's EPERM at cleanup (e2e-second-open-scratch-folder-eperm-at-cleanup): the reviewer's build gate at 96ad46bc: BLOCK

*Filed by the custodian. The reviewer's report (Opus), the piece's only gate under its five-line form (`governance/forms/frontends/E2E-SECOND-OPEN-EPERM-CAUSE-LINE-PREREGISTRATION.md`; ADV-2026-12-14-15 item 4), attempt 1, of the head 96ad46bc11ddeb86704c9f865c4484c4a6e51468 on draft PR 417. By the facts script its first call was at 2026-12-15T00:30:59.336Z and its last at 2026-12-15T00:35:21.669Z, on claude-opus-5-5 alone, its calls Bash 18, Read 16, Grep 4, SubagentHandback 1. The 9 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the script lists none that names it. Received before 2026-12-15T00:36:16Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (15571 bytes, sha256 e7dee67416f40ad3d1684e1403eb894481edb9701396b5cbdd85e1e010cbb3bf). Gate-log row 1129. The BLOCK went to the advisor before any second attempt, before 2026-12-15T00:36:36Z (the hold note); nothing on the branch changes until the answer.*

---

EPERM CAUSE LINE AT 96ad46bc11ddeb86704c9f865c4484c4a6e51468, REVIEWER: BLOCK; Change clauses untrue: 1; can throw: no; printed lines changed: 0; 1 files, 30 lines; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 5, of which before the merge: 5; cut/e2e-second-open-eperm-cause-line @ 96ad46bc11ddeb86704c9f865c4484c4a6e51468

The verdict is BLOCK for one Correctness reason. In some ordinary launcher failures the cause line says "app B was never started" when app B was started. In one of those failures B is still running and holding its WebView2 folder, which is the very case this line exists to diagnose. Findings 1 to 3 change strings the code prints. That is a code change, so the Wording-blocks rule (AUTONOMY §31) does not apply: the fix needs a narrow re-read of `causeLine` by the reviewer.

Preflight (r-01-preflight.txt; every rc=0):
- rev-parse HEAD prints H.
- ls-remote prints H on refs/heads/cut/e2e-second-open-eperm-cause-line.
- porcelain is empty.

## 1. The change against the form's Change line
Script: read by symbol in `D:/wt/eperm-cause/frontends/shell/e2e/second-open.mjs` at H, plus r-02-blobs.sh into r-02-blobs.out.

- **The line prints only when `rmSync` throws for a folder, and after the existing line: true.** In `dropFolders`, `console.error(causeLine(role, path, pidB))` is the second statement of the `catch`, right after the unchanged "could not remove" line.
- **The folder's role for each of the three folders: true.** FOLDER_P is "folder P", WV2_B is "B's WebView2 data folder" and SCRATCH is "the store". These match the form's three roles.
- **B's process by `process.kill(pid, 0)`, four outcomes, pid passed from `finally`: untrue in one outcome.**
  - The mechanism is true:
    - the outcomes are running, ESRCH for not running, any other code for "gave <code>", and no pid for "never started";
    - `dropFolders(b?.pid)` is called in `main`'s `finally`;
    - `attachSecondApp` in lib.mjs returns `pid: child.pid`.
  - The never-started outcome is untrue. `b` is null, and the line says "app B was never started", in every case where `attachSecondApp` throws. Three of its throws come after `spawn` (finding 1):
    - "never answered": `killTree`, then throw;
    - "not two browsers": `killTree`, then throw;
    - `chromium.connectOverCDP(v6)` or `findAppPage(browser)` throwing: no `killTree`, so B is left running with WV2_B in use.
- **The files left: true, with one exception (finding 2).**
  - `readdirSync(path, { recursive: true })` returns names relative to `path`, never a full path.
  - Names are sorted. Up to 20 are printed, then ", and N more".
  - When the read throws, the error code is printed.
  - Exception: in recursive mode the error code also replaces the whole list when only a subfolder cannot be read.
- **Nothing waits, retries beyond what ran before, or stops a process: true.** See item 3.

## 2. The failure branch, read
Not run.

Every line has the form `second-open: the cause, for <role>: <process>; left in it: <left>` (verbatim template, `causeLine` return). It prints right after `second-open: could not remove <path>: <message>`.

The `<process>` cases (verbatim from `causeLine`):
- no pid: `app B was never started`;
- `process.kill` returns: `app B's process ${pidB} is running`;
- the code is ESRCH: `app B's process ${pidB} is not running`;
- any other code: `app B's process ${pidB} gave ${e?.code}`, for example EPERM.

The `<left>` cases (verbatim):
- empty folder: `nothing`;
- 1 to 20 names: the names joined by ", ";
- more than 20: the first 20 joined, then `, and ${names.length - 20} more`;
- the read throws: `it could not be read (${e?.code})`.

**Can `causeLine` throw? No, by reading.**
- `process.kill` and `readdirSync`/`.sort()` are each inside try/catch.
- Outside them there are only literals, null checks and template strings. Those templates hold a number (`child.pid`), `e?.code` and fixed role strings.
- A non-number pid would also be caught: `process.kill` throws ERR_INVALID_ARG_TYPE inside the `try`.
- What would happen if it threw (hypothetical): the throw leaves the `catch` of `dropFolders`, so the loop's remaining folders are skipped, with no rmSync and no lines for them. It then leaves `dropFolders` inside `finally`, so `process.exit(process.exitCode ?? 0)` is skipped. `main()` rejects, the top-level `await main()` is an uncaught rejection, and Node exits 1. A passing run would then report failure.

**Full paths, the folder's own path, and things the run did not find.**
- No printed name can be a full path or hold the folder's path. The parts are the role literal, a numeric pid, relative names joined by Node from the folder, and error codes.
- The line can hold something the run did not find:
  - "app B was never started" after `attachSecondApp` spawned B (finding 1);
  - "it could not be read" when the folder itself was readable but a subfolder, for example a delete-pending one, was not (finding 2).

**What "running" means after `b?.stop()`.**
- `b.stop()` (lib.mjs, `attachSecondApp`'s `stop`) awaits `browser.close()`, then `killTree(child.pid)`. `killTree` resolves when `taskkill /T /F` exits, or after a 10 s timer. It does not confirm the target is gone.
- `rmSync`'s retries (maxRetries 10, retryDelay 500) then run synchronously before the cause line. So "running" means a live process held that pid several seconds after taskkill returned.
- A reused pid could make "B's process" untrue. Once Node has processed B's exit and closed its handle, Windows may hand the pid to another process.
- So the words claim more than the check shows: the check shows only that some live process holds pid N, not that it is B (finding 3).
- The check also never looks at B's WebView2 children. The worker's read names those as a candidate holder of WV2_B (finding 4).

**Does `process.kill(pid, 0)` test existence on Windows? Cannot say** from anything in this tree; only a run would show it. My unverified reading of libuv's Windows `uv_kill` with signal 0 is that it opens the process and returns ESRCH when the pid is absent or the process has exited, so yes.

**The two early `return dropFolders();` calls: the line reads so.** `pidB` is undefined there, so the line says "app B was never started", which is true at both returns. B is also truly not started when `b` is null because of a failure before `attachSecondApp`: `attachOrLaunch`, `a.launched` false, or `ready(a.page)`.

## 3. Printed lines and rmSync byte for byte; nothing added that waits
Script: r-02-blobs.sh into r-02-blobs.out, using r-02-B.mjs, r-02-H.mjs and r-02-Bprint.txt.
- B's file has 20 lines holding `console.`, `process.stdout` or `Error(`. All 20 are in H byte for byte: "missing in H: 0".
- The `rmSync` line is the same at B (line 122) and H (line 143), with the same options.
- The removed lines are four: the import, the `dropFolders` signature, its loop header and the `dropFolders()` call in `finally`. None of them prints.
- Counts at B and H:

| Pattern | B | H |
|---|---|---|
| setTimeout | 1 | 1 |
| sleep | 4 | 4 |
| retry | 1 | 1 |
| maxRetries | 1 | 1 |
| `.stop(` | 4 | 4 |
| taskkill | 1 | 1 |
| await | 28 | 28 |
| setInterval | 0 | 0 |
| spawn | 1 | 1 |
| `kill(` | 0 | 1 |

- The one added `kill(` is `process.kill(pidB, 0)`.
- The added lines match no wait, timer or stop pattern. The only "for (" is the three-folder loop.

## 4. The ceiling
Output in r-02-blobs.out.
- `diff --numstat B H` gives `26	4	frontends/shell/e2e/second-open.mjs`: 1 file, 30 lines, within the limit of 40.
- `--name-status` gives M on that file only.
- The three-dot `origin/main...H` gives the same.

## 5. Out of scope
None. Nothing changed in the product, lib.mjs, any other suite, the e2e README or anything outside the one file (item 4).

## 6. The checks owed
- `node --check` of the file at H: rc=0, on Node v24.18.1 (r-03-bytes-check.out).
- Cite check, w-04-verify-cites.log: it ends `verify:cites PASS — every rooted (in-tree) path:line reference across 5364 file(s) resolves.` followed by `rc=0` (verbatim). No line names second-open: the count is 0 and grep rc=1 (r-05-worker.out).
- Byte scan: 11810 bytes, 0 above 0x7F, for both the H blob and the worktree file (r-03-bytes.mjs into r-03-bytes-check.out). The first attempt, in r-02, failed on a grep -P locale error and was replaced by r-03.
- CI: `gh pr checks 417` exits 8 because checks are pending (r-07-pr-checks.out). r-08-runs.out ties every run to head H. PR 417 is a draft into main.

| Check | State |
|---|---|
| typecheck · build · vitest · cargo test (pull_request run) | running |
| tauri build (NSIS, build-only, no signing) (pull_request run) | running |
| every commit is signed off | pass |
| no profile path in the range | pass |
| ported-notices (pull_request run) | pass |
| ported-notices (push run) | pass |
| tauri build (NSIS) (push run) | pass |
| typecheck · build · vitest · cargo test (push run) | pass |

## 7. The worker's account
- **Step 3 quote: matches.** The report's step-3 block is byte-identical to w-03-checks.log: cmp rc=0, 408 bytes each (r-09-account.out). round.diff is byte-identical to `git diff B H` (cmp rc=0).
- **Commit message:** parent B, Signed-off-by lines dropped (r-05-worker.out). The extra body line says nothing untrue: the return object does carry `pid: child.pid` and `stop`, as well as `browser` and `page`, which it leaves out. But that seam read covers only the returned shape, not `attachSecondApp`'s throw paths. That gap is what finding 1 comes from. The worker's report also names "attachSecondApp failed so b is null" as printing "never started" without seeing that it can be untrue.
- **Lead lines: both stand at H as quoted** (r-06-lead-lines.out, rc=0 each):
  - reopen.mjs, `dropFolders`, line 73: `reopen: could not remove ${path}: ${e.message}` (verbatim);
  - admission-remediation.mjs, line 1311: `admission-remediation: the scratch store ${SCRATCH_STORE} was not removed: ${e.message}` (verbatim).
  - The other quoted fragments, "the open and its two clauses are kept" at reopen.mjs line 271 and "leaving it running" at admission-remediation.mjs line 1316, also stand.
  - I judged nothing else of the lead.

## 8. Posture
- (a) docs/09: changes nothing. Only an e2e suite file changed.
- (b) ADR-019/ADR-020 data-plane admission: changes nothing.
- (c) Page calls (the app's commands, `capabilities/`): changes nothing. No file under frontends/shell/src or src-tauri changed.

## 9. Findings

**1. "never started" is untrue after a failed launch.**
- Place: second-open.mjs, `causeLine`, the initial value of `proc`. The seam is lib.mjs, `attachSecondApp`'s three throws after `spawn`.
- Class: Correctness (the seam rule: the line was written against the returned shape, not the throw paths).
- Must fix before the merge: yes.
- Words only: no. It changes a printed string, so it is a code change and needs a narrow re-read.
- What: replace the literal so that it claims only what `pidB` shows. Suggested: `the suite holds no pid for app B (B was not started, or attachSecondApp threw before returning one)`. Clause check:
  - "holds no pid" is true: pidB is undefined only at the early returns or when `b` is null. `child.pid` is undefined only on a spawn error, which rejects the race and throws.
  - "not started" is true at the early returns and before `attachSecondApp`.
  - "threw before returning one" is true for all of its throws.

**2. A subfolder's read error is reported as the folder's.**
- Place: second-open.mjs, `causeLine`, the `catch` of the `readdirSync` try.
- Class: Correctness.
- Must fix before the merge: yes.
- Words only: string change, so a code change.
- What: a recursive `readdirSync` throws when any subfolder cannot be read (my reading of Node's recursive implementation, not checked at a source here). The line then says the folder could not be read and drops the whole list. Suggested: `its contents could not be listed whole (${e?.code})`. Clause check: whether the top folder or a subfolder threw, the list is not whole, so it is true in both readings.

**3. "running" claims the live process is B.**
- Place: second-open.mjs, `causeLine`, the three process strings.
- Class: Correctness, low likelihood (pid reuse after Node closes B's handle).
- Must fix before the merge: yes.
- Words only: string change, so a code change.
- What: replace with:
  - running: `a process with B's pid ${pidB} is running`;
  - not running: `no process with B's pid ${pidB} is running`;
  - other code: `the check of B's pid ${pidB} gave ${e?.code}`.
- Clause check: `process.kill(pid, 0)` succeeding shows that a live process holds the pid. ESRCH shows that none does. Any other code is printed as the check's own result.

**4. The PR body should say the process half reads only B's pid.**
- Place: PR 417 body.
- Class: Documentation.
- Must fix before the merge: yes.
- Words only: yes.
- Words: "The process half checks app B's own pid only (`process.kill(pid, 0)`); it does not look at B's WebView2 processes, so a reading that no process holds B's pid does not show that nothing of B holds the folder."

**5. The PR body should record the departure from the form's "never started" wording.**
- Place: PR 417 body, once finding 1 is fixed.
- Class: Documentation.
- Must fix before the merge: yes, with finding 1.
- Words only: yes.
- Words: "With no pid, the line says the suite holds no pid for app B rather than that B was never started: `attachSecondApp` (lib.mjs) throws after spawning B in three places, and in one of them B is left running (the reviewer's finding 1)."

The form is paraphrase and append-only. Whether this departure needs a class is the custodian's call.

## Files read
- From the reference folder: form.md, round.diff, worker-report.md, ruling-14-15.md, worker-read.md, SIZES.txt.
- From `D:/wt/eperm-cause`: `frontends/shell/e2e/second-open.mjs` whole, and in lib.mjs `attachSecondApp`, `killTree`, `findAppPage`, `stopSession` and lines 380-489.
- Greps of reopen.mjs and admission-remediation.mjs.
- From the worker's folder (`D:/wt-data/eperm-cause-1215/w`): w-02-checks.mjs, w-03-checks.log, w-04-verify-cites.log (head, tail and greps), w-05-msg.txt (Signed-off-by dropped).
- The B and H blobs, through git show.

Everything is in D:/wt-data/eperm-cause-g1-1215/rv:
- r-01-preflight.txt
- r-02-blobs.sh, r-02-blobs.out, r-02-B.mjs, r-02-H.mjs, r-02-Bprint.txt
- r-03-bytes.mjs, r-03-bytes-check.out
- r-04-worker-files.out
- r-05-worker.out
- r-06-lead-lines.out
- r-07-pr-checks.out
- r-08-runs.out
- r-09-account.out, r-09-report-step3.txt, r-09-diff.txt

## Paths needed and not given
None.

## Departures from this brief
- I listed the worker's folder by a `w-*` glob (r-04).
- I added `gh run view` and `gh pr view`, read-only, to tie the CI runs to H (r-08), and used `git remote get-url origin` to name the repo. r-07 and r-08 hold the remote URL with the owner name, which is not quoted here.
- r-05-worker.out holds the commit's Co-Authored-By trailer with its address, as the commit carries it. It is not quoted here.
- The byte scan in r-02 failed (a grep -P locale error) and was done again in r-03.
- At the end of the first line I added the branch @ commit, as the reviewer definition's Round 25 rule requires.
- My statements on libuv's `uv_kill` and Node's recursive `readdirSync` come from knowledge, not from any source read here. They are labelled so.

REPORT PATH: state/consults/gates/2026-12-15-e2e-second-open-eperm-cause-line-build-reviewer.md

No call was refused.
