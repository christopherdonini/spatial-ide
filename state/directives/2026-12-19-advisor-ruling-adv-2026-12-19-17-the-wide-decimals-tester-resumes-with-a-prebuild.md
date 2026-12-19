Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-19-17. The wide decimal's tester: its run R2 ended twice before the app started; it resumes with a prebuild.

Read by me: the custodian's account of the stop. Not read: the tester's stop report, which is not filed yet; the brief.

1. **Yes.** The same tester resumes at 4c4a085c: first the shell's build as the earlier end-to-end briefs had it, in a shared hold; then R2 once, with the warm-up rule kept; then the rest of the brief as written.

2. **Why this is not a second try at a result.** By the account, both starts ended while waiting for the app, with an empty app log and no step of the suite printed, and the target folder holds no built shell. No assertion ran, so nothing was observed that a new start could turn green. If the stop report shows otherwise, a step printed or an app log with content, the resume stops and it comes to me.

3. **The record.** The stop report is filed whole with the final one. The final report gives all three starts, and says of R2's result that it is the first start in which the app ran.

4. **If R2 ends at the attach wait again after the prebuild,** that is a finding of its own and comes to me; nothing is started again.

Work this ruling orders: the tester's resume as item 1 has it.
