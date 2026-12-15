# The second-open suite's EPERM at cleanup (e2e-second-open-scratch-folder-eperm-at-cleanup): the reviewer's narrow read at a402f48d, attempt 2: PASS WITH NOTES

*Filed by the custodian. The reviewer's report (Opus), attempt 2 of the piece's only gate, its narrow read under ADV-2026-12-15-01 item 4 (`state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-01-the-cause-line-block-one-correction-round-a-class-2-amendment-the-reviewers-attempt-2-the-kept-lead-stops.md`), of the head a402f48d8de9539d3091cf5e7cba9160c06b8c7b on draft PR 417. Attempt 1 at 96ad46bc was BLOCK (gate-log row 1129). By the facts script its first call was at 2026-12-15T01:15:22.123Z and its last at 2026-12-15T01:18:41.076Z, on claude-opus-5-5 alone, its calls Bash 28, Read 18, SubagentHandback 1. The 14 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the script lists none that names it. Received before 2026-12-15T01:19:27Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (14358 bytes, sha256 a6973a790aa60ee33245887f1818d876d0b3ac3836c61f24d53ce56465fe6398). Gate-log row 1130. Its departures are in its own words under its heading for them.*

---

EPERM CAUSE LINE AT a402f48d8de9539d3091cf5e7cba9160c06b8c7b, REVIEWER ATTEMPT 2: PASS WITH NOTES; round lines outside the five strings: 0; printed outcomes untrue: 0; call paths read: 5; 1 files, 30 lines against B; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 0, of which before the merge: 0; cut/e2e-second-open-eperm-cause-line @ a402f48d8de9539d3091cf5e7cba9160c06b8c7b

The correction commit changes the five strings and nothing else. Each new string matches attempt 1's section 9 byte for byte. Every printed outcome of `causeLine` is true on every path that reaches it. Attempt 1's findings 1 to 5 are all closed. There are no new findings. Two notes, neither a finding: CI was still running when I read it (item 6), and one claim about how `process.kill(pid, 0)` behaves on Windows comes from my knowledge, not from anything read here (item 4).

Preflight, all in D:/wt-data/eperm-cause-g2-1215/rv, each rc=0:
- r-01-head.txt: rev-parse HEAD prints H2.
- r-02-lsremote.txt: ls-remote prints H2 on refs/heads/cut/e2e-second-open-eperm-cause-line.
- r-03-status.txt: porcelain is empty (0 bytes).
- r-04-sizes.txt: all eight reference files match SIZES.txt in size and sha256.

## 1. The round is the five strings and nothing else
Files: r-05-* (blobs, numstat, name-status, log, diffs); r-06-words.mjs into r-06-words.out.
- `diff --numstat H1 H2` gives `4	4	frontends/shell/e2e/second-open.mjs` (verbatim): one file, 4 added, 4 removed.
- The log from B to H2 is two commits: H2 (parent H1) and H1 (parent B).
- `git diff H1 H2` is byte-identical to ref/round.diff (cmp rc=0). `git diff B H2` is byte-identical to ref/piece.diff (cmp rc=0).
- reviewer-attempt-1.md has sha256 259f4816…e7b912, equal to SIZES.txt and to the form's Amendment 1 item 3.
- From that file the script extracted 2 `Suggested:` texts and one each of `- running: `, `- not running: ` and `- other code: `. Their sizes and sha256 equal the worker's w-01-words.log:

| Text | Bytes | sha256 starts |
|---|---|---|
| f1 | 99 | 94cb7c12 |
| f2 | 51 | f4675f30 |
| running | 41 | 2bffc2ee |
| not running | 42 | 90cc15f7 |
| other code | 44 | 604877fc |

- Each Old string is in H1 once and in H2 zero times. Each New, inside its original quote characters, is in H1 zero times and in H2 once.
- H1 and H2 each have 217 lines. Lines 121, 125, 127 and 135 differ. For each one, replacing the Old strings with the New ones in H1's line gives H2's line exactly. Lines whose change is not one of the five strings: 0. The code around the strings is unchanged.

