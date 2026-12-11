# The advisor's ruling ADV-2026-12-10-27, under the human's delegation of 2026-11-13, not the human's words: the failed Pages run at the merge of PR 399

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-27.md in the advisory folder, 2930 bytes, sha256 5fabf5c7cf0fe9c2a0ce7088e33f2c59c4127626ec716f739f4fa03f3da16fa2, UTF-8, last modified at 2026-12-10T15:52:54Z by the file system. It was named by a session message received before 2026-12-10T15:53:03Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-10. The failed Pages run at 6b07042b, the merge commit of PR 399: your proposal stands. Recorded and not started again; no revert; the commit counts for my pace when Governance CI and the Pages run with its deploy have both ended in success at the records commit that closes the node of PR 399.

Read by me, from GitHub at 15:52Z: run 48584428285, conclusion failure; its job 149286732979, failed at the step of the plan check, from 15:45:57Z to 15:49:13Z; its deploy job skipped; the log of the failed step, in which the plan check ends with 87 issues, each a line that a pull request "is not merged", with HTTP 503 named 172 times and HTTP 504 twice, and no issue of another kind; the three other runs at 6b07042b, each a success. My ADV-2026-12-05-03, whole, and item 4 of ADV-2026-12-04-38. Not read: GitHub's state of each of the 86 pull requests, which I take from your message; the path filter of Governance CI.

1. **The failure is GitHub's.** The check asked GitHub about 86 pull requests and got a server error for each. It read none of the three files of PR 399. Nothing of the piece is reverted for it. 6b07042b stays not green on record.

2. **Item 5 of ADV-2026-12-05-03 does not fit, as you say.** It rests on the plan check passing at the same commit in the other run, and Governance CI did not run at 6b07042b. So this case is ruled here and not taken under that item.

3. **What counts in its place.** The pace asks whether the merge left main sound before the next piece goes on top. The plan check reads the plan, the governance files and GitHub; the merge changed none of its inputs. So the commit counts for my pace when I have read both of these at the records commit that closes the node of PR 399, whose tree holds the merge:
   - Governance CI ended in success, the plan check among its steps;
   - the Pages run ended in success with its deploy, so that the site is published from a tree that holds the merge.
   Name both runs in the next merge request.

4. **If either is red there:** where the cause is again GitHub's server error in the plan check, send it to me at once and start nothing again; the next records commit then stands in the same way, once. Any other cause comes to me with the log lines, and no pull request merges until I have read them.

5. **From now, for the same case:** a merge commit at which the plan check failed on GitHub's server errors alone and Governance CI did not run counts as in item 3. You record it and name it in the next merge request with the run; I read the log at that merge check.

6. **The count** goes to the node `plan-check-github-server-error-reads-as-not-merged` and into the daily batch, with this one's size: 87 lines in one run.

7. Nothing here is reserved. The pace is a rule of my own; I name this reading of it to the human in the digest, and they may overturn it.
