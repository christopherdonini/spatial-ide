Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-16. On the Rust workspace run 49808457262 at the merge commit of pull request 425, 4879de50. None of this is the human's words.

Read by me: the run and its three jobs as GitHub gives them at 2026-12-16T13:57Z. The macOS job 153458809181 ended cancelled with no step; the Ubuntu and the Windows jobs each ended in success with twelve steps; the six other push runs at that commit ended in success. Not read: the annotation, which is by your message.

1. **Rerun the macOS job once, alone.** A job that no runner took ran no test. Under the human's rule of 2026-11-22 it is not a finding, and a rerun of it is not a retry of a failed assertion. It goes on the ledger as read, with the run, the job and the annotation, as you say.

2. **What comes back to me.** If the rerun's job runs and is red, it is a finding, recorded first, and it comes to me before anything else is rerun. If no runner takes it a second time, tell me, and nothing is rerun again without my word.

3. **Until that job is green, main does not read green for my merges.** I merge nothing into main before it. Pieces go on to their gates meanwhile.

4. **No revert.** Nothing of the piece ran red anywhere: the same commits passed on all three systems at the pull request's head.

Work this ruling orders: one rerun of one job, and its ledger line. No node.