## 2. `causeLine` at H2, verbatim from the H2 blob (r-05-H2.mjs, lines 120 to 138)
```
function causeLine(role, path, pidB) {
  let proc = "the suite holds no pid for app B (B was not started, or attachSecondApp threw before returning one)";
  if (pidB !== null && pidB !== undefined) {
    try {
      process.kill(pidB, 0);
      proc = `a process with B's pid ${pidB} is running`;
    } catch (e) {
      proc = e?.code === "ESRCH" ? `no process with B's pid ${pidB} is running` : `the check of B's pid ${pidB} gave ${e?.code}`;
    }
  }
  let left;
  try {
    const names = readdirSync(path, { recursive: true }).sort();
    left = names.length === 0 ? "nothing" : names.length <= 20 ? names.join(", ") : `${names.slice(0, 20).join(", ")}, and ${names.length - 20} more`;
  } catch (e) {
    left = `its contents could not be listed whole (${e?.code})`;
  }
  return `second-open: the cause, for ${role}: ${proc}; left in it: ${left}`;
}
```
`dropFolders(pidB)` calls it in its `catch`, right after the unchanged "could not remove" line. The callers are:
- `main`'s `finally`, as `dropFolders(b?.pid)`;
- the two early `return dropFolders();` calls, with no argument.

## 3. The call paths
Files: r-07-lib-H2.mjs (lib.mjs at H2, unchanged from B: `git diff --quiet B H2 -- lib.mjs` rc=0), r-07-lib-grep.out, r-15-waitForCdpUp.out.

In every path below, `b = await lib.attachSecondApp(WV2_B)` never assigns, so `b` stays null. `pidB` is therefore `undefined` when `dropFolders` runs, and the line prints the no-pid text.

- **(a) "never answered"** (`attachSecondApp`, after `spawn`: `up` is false, then `killTree(child.pid)`, then throw).
  - True. "the suite holds no pid for app B" holds: `child.pid` is local to lib.mjs and never returned. The second alternative, "attachSecondApp threw before returning one", holds.
  - B's state after `killTree` is not checked, but the text claims nothing about B's process.
- **(b) "not two browsers"** (after `spawn`: `cdpVersion` check, `killTree`, throw).
  - True, for the same reasons as (a).
- **(c) `chromium.connectOverCDP(v6)` or `findAppPage(browser)` throws** (after `spawn`, with no `killTree`).
  - True. Both clauses hold.
  - B is left running here. The text says the suite holds no pid and that the attach threw. It does not say B is stopped or never started; "B was not started" is only one side of an "or". So it claims nothing about B's process that the check does not show: no check runs.
  - `waitForCdpUp` and `cdpVersion` cannot throw, so there is no fourth such path. `waitForCdpUp` returns true or false. `cdpVersion` catches inside its own `try`.
  - A spawn error rejects the race, but then `child.pid` is undefined and B was not started, so that path is also true.
- **(d) The early return after the missing fixture** (`main`'s first `if`): `dropFolders()`. True: B was not started.
- **(e) The early return when `attachSecondApp` is missing** (`main`'s second `if`): `dropFolders()`. True: B was not started.

Paths where `b` is null before `attachSecondApp` runs (`attachOrLaunch` throws, `a.launched` is false, or `ready(a.page)` throws) also print the no-pid text, and it is true there: B was not started.

## 4. Every printed outcome
Each line follows `second-open: could not remove <path>: <message>`.
- **No pid.** Prints `second-open: the cause, for <role>: the suite holds no pid for app B (B was not started, or attachSecondApp threw before returning one); left in it: <left>`.
  - "holds no pid": true on every path. `pidB` is undefined only at (d) and (e), when `b` is null, or when `child.pid` is undefined after a spawn error.
  - The "or" clause: true on every path. Every `attachSecondApp` throw comes before its `return`, and every other path never started B.
- **Running.** Prints `second-open: the cause, for <role>: a process with B's pid <pid> is running; left in it: <left>`.
  - "B's pid" is true: it is `child.pid` of B's exe, spawned with `shell: false`.
  - "a process … is running" is true under Node's documented meaning of signal 0. That meaning comes from my knowledge, not from anything read here, and is labelled so.
  - Whether libuv on Windows really tests that the process is alive: cannot say without a run. Attempt 1 said the same.
  - A reused pid no longer makes this untrue: the text claims only some process with that pid.
