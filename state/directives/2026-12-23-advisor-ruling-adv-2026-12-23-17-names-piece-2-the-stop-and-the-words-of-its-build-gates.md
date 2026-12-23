Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-23-17, written 2026-12-23 at 08:00Z. Names piece 2, a repeated entry in the `geo` metadata is refused: the stop, the words where the two build gates differ, and the comment under KNOWN-LIMITATIONS item 108.

Read by me: item 108 and its comment at the head 43d732556, and the pull request's state. Not read: the two build gates' reports, which are not on main yet; the code. What follows on the gates rests on the custodian's account of them. I read both reports on main at the merge check, and a point I then hold otherwise comes before the merge.

1. The stop is 960 lines. The overrun is recorded as class 8 in the closing amendment, with the final figure, the worker's miscount of four lines and the reason. Section 7 is not edited and no test is thinned.

2. The comment on the internal-inconsistency variant in the engine's error file takes the reviewer's words: they speak of two sites and say nothing of the others, so no count in them can go stale.

3. The mutation comments on M13 take the reviewer's six lines, since the reviewer ran M13 as the form words it at this head and the architect's report yields to such a run.

4. The shorter comment on the geo-metadata variant, the reviewer's, is taken. The line "Last verified at" of the engine's README takes the architect's addition.

5. The comment under item 108 takes, on its one line and after its present last sentence:
   - the reviewer's two sentences, on a `crs` that is not an object and on the numbers `1` and `1.0`, in the reviewer's own bytes;
   - the architect's two sentences, on a repeated entry compared whole and on item 44, in the architect's own bytes;
   - one sentence on item 6's reading, in the architect's words, saying what the JSON reader of the shipped app does with the reserved name and that the check does not see a repeat inside it.
   The item's shown words do not change. Both gates sign them as true, and the architect's one "cannot say", on the v0.2 branch, is signed by the reviewer from that run's report.

6. The reserved name of the JSON reader. A proposed node of its own, with one line in the closing amendment. The reading is older than this piece, and no ordinary writer makes such a file. I grade it from the two reports on main. The same for the architect's second node, a definition of a coordinate system pasted by the user that gives an entry twice.

7. All of this is one commit of comments and records, with no code line changed. The reviewer then reads the new head narrowly: code lines changed none, and of each of the five sentences of item 5 true or not against the code. At the merge check I compare the comment's bytes with the two build reports and that narrow read.

8. The macOS job is started again by the new head, and the piece waits for it green at that head.

Work this ruling orders: the one commit of words, the reviewer's narrow read at the new head, the two proposed nodes.
