N-1 SEAM TESTS AT a7c98ef4, REVIEWER: PASS; page observation red as predicted yes; page head green with the mark yes; kernel head green yes; page mutation as predicted yes; kernel mutation as predicted yes; comment clauses signed 8 of 8; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches (the kernel's `recovery` test target only, no product binary); findings 0, of which before the merge 0

Reviewed: cut/n1-recover-reply-lands-after-a-second-open-is-admitted @ a7c98ef47691361b3dd8bea0eb1c36406e321b23 (BASE 5c01a53a854f8ef67ce5b4e2501a333d5f6961e1; form and rulings read at MAIN f765ab6ea4e25deab4cef923741c2a6ce59644d3).

**Starting checks.** I ran each of these and each printed what the brief expects:
- `rev-parse HEAD` printed H.
- `status --porcelain` printed nothing.
- `ls-remote` printed H for the branch.
- `cat-file -t MAIN` printed commit.
- `df -m` at the start: D: 191318 MB free, C: 98818 MB free.

**Given files.** One node script named each file by its full path and checked its size and sha256 (rc=0):
- D:/wt-data/n1seam-g1-1216/ref/worker-report.md: 11395 bytes, sha256 b6336203bd1ef90cabe3d0d16712208f80541ea88fadb0d5298cbbb11998b593. MATCH.
- D:/wt-data/n1seam-g1-1216/ref/kmut.mjs: 2164 bytes, sha256 cacb912403e3c1d4e49f9c64d3e32828b5c079f26b4adfc0f0b2fe506b286113. MATCH.

## 1. The diff is the form's change
- **`git diff --numstat BASE...H` (rc=0):** 51 0 for frontends/shell/src/App.recover.test.tsx and 46 0 for kernel/tests/recovery.rs. That is two files and 97 changed lines, within the budget of 140.
- **The diff itself:** insertions only. Both hunks are appended at the end of their file: the page test after the last `it` of the describe block, the kernel test at the end of the file. No import line and no existing test changes.
- **`git show --stat H`:** kernel/tests/recovery.rs | 8 +++-----, 3 insertions and 5 deletions. Its two hunks:
  - @@ -1357,7 +1357,8 @@ splits the fn signature into `...normal_end(` and `) {`.
  - @@ -1389,8 +1390,5 @@ joins the four-line `assert!(... "removed at a normal end" ...)` into one line.
  - Both are inside the new test. Layout only, as ADV-2026-12-16-36 item 2 orders.
- **Test names, by Grep, each found once:**
  - The page test's `it("N-1: a Recover reply for a project's record that lands after a second open is admitted leaves that open's filter and style as they were and issues no query under the record's filter", { fails: true }, async () => {` matches the form's "Tests+mutation" name byte for byte.
  - The kernel test's `fn a_projects_record_recovered_then_its_open_closed_is_not_offered_at_a_reopen_in_the_run_and_is_removed_at_a_normal_end(` matches the form's name byte for byte.
- **Recorded mutations:**
  - The page comment's `RECORDED MUTATION: delete `onRecovered(null, outcome.recovery, entry.file);` from `RecoveryOffer`'s `recover`.` (Grep count 1) names §3's line.
  - The kernel doc says "Mutation: the `Record` not pushed to the recorder's state in `StepRecorder::push`" (paraphrase quoted from the comment). This is §3's statement, in the file's own "Mutation:" convention.

## 2. The tests are the form's §2
**Page test.** Its steps follow §2 in order:
1. `setResidencyArm("candidate")`.
2. `reopenedWith(null)`, `mount()`, the list pushed with `recordOf(PROJECT_RECORD)`, and a click on `.admission-open-project`.
3. The held `Promise<RecoverSessionResponse>`, with `release` kept by the test.
4. A click on `.recovery-recover`, then the precondition on `mocks.recovers`.
5. The inline reply for Q, with project …0b, ds_…03, sr_…03, `filterOf("zone = 'q'")`, clauses [] and the default style, on reopenedWith's pattern. Then the click.
6. The three preconditions, with §2's messages, then `styleBefore` and `requestsBefore`.
7. `release` inside `act`, with ds_…02, `opened: null` and the two steps, then `settle()`.
8. The five assertions, in §2's order, with §2's messages and values.

It uses only the file's existing harness and stubs: `mocks.*`, `mount`, `click`, `settle`, `texts`, `reopenedWith`'s shape, `filterOf`, `recordOf`, `PROJECT_RECORD`, `toStyleDocument`, `DEFAULT_STYLE_STATE`, `encodeHexF64` and `container`. All of them are defined or imported at BASE. The one message §2 leaves unworded is step 4's precondition: "the first project's Recover is held in flight". The worker discloses it, and it is true by construction.

**Kernel test.** Its steps follow §2.1 to §2.6 in order, with §2's messages. The close goes through `spatial_skp::v0::CloseDatasetRequest` by its full path, so the `use` block is unchanged. The helpers `site`, `saved`, `run`, `listed`, `Run.host`, `Run.recorder` and `SKP_VERSION` already exist.

**Amendment 1, point 3.** The doc comment says it in so many words. It "records what the kernel does today … which is the loss" (paraphrase of the comment; the elision is mine). It says it "asserts present behaviour and carries no expected-failure mark", and that "the fix's form decides what becomes of the record (ADV-2026-12-16-28 item 4) and reads this test again".

**Claims outside the form.** No message or comment claims something the form does not, and none claims anything on its "May not claim" list: no frequency, duration or performance, nothing on what the user is told, the Save, e2e or another OS.

## 3. The comments' accounts of the cause, at BASE
Page comment:
- **P1. Signed.** "the offer applies an `applied` reply whatever open is admitted by then". In RecoveryOffer.tsx `recover`, once `admitRecovered(...)` is awaited, `if (outcome.kind === "applied") onRecovered(null, outcome.recovery, entry.file);` runs with no check of the current open or of mount.
- **P2. Signed.** "`handleRecovered`'s null arm reads `admittedDatasetRef`". In App.tsx `handleRecovered`: `const resource = next === null ? admittedDatasetRef.current : next.dataset;`. `handleReopened` calls `handleAdmitted`, which writes `admittedDatasetRef.current = next.dataset` first, so the ref names Q by then.
- **P3. Signed.** It "applies its filter … to that open". `commit` writes `activeFilterRef` and the mark for `resource`, then dispatches `filter.apply` on `viewId`, which is the view `drawOrder[0]` that `handleReopened` used. My n-18 shows "Applied: zone = 'a'".
- **P4. Signed.** "and style". `styleTransitions(current, target)` is applied to the same `viewId`, and `lastCommittedStyle` becomes `target`. Evidence: the code, and w-05's uncommitted print line, which shows `"opacity":0.5`. My runs add no print line.
- **P5. Signed.** "and issues a query under the record's filter". `if (next === null && filtered && resource !== null && issue !== null) reportViewportOutcome(issue(null, null, activeFilterRef.current), resource)`. w-05's print shows one request under `zone = 'a'`.

Kernel doc:
- **K1. Signed.** The record is "not offered at the project's next reopen in this run". `StepRecorder::push` (recovery.rs) pushes a `Record` with `Holder::Project` into `state.records`. Neither recovery.rs nor session_history.rs removes records anywhere except in `end_session`; I grepped both for `records.retain` and `records.remove` with no hit. `StepRecorder::reopened` binds the new open when the record is held. `list_recoverable` skips any name in `held_names`. My n-21 is green.
- **K2. Signed.** "a normal end removes it". `end_session` takes all `state.records` and removes HISTORY, LOCATIONS and the folder.
- **K3. Signed as the ruling's reading.** "which is the loss". This is ADV-2026-12-16-28 item 1's second point, which Amendment 1 point 3 orders the comment to say. On its own the kernel test shows the record kept and then removed. That this is a loss of the user's recovery rests on the page side, which P1 to P5 cover.

## 4. The five runs (mine, each once, each in its own shared hold)
**Page observation.**
- `grep -c -F '{ fails: true }'` printed 1 (rc=0).
- `sed` removed `, { fails: true }` (rc=0); the diff was 1 line out and 1 line in.
- Run: n-18-page-observe.log, rc=1. Counts: "      Tests  1 failed | 14 passed (15)". Only the new test failed, and each other test passed.
- Failure line, verbatim: `AssertionError: the second open's filter is untouched by the late reply: expected [ 'Applied: zone = \'a\'' ] to deeply equal [ 'Applied: zone = \'q\'' ]`
- Restored by `git show H:… >` (rc=0). Porcelain empty.
- **As predicted.**

**Page head.**
- Run: n-19-page-head.log, rc=0.
- Counts line, verbatim: `      Tests  14 passed | 1 expected fail (15)`
- **As predicted.**

**Kernel head.**
- Run: n-21-kernel-head.log, rc=0. The new test shows "... ok".
- Counts line, verbatim, without the time clause: `test result: ok. 41 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out`
- **As predicted.**

**Page mutation.**
- `grep -c -F` on the line printed 1. `sed` deleted it (rc=0); numstat 0 1.
- Run: n-20-page-mutation.log, rc=1. Counts: "      Tests  10 failed | 5 passed (15)".
- The new test's message, verbatim: `Error: Expect test to fail` (with `   → Expect test to fail` on the × line).
- The others that failed:
  - recover_of_a_projects_record_applies_the_steps_to_the_open_and_records_none
  - a_refused_recovered_filter_of_a_projects_record_is_shown_and_stays_the_views_filter
  - a_projects_record_with_two_filter_steps_issues_one_query_under_the_last_and_its_refusal_stands
  - a_recovered_filter_issued_after_a_reopen_whose_saved_filter_was_refused_is_applied_and_not_called_saved_with_the_project
  - a_refused_recovered_filter_after_a_refused_reopen_is_shown_as_recovered_and_not_as_saved_with_the_project
  - a_tile_request_issued_under_a_recovered_filter_whose_look_was_refused_ends_the_not_applied_line
  - a_tile_stream_that_completes_with_no_batch_under_a_recovered_filter_ends_the_not_applied_line
  - tile_requests_that_are_all_refused_leave_the_not_applied_line_standing
  - a_tile_request_under_another_filter_object_or_for_a_dataset_no_longer_admitted_ends_nothing
- These are exactly the nine the report names.
- Restored (rc=0). Porcelain empty. `git diff --exit-code H -- frontends/shell/src/project/RecoveryOffer.tsx` rc=0.
- **As predicted.**

**Kernel mutation.**
- I read kmut.mjs whole first.
- `node …/kmut.mjs check …/recovery.rs` rc=0: "line ending: LF", "FIRST as a whole line: 1; as text: 1", "statement: lines 1212 to 1218, 7 lines".
- `apply` rc=0: "deleted 7 lines; the file now has 1573 lines split on its line ending". numstat 0 7.
- Run: n-22-kernel-mutation.log, rc=101. Counts: "test result: FAILED. 38 passed; 3 failed; …".
- Panic, verbatim: `thread 'a_projects_record_recovered_then_its_open_closed_is_not_offered_at_a_reopen_in_the_run_and_is_removed_at_a_normal_end' (61736) panicked at kernel\tests\recovery.rs:1388:5:` followed by `not offered at the project's next reopen in this run`.
- The others that failed: a_normal_end_after_recovery_clears_the_record and a_second_recover_of_a_record_this_run_holds_is_refused_as_unknown. These are exactly the two the report names.
- Restored (rc=0). Porcelain empty. `git diff --exit-code H -- kernel/src/recovery.rs` rc=0.
- **As predicted.**

