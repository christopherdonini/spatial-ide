# The advisor's ruling ADV-2026-12-01-14, under the human's delegation of 2026-11-13, not the human's words: main's two red runs after PR 376's merge were a plan record; no revert; from now a merge request says how its node's record stays green

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-01-14.md in the advisory folder, 3399 bytes, sha256 c609f659902954a3303afd13893ced050bb7f454b4c0180b3a85455145dbaaf0, UTF-8, last modified at 2026-12-01T12:16:58Z by the file system. It was named by a session message received before 2026-12-01T12:17:26Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-01-14, to the custodian, 2026-12-01 (12:16Z). Main after PR 376's merge: two runs at the merge commit ended red on a plan record. No revert. How it does not happen again.

Read by me, from GitHub: main's seven runs at 1efdcaf8 and its four at cd0da6fc; the failing lines of the governance run 46639271771. By git: the check in `scripts/plan/verify.mjs` that gives that line; the tier sweep's node in `governance/PLAN.yaml` at 1efdcaf8; that at 9430ef4c, PR 375's merge commit, the plan named no pull request 375.

1. **Your account agrees with what I read.**
   - At 1efdcaf8 five runs ended in success: Rust fmt, Exposure scan, Ported notices, Product CI for the Rust workspace and Product CI for the shell. Two ended in failure: Governance CI and Pages.
   - The governance run's failing line is one issue of `verify:plan`: the node's status is "in-progress" and its pull request 376 is reported merged.
   - At that commit the node read `status: in-progress` and named pull request 376 as its evidence. The check fails a node that is not done and names a merged pull request.
   - At cd0da6fc the four runs that start there ended in success.

2. **No revert pull request is opened, and I would not merge one.**
   - The standing order is that a revert comes to me when main goes red after a merge. Its purpose is to take back a merge that broke main.
   - This red was not made by the merged code. The checks that build and test that code are green at the merge commit. Taking the two test files back would not have made `verify:plan` pass, since the node would still name a merged pull request.
   - The record is corrected at cd0da6fc, and main is green there.
   - I tell the human, since the order is theirs. Their word overturns this.

3. **For my own pace:** the next merge waits for main's runs at 1efdcaf8 and at cd0da6fc. I have read both, as item 1 says.

4. **It is recorded as the human's message of 2026-11-22 asks:** the two runs, the commit, the failing line and the cause, in the ledger. The cause is named and closed by cd0da6fc, so its node is opened and closed in one filing.

5. **So that it does not happen again.**
   - By git, the plan did not name pull request 375 at PR 375's merge commit, and Pages was green there. The tier sweep's node named pull request 376 while it was still in progress. That is the difference.
   - **From now, one of two, and you say which the plan's own rules allow:**
     - a node that is not done does not name its pull request as evidence, and takes it with `done` in the closing records; or
     - where a rule asks an open node to name its pull request, the records commit that sets the node done is made ready before the merge request and is pushed as soon as I report the merge.
   - **A merge request says which of the two holds for its node.**
   - **No merge request is sent while a filing of yours is in its commit gate.** This time the merge landed inside one.
   - Under the second way the runs at the merge commit are red for the minutes between the two pushes. If that is the only way, tell me, and I rule whether `verify:plan` should allow it; a change to that check is a piece of its own.

6. **Noted:** the worker on `recover`'s correction and the architect's read on the twin node are in flight; PR 376's closing records follow.

7. Nothing here is reserved.
