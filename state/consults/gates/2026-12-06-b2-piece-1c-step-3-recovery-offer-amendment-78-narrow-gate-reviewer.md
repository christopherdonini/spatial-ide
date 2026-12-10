*The reviewer's narrow gate on PR 370's Amendment 78 (node:b2-piece-1c-step-3-recovery-offer@narrow-gate-reviewer, attempt 4 of the reviewer in the gate log), as Amendment 78 item 5 asks: PASS WITH NOTES at `377173e7ed3e9a1adacd113b8f430f8847f6c076`, with no words-only correction; its notes 1 and 2 are leads. Its runs, each in its own shared hold, logs in D:/wt-data/recov-am78-rv: S-16 red at `7534711175989f1d3733820a3a372d5be7d5c041` at the count of requests, the four rows S-13 to S-16 green at the head, the recorded mutation red at the same assertion, K-C49 and K-C50 green in the D: target, the typecheck green. Filed by the custodian from the agent's final message, received before 2026-12-06T11:50:55Z (date -u, the hold note), with the harness's two-space indent removed (11174 bytes, sha256 52396d5976c90ac48623ad6429ce513e08d53ac15d352c0caef4e1d2f9040845); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T11:46:41.392Z to 2026-12-06T11:50:17.708Z, the model claude-opus-5-5 only (71 records); tool_use items Bash 74, Read 10, SubagentHandback 1 as the script counts them over the records; the script lists 37 entries against the main checkout, all Bash calls whose working folder was the main checkout (via cwd); its brief had every git command name D:/wt/recov. No call refused.*

---

PASS WITH NOTES: cut/b2-piece-1c-step-3-recovery-offer @ 377173e7ed3e9a1adacd113b8f430f8847f6c076

*The reviewer's narrow gate of PR 370 on Amendment 78 (form exported at main c858b866). Runs in D:/wt/recov, each heavy run in its own shared hold. Logs and holds are in D:/wt-data/recov-am78-rv.*

## 0. Preconditions (free checks)
- Disk at start: C: 49,126 MB free, D: 77,442 MB free. At end: C: 49,068 MB, D: 77,442 MB. Both stayed above their floors.
- The checkout was at HEAD 377173e7, on branch `cut/b2-piece-1c-step-3-recovery-offer`, with an empty porcelain. It was the same at the end.
- The commits:
  - R = 75347111 has parent 2088f08a and touches only `frontends/shell/src/App.recover.test.tsx` (+36).
  - C = 377173e7 has parent R and touches only `frontends/shell/src/App.tsx` (+5 −3).
- I recomputed `git diff 2088f08a 377173e7` as v-01-diff-recomputed.patch. It is byte-identical (cmp) to the custodian's c-diff-2088f08a-377173e7.patch.

## 1. The runs

| # | command (after the hold's `&&`) | hold | exit | log |
|---|---|---|---|---|
| 1 | detached at R: `timeout 1500 npx vitest run src/App.recover.test.tsx -t "a_projects_record_with_two_filter_steps_issues_one_query_under_the_last_and_its_refusal_stands"` | m-02-hold.txt | 1 | v-02-s16-red-at-R.log |
| 2 | at C: `timeout 1500 npx vitest run src/project/RecoveryOffer.test.tsx src/App.recover.test.tsx -t "an_empty_list_with_more_shows_the_footer\|recover_of_a_projects_record_applies_the_steps_to_the_open_and_records_none\|a_refused_recovered_filter_of_a_projects_record_is_shown_and_stays_the_views_filter\|a_projects_record_with_two_filter_steps_issues_one_query_under_the_last_and_its_refusal_stands"`. The `\|` is a plain `\|` in the command; it is escaped here only for the table. | m-03-hold.txt | 0 | v-03-four-green-at-C.log |
| 3 | at C, mutated: the same command as run 1 | m-08-hold.txt | 1 | v-08-s16-mutation-at-C.log |
| 4 | in D:/wt/recov: `CARGO_TARGET_DIR=D:/wt-targets/recov timeout 1500 cargo test -p spatial-kernel --lib --test recovery_crash -- a_projects_record_whose_data_moved_is_offered_as_found_at_the_reopen_that_relinked_it the_records_locations_writer_refuses_a_path_over_the_stores_bound` | m-10-hold.txt | 0 | v-10-kernel-rows.log |
| 5 | in frontends/shell: `timeout 1500 npm run typecheck` | m-11-hold.txt | 0 | v-11-typecheck.log |