The panic line number differs from the worker's: 1388 at H against the report's 1386. w-09 ran before the comment fill and the layout commit, which added lines above the assert. This does not bear on the evidence.

## 5. The comments' recorded texts
**Page comment's OBSERVED texts.** I checked them as whole lines by a node script (rc=0):
- The AssertionError text occurs once in w-05-observe.log and once in my n-18.
- `Error: Expect test to fail` occurs once in w-07-pagemut.log and once in my n-20.

**Kernel doc's observed line** ("the test FAILED at "…"; K-C13's and K-C21's tests failed with it"):
- It is not presented as a printed quotation; it reads as a paraphrase. The only quoted part is the assertion message, which matches the panic text byte for byte.
- It is true to w-09 and to my n-22: K-C13 is a_normal_end_after_recovery_clears_the_record and K-C21 is a_second_recover_of_a_record_this_run_holds_is_refused_as_unknown, by their doc ids in kernel/tests/recovery.rs.

**"mutation" within 500 characters** of each new test's start, measured by a node script: 241 characters before the page `it(` and 388 before the kernel `fn`.

## 6. The workers' runs
Each log ends with an `rc=` line written from the run:

| Log | rc | Result |
|---|---|---|
| w-14 (whole-shell vitest) | 0 | 141 files passed; 1767 passed, 2 expected fail |
| w-15 (tsc) | 0 | |
| w-19 (layout check) | 0 | both hunks inside 1349-1396; 97 total |
| w-21 (fmt) | 0 | the log holds only the rc line |
| w-23 (kernel recovery tests, at H) | 0 | 41 passed |
| w-24 (verify-cites) | 0 | PASS |
| w-25 (verify-mutation) | 0 | PASS, a check of names, which the report says in so many words |
| w-26 (verify-test-claims) | 0 | PASS |

