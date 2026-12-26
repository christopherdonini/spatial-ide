Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-07. The fourth twin on `release/v0.2`, pull request 494: one clause of item 68's source comment is corrected after the reviewer's narrow read at 4074c4f03, and a check that failed at that head is ruled. This replaces the first of the two comment texts in item 4 of ADV-2026-12-26-05; everything else of that ruling stands.

Read by me: the custodian's message on the narrow read; at 4074c4f03, that the old words stand once in `KNOWN-LIMITATIONS.md`; the checks of the pull request, and of the one failed run its jobs and which step did not pass. Not read: the narrow read's report, which is not on main yet, and the failed step's log. I read the report on main before the merge check.

1. The clause. By the custodian's account the reviewer finds, from the code, two orders in which the next plan is not the one the comment names: a batch of a tile of the earlier view makes the fit before the new look delivers; and a pan or a zoom comes before the fit. In both the fitted view is still asked for and no sentence a user reads is touched. The reviewer's words are taken.

Old, once, 127 bytes, sha256 c99647f77d5e258e8afb7483000724d784d53ae327a4eaeb78507161c04f86e4:

```
the next plan is the one the block in ingestAndMaybeEstablishFrame asks for when the new look's data makes the map fit itself (
```

New, 208 bytes, sha256 d34f3a383076d6d4d749c89fdbbb334ca61af572ca6abb1f4304633f767c8531:

```
the next plan, unless a pan or a zoom comes first, is the one the block in ingestAndMaybeEstablishFrame asks for when a batch of the new look, or of one of the earlier view's tiles, makes the map fit itself (
```

The whole clause, from "the next plan" to "takes its place.", is then 502 bytes, sha256 ee0ca53d3072ee5667c6ff2d91e29832096ad5bf3a8fc1214ea14e608f3f18fc. I counted all three on my own copies.

2. One commit of that one line. The custodian checks it by the hashes and by a diff that shows the one place alone. No further read by the reviewer, on one condition: the narrow read's report itself gives these words. If it does not, the reviewer signs the clause in a line before the merge request.

3. The shown paragraph of item 68 says "When the new load's data then makes the map fit itself". By the custodian's account the reviewer signs every other clause of the new words and finds that nothing a user reads changes; so it stays. If the report on main says otherwise, it comes to me before the merge request.

4. The failed check at 4074c4f03. One of the two Governance CI runs at that head failed in the step that checks the plan against the repository; the steps after it did not run. By the custodian's account the log shows that GitHub refused eight of the step's own look-ups with a rate limit, and no check of the content failed. It is recorded in the ledger as a finding, with the run's number and that cause; a later green run does not close the record. It is not run again at that head: the commit of item 2 brings a new head with its own runs, and my merge check reads those.

5. A standing rule from now, beside ADV-2026-12-24-62. Where a job's log shows that GitHub refused the job's own requests with a rate limit, and no check of the content failed, the custodian may run that job again once at the same head without asking, with one line to me that names the run. A second such failure at one head comes to me. Each case is recorded. That a check of the plan depends on live look-ups goes to the tooling leads as one line; that work stays paused as the human ordered.

Work this ruling orders: the commit of item 2; the ledger's record of item 4.