Every hold was granted without a wait and released. Each hold file holds exactly one MACHINE_HOLD line and one MACHINE_RELEASED line.

**Run 1 (S-16 red at R).** It fails at the count of requests, as item 3 expects. Verbatim, ANSI codes stripped:
```
AssertionError: one request is made after Recover, not one for each filter step: expected [ …(2) ] to have a length of 1 but got 2
- 1
+ 2
```
- Vitest's location line points at S-16's first `expect`, line 328, column 86 of the test file.
- `Tests  1 failed | 5 skipped (6)`.
- Start at 12:47:30 local, which is 11:47:30Z.
- After the run I returned to the branch: HEAD was 377173e7 and the porcelain was empty.

**Run 2 (four rows green at C).** Verbatim: `Test Files  2 passed (2)` / `Tests  4 passed | 13 skipped (17)`.
- Each of the four `-t` names occurs exactly once across the two files (grep). So the 4 that passed are S-13, S-14, S-15 and S-16.
- The log shows no unhandled error.

**Run 3 (the mutation at C).** The mutation was one anchored `node -e` command on `src/App.tsx`. Each of its two anchors had to occur exactly once, and each did. It:
- inserts `{ const issueM = issueQueryRef.current; if (next === null && resource !== null && issueM !== null) reportViewportOutcome(issueM(null, null, activeFilterRef.current), resource); }` after `filtered = true;` inside the loop;
- removes the post-loop `if (next === null && filtered && …) reportViewportOutcome(…)` line.

This is the query issued inside the loop again, once for each `filter.apply` step, as S-16's RECORDED MUTATION line says. The applied diff is v-07-mutation.diff.

The run fails at the count of requests. Verbatim:
```
AssertionError: one request is made after Recover, not one for each filter step: expected [ …(2) ] to have a length of 1 but got 2
- 1
+ 2
```
It is at the same assertion as run 1. `Tests  1 failed | 5 skipped (6)`.

The revert:
- by `git checkout -- frontends/shell/src/App.tsx`;
- sha256 before and after are both 4b2269dc37d53a788b776cb2d381f9d1843584c818b8fec6be44c55f2c0cb2a1 (v-06, v-09);
- the porcelain is empty and HEAD is 377173e7.

**Run 4 (K-C49 and K-C50 at C).** I used the target folder and command of my Amendment 76 round report's G1. The folder D:/wt-targets/recov exists. Verbatim:
- `test session_history::tests::the_records_locations_writer_refuses_a_path_over_the_stores_bound ... ok` / `test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 202 filtered out; finished in 0.00s`
- `test a_projects_record_whose_data_moved_is_offered_as_found_at_the_reopen_that_relinked_it ... ok` / `test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.22s`

Cargo recompiled `spatial-kernel` in the D: target: `Finished … in 23.43s`. No build ran on C:. See note 3.

**Run 5 (typecheck).**
- The pretypecheck built the viewer and generated the NOTICE. Both outputs are in the worktree on D:.
- Then `tsc --noEmit` ran. The log has 0 `error TS` lines, and the exit was 0.
- The porcelain was empty afterwards.

## 2. Amendment 78 item 1 against the code at C (`handleRecovered`, `frontends/shell/src/App.tsx`)
- **Filters committed in order for `next === null`:** holds. The `for (const step of recovery.steps)` loop still calls `commit(step.params.filter)` for each `filter.apply` step, in order. `commit` sets `activeFilterRef.current` and dispatches the view's `filter.apply` transition. The only change in the loop is `filtered = true`.
- **One query after the last `filter.apply` step, under the view's filter, reported by `reportViewportOutcome`:** holds.
  - After the loop, `issueQueryRef.current` is read once.
  - `if (next === null && filtered && resource !== null && issue !== null) reportViewportOutcome(issue(null, null, activeFilterRef.current), resource)` runs once.
  - At that point `activeFilterRef.current` holds the last step's filter.
  - The query still precedes the style transitions, as before.
  - Runs 1 to 3 show this behaviourally: one request, under `zone = 'b'`.