- w-14 and w-15 ran at 1851cd0c. H changes only whitespace layout in kernel/tests/recovery.rs, which neither the shell's vitest nor tsc reads, so both stand.
- **Base check of §3:** the report states it with rc=0 but names no log. I confirmed that `merge-base BASE H` and `merge-base MAIN H` both print BASE, so the §3 diff is BASE against BASE and exits 0 by construction.

## 7. Main since BASE
- `git diff --name-only BASE MAIN --` over the seven §3 paths printed frontends/shell/src/App.tsx alone (rc=0).
- `git diff --stat BASE MAIN -- frontends/shell/src/App.recover.test.tsx kernel/tests/recovery.rs` printed nothing: neither file of the piece changed on main.
- The App.tsx diff, read whole, changes `ATTRIBUTES_NOT_HELD_TEXT`'s doc comment and its string only. It touches neither `handleRecovered`, `handleReopened` nor the offer. It bears on neither test, nor on the observation or either mutation.

## 8. The form's other lines
- **The piece carries none of the excluded items:** no product change, no KNOWN-LIMITATIONS item, no `handleRecovered` doc correction.
- **No out-of-scope paths:** `git diff --name-only BASE...H` over src-tauri, docs, protocol, state and governance printed nothing.
- **Claims:** neither the report nor a comment makes a claim the form forbids. The comments claim the observation and mutation runs on Windows, which the form allows.
- **The workers' departures bear on no evidence:**
  - the unworded precondition message;
  - the "+99" slip, corrected to 97 (I confirm 97);
  - the hold-line shape;
  - the background move of step 7;
  - the over-100-column doc line, which fmt does not flag and round 15 (d) allows.

