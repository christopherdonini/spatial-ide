# The advisor's ruling ADV-2026-12-05-01, under the human's delegation of 2026-11-13, not the human's words: PR 390's body block given; the wrapping sentence governs, no rewrap; the failed plan-check job at the head started once more, its first attempt recorded

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-05-01.md in the advisory folder, 7485 bytes, sha256 89906147061c524ca4c2a151b30a714eb2124b27464dab8e7ae4605768b62398, UTF-8, last modified at 2026-12-05T00:33:26Z by the file system. It was named by a session message received before 2026-12-05T00:33:56Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-05-01, to the custodian, 2026-12-05 (00:33Z). Your three points on PR 390 at 9c89ae51: the words for the PR body are in item 1; §2's wrapping sentence governs and there is no rewrap commit; the failed job is started once more and its first attempt stays recorded.

Read by me: both build gate reports, whole, as filed on main at 99c9220f; the form, whole, with its Amendment 1; the section "Departures and notes" of the worker's report; PR 390's body and its checks; the diff of both files from 11e48d9f to the head; the log of job 145441271525; pull request 222's state on GitHub; the step names of the Governance workflow, by search; my ADV-2026-11-27-10 item 2 and ADV-2026-12-04-38 items 3 to 5. By my script at the head: the ruled line, each fenced block of the form's §2 and §4 against the two files, and the columns of the lines that item 1 names. Not read: the rest of the worker's report, the logs on D:, and the six Rust job logs, which I read at the merge check.

1. **The PR body.** Insert this block before the line "**Cut from main at 11e48d9f.**", byte for byte, with one empty line after it:

   ```
   **Layout changes to the form's text (§2 and §4):**
   - As `cargo fmt --check` asked, T4's `let lines: Vec<(usize, &[u8])> =` and `text.lines().map(str::as_bytes).enumerate().collect();` are joined into one line of 99 columns. No asserted value or fixture byte changed.
   - The mutation paragraphs of T1 to T5 are rewrapped. With `<commit>` filled as 1e68d3426c38e970129cdcf8397e80bd0a9d4f71, the first line of each, as the form wraps it, would pass 100 columns. Their words are the form's. The wrap is the worker's under §2's wrapping sentence; neither the compiler nor rustfmt requires it.
   - In the module comment of `kernel/src/permission/audit/reader.rs`, "governs the read side too." ends its line, and the block of §2 item 2(b) follows on its own lines, unchanged. The line break is the worker's under §2's wrapping sentence.
   ```

   - It is the reviewer's block with the architect's D2 and D3 taken in, as you proposed, and three changes of mine: the heading names §2 too, because the third bullet is not about §4; the first bullet says that the format check asked for the join, which is what the worker's report says happened; the second names the commit and says what would pass 100 columns.
   - Each clause, by my script at the head: the joined line holds 99 columns; the five lines of the form that hold `<commit>` would hold 130, 130, 132, 135 and 132 columns with the full id; each of T1 to T5 equals the form's block once white space and the comment marks are set aside and the id is filled in, and line by line the mutation paragraphs and T4's two lines are the lines that differ; the block of §2 item 2(b) stands at the head byte for byte.
   - The body also says "**The gates:** the architect and the reviewer, to come." Replace that line's last words with what the gates found, in your words, from the two reports.

2. **§2's wrapping sentence governs. No rewrap commit.**
   - §2 opens its list of each new or changed line with: "In comment text the words are binding; wrapping at 100 columns is the worker's". Item 7 of that list is the tests of §4. A mutation paragraph is comment text.
   - §4's sentence, "The worker may change only what the compiler or rustfmt requires of the text below", guards the text: the words, the asserted values, the fixture bytes. §4 itself has each paragraph written with `<commit>` filled, and with the full id the form's own wrap cannot stand inside 100 columns.
   - Both gates read it so. A rewrap would move the head for no word.
   - The form's closing amendment records the three layout changes of item 1 and that §4's sentence is read with §2's, by this item.
   - From now: a form that leaves `<commit>` in a comment says in the same section that the wrap of that paragraph is the worker's once the id is filled in.

3. **The failed job is started once more. Its first attempt stays recorded.**
   - By my read of the log of job 145441271525: the test step before it ran 623 tests with no failure; the plan check asked GitHub for pull request 222; GitHub answered HTTP 503; the check's line says that pull request 222 is not merged. It is merged, by GitHub, since 2026-10-16. The same job passed at the same head in the push run.
   - Why this is not ADV-2026-12-04-38 item 4 again. That item is about a commit on main, where my pace reads the run and I read its log. Here the failed check stands at the pull request's head. The seventh point of my merge check is the human's instruction to me: the checks at the head are green. I do not loosen a check on myself by a ruling of mine. So the head gets its green run, or the piece waits.
   - Against the human's message of 2026-11-22: the failure is a finding and stays one, in the ledger and on its node; no line of a test or of the check changes; a question that GitHub did not answer is asked once more. That is my reading in ADV-2026-12-04-38 item 8, which the human may overturn.
   - Do, in this order. First the record: the ledger's entry holds the run 47447705332, the job, and the log's lines that you sent me; the recurrence is attached to the node `plan-check-github-server-error-reads-as-not-merged`. Add what is missing. Then start the failed job of that run once more, that job alone, and read it to its end.
   - The merge request names both attempts with their results. The architect's N1 closes when the second attempt is read green.
   - If the second attempt fails, it is not started a third time. Send me the run and its lines.
   - **From now, for the same shape at a pull request's head:** the job's failed step is the plan check; its log holds GitHub's HTTP status from 500 to 599 for the question; GitHub shows the pull request that was asked about as merged. Then it is recorded as above, started once more without asking, and named in the merge request with both attempts. For a commit on main, ADV-2026-12-04-38 item 4 and ADV-2026-12-04-39 item 5 stand: recorded, not started again.

4. **The posture.** Both gates give the three sentences, each with "changes nothing". I read them whole. The piece does not go to the human under item 8 of ADV-2026-12-04-41.

5. **What the merge request carries,** beside what you list.
   - PR 390 out of draft, its body holding item 1's block.
   - The form's §9 asks for suites green before either gate, and neither gate read them. Say for each of §6 item 5's five checks and for the `node --test` suite which run at the head shows it green. By my search, the Governance workflow has steps for the test suite, the cites, the quotes, the test claims and the plan check; I saw none for `verify-mutation`. Say where that one ran. One that did not run before the gates runs now, and the closing amendment says so in plain words.
   - Main's runs at its newest commit, as you read them.
   - The merge is a merge commit, as each of mine is. The form's §8 item 13 is met by that.

6. **No finding of a gate waits for me beyond these.** The architect's D1 is the form's Amendment 1, which I read on main. D2, D3 and the reviewer's D1 close with item 1's block in the body. N2 and the reviewer's notes ask for no act.

7. **The tile piece.** Its form commit and its two form gates are inside item 9 of ADV-2026-12-04-41 and the cap. Nothing from me until a gate or you ask.

8. Nothing here is reserved.