- **None running (ESRCH).** Prints `second-open: the cause, for <role>: no process with B's pid <pid> is running; left in it: <left>`.
  - True under the same meaning of signal 0, with the same "cannot say" for Windows.
  - The PR body's finding-4 words state its limit: B's WebView2 processes are not checked.
- **The check's other code.** Prints `second-open: the cause, for <role>: the check of B's pid <pid> gave <code>; left in it: <left>`.
  - True on every path: it prints the code of the error that the check itself threw.
  - If the error has no code, it prints "undefined", which is still literally what the check gave.
- **The contents not listed whole.** Prints `second-open: the cause, for <role>: <process>; left in it: its contents could not be listed whole (<code>)`.
  - True on every path. The text is reached only when `readdirSync` or `.sort()` throws, whether the folder itself or a subfolder failed. No list is printed, so the list is indeed not whole, and the code is that error's own code.
  - The other `<left>` outcomes (nothing, the names, "and N more") are unchanged from H1, and attempt 1 found them true.

Untrue: 0. Cannot say, only on Windows: whether signal 0 tests liveness (running and none running).

## 5. Nothing else moved
r-08-moved.mjs into r-08-moved.out:
- B has 8 lines holding `console.`. All 8 are at H2 byte for byte, missing 0. The wider set (`console.`, `process.stdout`, `Error(`) is 20 lines, missing 0.
- There is one `rmSync(` line at B and one at H2, and they are equal: `rmSync(path, { recursive: true, force: true, maxRetries: 10, retryDelay: 500 });` (verbatim).
- Bytes above 0x7F: 0 in B (10724 bytes) and 0 in H2 (11920 bytes). The worktree file equals the H2 blob.
- Counts from B to H2: setTimeout 1 to 1, sleep 4 to 4, taskkill 1 to 1, retry 1 to 1, `.stop(` 4 to 4, `kill(` 0 to 1 (one more).
- `diff --numstat B H2` gives `26	4	frontends/shell/e2e/second-open.mjs` (verbatim). That is 1 file and 30 lines, within the ceiling of 40. name-status lists M on that one file.

## 6. The checks owed
- `node --check` at H2: rc=0, on Node v24.18.1 (r-09-node-check.out).
- Cite check: w-04-verify-cites.log (63237 bytes) ends with the PASS line across 5364 files, then `rc=0` (verbatim), so exit code 0. It has 0 lines naming second-open (r-10-cites.out). That call's own rc=1 is from `grep -c` finding 0 matches, not from the log.
- CI: `gh pr checks 417` rc=8, meaning checks are pending (r-11-pr-checks.out). The PR's head is H2, it is a draft, and its base is main (r-12-pr-head.txt).

| Check | State |
|---|---|
| ported-notices (twice) | pass |
| every commit is signed off | pass |
| no profile path in the range | pass |
| typecheck · build · vitest · cargo test (twice) | running (pending) |
| tauri build (NSIS, build-only, no signing) (twice) | running (pending) |

Note, not a finding: the form lists the pull request's CI among its checks. The merge waits for the four running checks to pass at H2.

## 7. The PR body
Files: r-12-pr-body.txt, r-13-body.mjs into r-13-body.out, r-14-body-tail.out.
- The live body is 2297 bytes; pr-body.md is 2296 bytes. The first 2296 bytes are equal (cmp rc=0). The extra byte is the 0x0a newline that gh's `--jq` output adds. So the body equals pr-body.md.
- Finding 4's words (207 bytes) and finding 5's words (231 bytes), taken by script from reviewer-attempt-1.md, are both in the body byte for byte.
- No sentence is untrue at H2. I checked each one against H2:
  - the cause line's three parts;
  - nothing waits, retries or stops anything, and `rmSync` is unchanged;
  - every earlier line still prints byte for byte (20 of 20);
  - no product file changes;
  - 26 added and 4 removed, 30 against 40;
  - `node --check` 0 and the cite check 0;
  - commit a402f48d put in the reviewer's words for findings 1 to 3, copied by script (w-01-words.mjs extracts the texts and w-02-edit.mjs writes them);
  - finding 5's "three places" fits lib.mjs `attachSecondApp`: never answered, not two browsers, and `connectOverCDP`/`findAppPage`. B is left running in the last one.
- The three-part summary leaves out the "other code" and "not listed whole" outcomes, but it is a summary and claims nothing false.

## 8. The form's Amendment 1
- Its quote "or that B was never started" (marked verbatim) is in the Change line byte for byte (r-18-checks-and-form.out).
- It gives the new outcome as finding 1's words, by reference. H2's literal equals finding 1's `Suggested:` text byte for byte (item 1), so it matches H2. Nothing else of the form was judged.

## 9. Posture
- (a) docs/09: changes nothing. Only an e2e suite file changed.
- (b) Data-plane admission under ADR-019 and ADR-020: changes nothing.
- (c) What the page may call (the app's commands, `capabilities/`): changes nothing. No file under frontends/shell/src or src-tauri changed.

## 10. Findings
None new.

Attempt 1's findings:
- **1 ("never started" untrue): closed** by H2 line 121 and by finding 5's words in the PR body.
- **2 (a subfolder's read error reported as the folder's): closed** by H2 line 135.
- **3 ("running" claims the process is B): closed** by H2 lines 125 and 127.
- **4 (the PR body names the pid-only limit): closed** by the PR body, byte for byte.
- **5 (the PR body records the departure): closed** by the PR body, byte for byte.

## The worker's account (worker-correction-1-report.md)
Every claim I checked holds:
- the five sizes and hashes;
- one find per finding, enforced by `once` in w-01-words.mjs;
- +4/-4;
- 8 `console.` lines;
- the counts;
- w-03-checks.log `bad=0`;
- the hunks, which match round.diff.

The H2 commit message (r-17-commit-msg.txt, with the Signed-off-by and Co-Authored-By lines dropped) says nothing untrue.

## Files read
- Reference folder: SIZES.txt (through the hash script), reviewer-attempt-1.md, ruling-15-01.md, form.md, round.diff, pr-body.md, worker-correction-1-report.md. piece.diff and numstat.txt were compared by cmp and hash only.
- From D:/wt/eperm-cause: second-open.mjs at B, H1 and H2 (blobs through git show) and the worktree file; lib.mjs at H2 (`findAppPage`, `killTree`, `waitForCdpUp`, `cdpVersion`, `attachSecondApp`, `stopSession`).
- From the worker's folder: a w-* listing, w-01-words.mjs, w-01-words.log, w-02-edit.mjs, w-03-checks.log, and w-04-verify-cites.log (tail and a grep).
- My own r-01 to r-18 files in D:/wt-data/eperm-cause-g2-1215/rv.

## Paths needed and not given
None.

## Departures from this brief
- My second call began with a `cd` into the reference folder before running the hash script, which the brief forbids. It was harmless: the script itself used full paths.
- In r-15, the second grep (`cdpVersion`) printed to the terminal only, not to a file.
- I added read-only calls the brief did not name:
  - `gh pr view 417 --json headRefOid,isDraft,baseRefName` (r-12-pr-head.txt);
  - the H2 commit message (r-17);
  - a read of the worker's w-01/w-02 scripts (r-16).
- r-16-worker-scripts.out holds a listing with the local user name in its owner column. It is not quoted here.
- At the end of the first line I added the branch @ commit, as the reviewer definition's Round 25 rule requires.
- The Windows behaviour of `process.kill(pid, 0)` is stated from knowledge, not from any source read here, and is labelled so.

REPORT PATH: state/consults/gates/2026-12-15-e2e-second-open-eperm-cause-line-build-reviewer-attempt-2.md

No call was refused.