## 9. Posture
Posture (a): changes nothing; docs/09 (security and privacy) covers nothing this piece touches, which is test code in two files.
Posture (b): changes nothing; no data-plane, consumer or wire code is in the diff (ADR-019 and ADR-020).
Posture (c): changes nothing; no app command and no file under capabilities/ is in the diff, and src-tauri is untouched.
Posture (d): reaches one integration binary, the spatial-kernel `recovery` Cargo test target, by one new test; it reaches no product binary, and the page test is vitest only.

## Commands run, with exit codes
- Starting checks: 0, 0, 0, 0. The size and hash script: 0.
- `git show` of the form at MAIN: 0. The three rulings at MAIN: 0 each.
- numstat, log and stat: 0. The diff and `show H`: 0.
- Base copies to rv/n-14 to n-17: 0 each.
- `grep -c -F` (mark): 1 match, rc 0. `grep -c -F` (line): 1 match, rc 0.
- `sed` mark removal: 0. n-18 run: 1. Restore: 0, with porcelain empty.
- n-19 run: 0.
- `sed` line deletion: 0. n-20 run: 1. Restore: 0, with porcelain empty and `diff --exit-code` 0.
- n-21 run: 0.
- kmut check: 0. kmut apply: 0. n-22 run: 101. A read-only kmut check after the apply: 3 (FIRST no longer present). Restore: 0, with porcelain empty and `diff --exit-code` 0.
- The comment-text script: 0. The "mutation"-distance script: 0.
- `diff BASE MAIN` and its names: 0. The ls-tree and name-only check: 0.
- `df -m` at the end: D: 191229 MB free, C: 98330 MB free.

