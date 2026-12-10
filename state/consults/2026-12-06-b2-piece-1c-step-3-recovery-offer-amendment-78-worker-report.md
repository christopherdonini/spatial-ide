*The worker's report on PR 370's Amendment 78 (PLAN node `b2-piece-1c-step-3-recovery-offer`; the form `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md`, Amendment 78 items 1 to 4): AM 78 PUSHED, S-16 alone at `7534711175989f1d3733820a3a372d5be7d5c041` (red first) and the fix at `377173e7ed3e9a1adacd113b8f430f8847f6c076`, over `2088f08a5eb07b00b6d5b3648a88ef1dcf6c56e5`. Filed by the custodian from the worker-high agent's final message, received before 2026-12-06T11:34:18Z (date -u, the hold note), with the harness's two-space indent removed (9319 bytes, sha256 d62b9765131a7fbec336c3fe8bdab254233b6ee8e7ff5a4388911ee617a35304); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T11:29:13.765Z to 2026-12-06T11:33:44.113Z, the model claude-sonnet-5-5 only (72 records); tool_use items Bash 62, Read 12, Edit 10, SubagentHandback 1 as the script counts them over the records; the script lists 32 entries against the main checkout: 31 Bash calls whose working folder was the main checkout (via cwd), its brief having every git command name D:/wt/recov, and one in its report's text, which names the main checkout as off limits (via input.message). Its one departure, the file of S-13, was the custodian's error: the brief named the App recover test file for S-13, which lives in the RecoveryOffer test file; the worker added that file to the command, and the reviewer's narrow gate filed beside this finds that it changes nothing in what is proven. Checked by the custodian by git at this run: the parents run `377173e7ed3e9a1adacd113b8f430f8847f6c076` to `7534711175989f1d3733820a3a372d5be7d5c041` to `2088f08a5eb07b00b6d5b3648a88ef1dcf6c56e5`, and the numstat is 36 and 0 in the test file, then 5 and 3 in App.tsx. No call refused.*

---

AM 78: PUSHED 377173e7ed3e9a1adacd113b8f430f8847f6c076 ; red at 7534711175989f1d3733820a3a372d5be7d5c041

Two points to know before reading on. The Amendment 78 text I read is the one at c858b866 as exported; I took nothing else as a quotation. In step 4, S-13 does not live in App.recover.test.tsx. It is in src/project/RecoveryOffer.test.tsx, so I added that file to the command (details at step 4).

Preflight
- HEAD was 2088f08a5eb07b00b6d5b3648a88ef1dcf6c56e5 on branch cut/b2-piece-1c-step-3-recovery-offer, with an empty porcelain.
- ls-remote printed 2088f08a for that branch.
- D:/wt/recov already had c858b866, so I ran no fetch.
- I read `.claude/agents/worker.md` through D:/wt/recov, because the brief put C:/dev/spatial-ide off limits.

Step 1: disk
- `df -m /c /d` gave C: 49,228 MB free and D: 77,443 MB free. Both are above the floors.

Step 2: commit R (S-16, red first)
- **Export:** the form is exported to D:/wt-data/recov-am78/read/form-78.md (4,735 lines; Amendment 78 starts at line 4699).
- **Count before the commit:**
  - I ran D:/wt-data/recov-am74/r-01-count.sh unchanged, in `tree` mode. Output is in r-01-count-baseline.txt, r-02-count-baseline-head.txt and r-03-count-before-commit-R.txt.
  - Baseline matched the form's "Before": shell product 401, shell tests 592 (list) and 610 (larger).
  - With S-16 in the tree: shell product 401, shell tests 628 (list) and 646 (larger).
  - That is +36, inside +26 to +45. Both counts are inside the form's ranges (618 to 637 and 636 to 655).
- **Commit:**
  - Message file r-04-msg-R.txt; `git add` of App.recover.test.tsx only; `git commit -s -q -F`, exit 0.
  - Commit R is 7534711175989f1d3733820a3a372d5be7d5c041.
