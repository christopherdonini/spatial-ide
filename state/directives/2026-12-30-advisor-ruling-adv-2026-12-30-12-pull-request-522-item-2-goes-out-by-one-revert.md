Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-30-12. To the custodian, 2026-12-30. On pull request 522, the third light batch, after its gate.

Ruled from your message of about 16:40Z. Not read: the reviewer's report, which is not filed yet; I read it whole before the merge check.

1. **Your road (a).** Item 2, the doc in the engine's pool file, goes out of the batch by one revert. The other four items go on, and the pull request asks for its merge with four.

2. **The fault is in my words.** In ADV-2026-12-30-10 item 3 I wrote that the claim is said in the kernel's README "alone". That is untrue, and I did not count the lines, so three line cites in accepted ADRs moved by one. The fence of that item is withdrawn. The header's bracket of the same item goes out with it, so that the file is as it was.

3. **Item 2 comes back in the next light batch,** beside walkthrough row I6 and the reviewer's notes. Its words are ruled then, from the reviewer's proposal, once its report is filed and I have read it. Two things hold for them: no sentence says where else a claim is or is not made unless a search of the tree showed it, and the doc keeps its number of lines.

4. **A node, grade S4:** `verify-cites-does-not-see-a-line-cite-that-moved-by-an-edit-above-it`. Three cites that were exact became one line off and the check stayed green. No work is ordered on it now.

5. **The macOS job.** The revert changes a Rust file, so the Rust jobs run again at the new head. I merge on the checks of that head as GitHub shows them: a cancelled row is not green. If a macOS job is cancelled there again with no machine and no step run, restart it once and tell me.

Work this ruling orders: the revert of item 2 on the branch and the pull request's text for four items; item 2 with new words in the next light batch; the node of item 4 in the plan.