**My files:**
- Logs and base copies: rv/n-14-base-RecoveryOffer.tsx, rv/n-15-base-App.tsx, rv/n-16-base-recovery.rs, rv/n-17-base-session_history.rs, rv/n-18-page-observe.log, rv/n-19-page-head.log, rv/n-20-page-mutation.log, rv/n-21-kernel-head.log, rv/n-22-kernel-mutation.log.
- Hold notes: rv/m-01-hold.txt to rv/m-05-hold.txt, each showing MACHINE_HOLD shared and then MACHINE_RELEASED.

All under D:/wt-data/n1seam-g1-1216/.

kmut.mjs as computed: 2164 bytes, sha256 cacb912403e3c1d4e49f9c64d3e32828b5c079f26b4adfc0f0b2fe506b286113.

## Findings
None. The page test's first sentence names the style and the query. My runs observe only the filter, which is where the test fails first. The style and query clauses rest on the code and on w-05's uncommitted print line, which the form's §3 orders for the report.

One thing outside the piece: K-C13's existing doc says that mutation "fails K-C3 as well" (paraphrase quoted). K-C3 is in kernel/tests/recovery_crash.rs, which neither the form's kernel command nor mine runs. So the K-C3 part of that comment was observed by no run here, and it does not bear on this gate.

## Files read
- The form at MAIN; the three rulings at MAIN.
- ref/worker-report.md and ref/kmut.mjs.
- From BASE: RecoveryOffer.tsx, App.tsx (`handleAdmitted`, `handleReopened`, `handleRecovered`), kernel/src/recovery.rs (`list_recoverable`, `recover_session`, `adopt_bound`, `bindable`, `push`) and kernel/src/session_history.rs (`Holder`, `Open`, `Record`, `State`, `reopened`, `end_session`).
- At H: App.recover.test.tsx (harness and the new test) and kernel/tests/recovery.rs (helpers, K-C13, K-C21, the new test).
- Grep hits in kernel/tests/recovery_crash.rs for K-C3.
- The App.tsx diff BASE to MAIN.
- Worker logs w-05, w-07, w-09, w-14, w-15, w-19, w-21, w-23, w-24 (tail), w-25, w-26 (tail), and grep hits in w-06, w-08, w-11 and w-12.

Paths I needed and was not given: none.

## Departures from the brief
- I ran one Grep over the w folder with a brace glob that names only the brief's listed w logs.
- After the kernel apply, I ran one extra read-only `kmut.mjs check` (rc=3, statement absent) in the restore call before restoring.
- In that same call I ran one stray `git show H:App.recover.test.tsx > /dev/null`, which wrote nothing.
- I wrote base copies of four product files into my rv folder for reading, as n-14 to n-17.

REPORT PATH: state/consults/gates/2026-12-16-n1-recover-reply-lands-after-a-second-open-is-admitted-build-reviewer.md
No call was refused.
