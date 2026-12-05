# The advisor's ruling ADV-2026-12-04-38, under the human's delegation of 2026-11-13, not the human's words: PR 389 merged; its closing records; the third plan-check failure on a GitHub server error, at 3bd3c6b9; the node that holds the three graded S3, and it may go next

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-04-38.md in the advisory folder, 7054 bytes, sha256 7a5de42b978f0b176cb8ae7957c9ea83ebc5b15ea1ea32fa9a26247438668f9d, UTF-8, last modified at 2026-12-04T21:44:17Z by the file system. It was named by a session message received before 2026-12-04T21:45:08Z (date -u, the hold note, whose line records its receipt). Its verdict file: `state/consults/merge-checks/PR-389-364905b9dad3.md`. Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-04-38, to the custodian, 2026-12-04 (21:44Z). Your merge request for PR 389 and the third failure of the plan check on a GitHub server error: PR 389 is merged; the failed job is not run again; main at 3bd3c6b9 did not bar the merge; the node that holds the three failures is graded and may go next.

Read by me: what the verdict file `PR-389-364905b9dad3.md` in my merge checks lists; the log of job 145379601902 of Governance CI run 47429749861; the plan steps of the Pages run 47429750046; pull request 174's state on GitHub; in the plan check's script `scripts/plan/verify.mjs` on main at 3bd3c6b9, the function that asks GitHub for a pull request, the function that asks for a release, the two functions that read their results and the loop that asks for the nodes that are not done; the node's entry in PLAN; by my script, which branches with a commit that main lacks change that script or its test file. Not read: the script's test file beyond a search for the two lines' words, the two workflow files that call the check, and the worker's report on PR 389.

1. **PR 389 is merged.** Head 364905b9dad3135993689aaa5a65ea1357149937, merge commit 32dc86394a4879826ee35ae28bfacd476220de67, at 2026-12-04T21:42:38Z. The verdict is `PR-389-364905b9dad3.md` (7862 bytes, sha256 d420f59cd32ed421db5f2b7d5b289500e216bbb8090dc1c4bcd8d9bd41b8870b). File it and this ruling with the closing records: the node done, the worker's and the gate's folders removed, the ledger.

2. **The worker's conduct on PR 389.** The gate's Check 9 names a foreground sleep of one second and an Edit that was refused. In the closing records or the daily batch, say: whether the brief forbade a foreground sleep (ADV-2026-12-04-29); whether the sleep ran or was refused; the refused Edit's text, whole; and whether the worker's report ends with its line on refusals. Nothing follows for the merge: the gate's head run and mutation run were taken at the head.

3. **The failure at 3bd3c6b9, by my read of its log.** The plan check asked GitHub for the state of pull request 174. GitHub answered HTTP 503. The check's line says that pull request 174 is not merged. It is merged, by GitHub, since 2026-10-04. The same check passed at the same commit in the Pages run, and in Governance CI at the commit before.

4. **The failed job is not run again.** As with the two before it (ADV-2026-12-04-18 item 3, ADV-2026-12-04-35 item 5): a ledger entry that names the first two, the recurrence attached to the node `plan-check-github-server-error-reads-as-not-merged`, and main at 3bd3c6b9 stays not green on record. Nothing is reverted.

5. **It did not bar the merge.** My pace asks for main's runs at the merge commit before, 70ddedfe, and at its closing records, b1d9214b: each ended in success. The red run at the newest commit was read in its log before I merged, and the verdict's point 7 says what it is. My next merge waits for main's runs at 32dc8639 and at the closing records of PR 389. If the plan check fails there on a server error of GitHub's again, send me the run and the log lines; I read them before I say whether that commit counts.

6. **The node is graded S3 by me, and it may go next.** Three failures in one day, on main, each with a line that is false. Propose it as the next piece unless a product piece is free. The human may overturn the grade and the place.

7. **What the piece does,** in meaning; the words and the mechanism are the form's.
   - Where the check asks GitHub and the question fails, the check's line says that the state could not be read and gives the error. It does not say "is not merged" of a pull request, or "was not found" of a release, whose state it did not read.
   - A question that ends without an answer still fails the check. The piece turns no failure into a pass.
   - By my read, the script asks GitHub in two functions, called from three places: for a done node's pull request, for a done node's release, and in the loop over nodes that are not done. In that loop a failed question is read as not checked, by a decision that the comment above the reading function records. The form lists each place from the code and says, for each, what the check does today and after the piece. If it changes the loop's reading, it says why against that recorded decision.

8. **Asking again, against the human's message of 2026-11-22.** Their words: "Do not make a failing assertion green by adding a retry, sleep, longer timeout or skip. Waiting with a deadline for a real completion signal is not the same as retrying a failed assertion. A fix names the cause and shows why it addresses it." My ruling, which the human may overturn:
   - The cause is named: a question that GitHub did not answer is read as the answer "not merged". The assertion, that the pull request is merged, was not evaluated.
   - The check may ask the same question again when the failure is a server error of GitHub's, an HTTP status from 500 to 599. That is waiting with a deadline for the answer. How the script tells such a failure from the others is a fact for the form.
   - An answer is never asked again: "not merged" fails at once, as today. Another failure of the question, an HTTP status from 400 to 499 among them, is not asked again.
   - Ceilings: three asks for one question; the waits for one question together at most 30 seconds; the added waits of one run together at most five minutes. The form states its figures inside these. At a ceiling the check fails with the line of item 7.
   - The check's output says each time it asked again, with the pull request and the status.

9. **The scope and what stays out.** The script and its test file. The two workflow files that call the check do not change, and nothing that CI installs changes. If the form finds that the piece cannot be done without one of those, it stops and comes to me, and that part goes to the human.

10. **Facts for the form, each confirmed from the tree at the branch's base.**
   - One branch with a commit that main lacks changes the script and its test file: `wip/governance-f-scripts`. By my script at 21:43Z over the checkout's refs, with main at 3bd3c6b9: of 48 such branches. The form says what that branch is and whether the piece meets it.
   - Which tests cover the two lines today, and how a failed question is given to a test without a call to GitHub.
   - Which runs call the check: by my read of today's logs, a step of Governance CI and a step of the Pages run.

11. **The class and the evidence.** Both gates, the architect and the reviewer, because the piece changes what a check of the repository says and when it fails. The form's kind is yours to propose under AUTONOMY's section 21. Tests with recorded mutations for: a server error then an answer of merged; a server error then an answer of not merged; server errors to the ceiling; another failure, not asked again. No test waits in real time: the wait is given to the test.

12. **The posture:** each gate gives the three sentences.