- **None without a filter step:** holds by code. `filtered` stays false, so the guard fails. Before the fix the loop body never ran, so the behaviour is unchanged. No test pins this (note 1).
- **The `next !== null` arm unchanged:** holds.
  - That arm's commits per step are untouched.
  - The query guard still requires `next === null`.
  - Moving the read of `issueQueryRef.current` out of the loop has no effect.
  - `filtered` is set but read only under `next === null`.
- **Doc comment unchanged and still true:** holds.
  - The diff touches no line of the JSDoc above `handleRecovered`.
  - Read against the code at C, each clause still holds: the filter becomes the view's active filter; the query goes through `issueQueryRef` and is reported by `reportViewportOutcome`; a refused filter stands as `viewport-refusal` (S-16's third assertion).
  - The three Not-covered cases are untouched by the change: the in-flight open, the first look clearing the refusal, and the baseline throttle. `resource` is still read from `admittedDatasetRef` at call time, and the baseline issue path is unchanged.
  - The new code comment ("issued here once, after the last filter step") is true.

## 3. Item 2
S-16 (`a_projects_record_with_two_filter_steps_issues_one_query_under_the_last_and_its_refusal_stands`):
- sets the candidate arm inside the test (`setResidencyArm("candidate")`), as S-15 does;
- goes through Amendment 76's stand-in, whose `reissueUnrestricted` pushes to `mocks.requests` and returns `mocks.reissueReply`;
- recovers a project's record (`opened: null`) with two `filter.apply` steps, `zone = 'a'` then `zone = 'b'`;
- asserts exactly one request after Recover, that the request is `zone = 'b'`, and that `.canvas-refusal .admission-refusal-code` shows `skp.filter_unknown_column` when that request is refused.

This is what item 2 describes. It carries its RECORDED MUTATION line, as item 2 asks.

By the diff, no standing test changed. The test-file hunk is pure addition after S-15's closing lines, and no line of the file was removed or altered.

## 4. Item 4: the counts
I ran `bash D:/wt-data/recov-am74/r-01-count.sh HEAD` unchanged (v-04); HEAD = 377173e7.

| group | at C | range (item 4) | result |
|---|---|---|---|
| shell product | 403 | 401 to 413 | within (+2 against Before 401) |
| shell tests, §2.11's list | 628 | 618 to 637 | within (+36) |
| shell tests, larger count | 646 | 636 to 655 | within (+36) |

- The other groups did not move. The same script at d8bde50c (v-05) gives the same figures: kernel product 1636 (4-file) and 1634 (3-file), kernel tests 1495, protocol 331.
- Before, at d8bde50c: shell product 401, shell tests 592 and 610. These match item 4's "Before".

## 5. The worker's departure (adding `src/project/RecoveryOffer.test.tsx` to the green command)
It changes nothing in what is proven. S-13 lives only in that file, so without it the `-t` filter could not reach S-13. My Amendment 76 round gate's G2 used the same two-file form. The four names are unique, and the count of 4 passed matches the four rows.

## 6. Posture
- **(a) docs/09: changes nothing.** The change adds no network access, grant, credential path, export, publish or data-to-AI path. It only reduces how many times an existing local query is issued.
- **(b) ADR-019 and ADR-020: changes nothing.** No data-plane or streaming file is touched. The query goes through the same `issueQueryRef` binding of each arm, now once per Recover rather than once per filter step.
- **(c) The app's commands and capabilities (page calls): changes nothing.** No src-tauri or capabilities file is touched and no command or wire field is added. The page makes the same reissue call, and fewer of them for a record with several filter steps.

## 7. Verdict: PASS WITH NOTES
No Correctness or Evidence finding, and no Documentation finding.

1. Item 1's third clause (a record with no `filter.apply` step issues no query) rests on the code read alone (the `filtered` guard). No test pins it, before or after this change. This is a lead only.
2. S-16 does not assert that the view's active filter after two steps is `zone = 'b'` (`.filter-active`). Item 2 does not ask for it; its second assertion pins the request's filter. This is a lead only.
3. Run 4 recompiled `spatial-kernel` (23.43 s) in the D: target. No kernel source differs between d8bde50c and C: the diff from d8bde50c to C touches only the two shell files. So this is a cargo freshness rebuild, not a code change, and the two rows ran against the same kernel code as the round gate.
4. Shell product moved +2 against item 4's estimate of +3. It is inside the range set before the count; the range was not moved.

REPORT PATH: state/consults/gates/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-78-narrow-gate-reviewer.md

No call was refused.