- **Red run:**
  - In hold m-01-hold.txt, I ran `npx vitest run src/App.recover.test.tsx -t "<S-16's name>"` in frontends/shell. Exit 1; log r-05-s16-red.log.
  - It failed at the count of requests (assertion lines verbatim):
    - `AssertionError: one request is made after Recover, not one for each filter step: expected [ …(2) ] to have a length of 1 but got 2`
    - `- Expected` / `+ Received` / `- 1` / `+ 2`
    - ` ❯ src/App.recover.test.tsx:328:86` (that line is the `toHaveLength(1)` assertion)
  - Summary line: `Tests  1 failed | 5 skipped (6)`.

Step 3: commit C (the fix)
- **Edit:** only frontends/shell/src/App.tsx; the doc comment of `handleRecovered` is unchanged.
- **Doc-comment check:** I checked its words against the new code and none is untrue. The "its query is issued through `issueQueryRef` and reported by `reportViewportOutcome`" and "a refused filter stands as the `viewport-refusal` condition" clauses still hold.
- **Count before the commit:** r-06-count-before-commit-C.txt. Shell product 403 (inside 401 to 413); shell tests 628 and 646 (unchanged).
- **Commit:** message file r-07-msg-C.txt, exit 0. Commit C is 377173e7ed3e9a1adacd113b8f430f8847f6c076.

Step 4: green at the head
- **Departure from the brief's command:**
  - The brief names `src/App.recover.test.tsx` for all four names, but S-13 (`an_empty_list_with_more_shows_the_footer`) is in `src/project/RecoveryOffer.test.tsx`.
  - Run against App.recover.test.tsx alone, S-13 would have matched no test.
  - I ran both files with `-t` set to the four names joined by `|`. This is the only change to the brief's command.
- **Four names:** hold m-02-hold.txt, exit 0, log r-08-four-green.log: `Test Files  2 passed (2)`, `Tests  4 passed | 13 skipped (17)`.
- **`npm test` in frontends/shell:**
  - Hold m-03-hold.txt, exit 0, log r-09-npm-test.log: `Test Files  134 passed (134)`, `Tests  1717 passed (1717)`.
  - Its pretest ran the shell's build, which includes the project's `generate:notice` script. That script printed "Blocking waiting for file lock on package cache", which is a cargo message. I ran no cargo myself.
  - The porcelain was empty afterwards.
- **`npm run typecheck`:** hold m-04-hold.txt, exit 0, log r-10-typecheck.log (`tsc --noEmit`, no errors).

Step 5: the mutation
- **Mutation:** the `issue` lookup and the `reportViewportOutcome(...)` call moved back inside the loop, with the `next === null && resource !== null && issue !== null` guard as before the fix (once per filter step). Applied alone to the head's working tree.
- **Run:** hold m-05-hold.txt, exit 1, log r-11-s16-mutation.log, head 377173e7ed3e9a1adacd113b8f430f8847f6c076. S-16 failed at the count of requests (verbatim):
  - `AssertionError: one request is made after Recover, not one for each filter step: expected [ …(2) ] to have a length of 1 but got 2`
  - `- Expected` / `+ Received` / `- 1` / `+ 2`
  - ` ❯ src/App.recover.test.tsx:328:86`
- **Revert:** `git -C D:/wt/recov checkout -- frontends/shell/src/App.tsx`. The porcelain was empty afterwards.

Step 6: the checks by script (all free)
- **Numstat:** `git diff --numstat 2088f08a… HEAD` shows only the two files (r-12-numstat.txt):
  - `36 0 frontends/shell/src/App.recover.test.tsx`
  - `5 3 frontends/shell/src/App.tsx`
- **Amendment 77's New line:**
  - I took it by script from its fence in the exported form (r-14-new-line.txt, 382 bytes without the final newline).
  - Its sha256 is 3c17f628fd2a21e3edaada6963c8d81ebf4254f5548dd2c98b0cef523de8f8a1, which matches the form's hash.
  - It stands exactly once in App.tsx at the head, and the string "Not covered" is not in the diff.
- **Counts at the head** (`r-01-count.sh HEAD`, r-13-count-head.txt): see the table below.
- **Paths:** nothing under state/, governance/, site/ or docs/ is in the diff (the grep for those paths found nothing).

Step 7: push
- `git -C D:/wt/recov push -q origin HEAD:cut/b2-piece-1c-step-3-recovery-offer` ran alone, with no output.
- It was a fast-forward from 2088f08a.
- ls-remote then printed 377173e7ed3e9a1adacd113b8f430f8847f6c076 for the branch.
- The porcelain is empty.
- All three branch commits I checked carry a Signed-off-by line, added by `-s`.

S-16
- **Name:** `a_projects_record_with_two_filter_steps_issues_one_query_under_the_last_and_its_refusal_stands`. It is in frontends/shell/src/App.recover.test.tsx, after S-15, with the `// RECORDED MUTATION for S-16:` line above it in the form of S-14's and S-15's.
- **Setup:**
  - It calls `setResidencyArm("candidate")` inside the test and goes through the stand-in `startCandidateArmSession` of Amendment 76 item 2.
  - The record has two `filter.apply` steps, `zone = 'a'` then `zone = 'b'`.
  - `mocks.reissueReply` is set to throw `SkpCallError` with code `skp.filter_unknown_column`, as S-15 does.
- **Counting after Recover:** after the open click, `const before = mocks.requests.length` is read. After the Recover click, `const after = mocks.requests.slice(before)`.
- **Assertions, in order:**
  1. `after` has length 1.
  2. `after[0]` equals `{dialect: "duckdb-expr/0", predicate: "zone = 'b'"}`.
  3. `.canvas-refusal .admission-refusal-code` text is `skp.filter_unknown_column`.
- **No existing test changed:** the diff is 36 added lines in that file and no deletions.

The fix's shape, by symbol (`handleRecovered`, App.tsx)
- A `let filtered = false` is set before the loop over `recovery.steps`. Each `filter.apply` step is still committed in order (`commit`, which sets `activeFilterRef.current` and dispatches `filter.apply`), and sets `filtered = true`.
- After the loop, `const issue = issueQueryRef.current`. The guard is `next === null && filtered && resource !== null && issue !== null`, and the call is `reportViewportOutcome(issue(null, null, activeFilterRef.current), resource)`.
- The query is issued once, under the last filter. A record with no `filter.apply` step issues none. The `next !== null` arm is unchanged. The inline comment now says "issued here once, after the last filter step".

Shell groups (figure; range from item 4's table)

| Group | Figure | At 2088f08a | At commit R | At commit C | At head 377173e7 | Range |
|---|---|---|---|---|---|---|
| shell product | 528 | 401 | 401 | 403 | 403 | 401 to 413 |
| shell tests, §2.11's list | 550 | 592 | 628 | 628 | 628 | 618 to 637 |
| shell tests, larger count | 550 | 610 | 646 | 646 | 646 | 636 to 655 |

- No count is above the top of its range.
- The other groups at the head are unchanged: kernel product 1636 (4 files) and 1634 (3 files), kernel tests 1495, protocol 331.

Files read, with the part read
- D:/wt-data/recov-am78/read/form-78.md (the form's export at c858b866):
  - Amendment 78 whole.
  - Amendment 74 item 6 (the five ceilings and the table).
  - Amendment 74 items 7 to 12, as they came up in the same read.
  - Amendment 76 whole.
  - Amendment 77 whole.
  - The S-13 text near the form's line 4440.
- D:/wt-data/recov-am74/r-01-count.sh, whole. I ran it and did not change it.
- D:/wt/recov/.claude/agents/worker.md, whole.
- D:/wt/recov/frontends/shell/src/App.recover.test.tsx, whole.
- D:/wt/recov/frontends/shell/src/App.tsx, the region of `handleRecovered` (about lines 1255 to 1345), and again around lines 1296 to 1310.
- My own logs under D:/wt-data/recov-am78.

REPORT PATH: state/consults/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-78-worker-report.md

No call was refused. Two Edit calls (to App.tsx) returned "File has not been read yet" because my earlier partial Read did not count. I re-read the lines and the edits then went through, so nothing was refused by a hook.
