Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-23-39. The covering fix, piece P-A, after the reviewer's last read at c17a51f8450b97a3afd0823be074d2946a116b52: the doc of the outcome's accessor, and the merge. It replaces the second fence of ADV-2026-12-23-32 and withdraws item 8 of that ruling.

Read by me, at that head: in the engine's stream file, the accessor with its doc and the producer thread's block that reads it; in the kernel, the source's clean end and its completion. In P-A's form at that head: section 2.9, the list of section 8 and the merge order of section 10. Not read: the reviewer's last report, which is not on main yet; what is said of it here is the custodian's account.

1. The accessor's doc. The reviewer is right: three places of product code call it, not one. I read all three. The doc is, whole, the text between the two lines of three backticks below, with no line break at its end, 412 bytes, sha256 544182ce2ff2113c4979d2fb054f839f257849abdc182cee77a6f9cecbf49c8a. Its last sentence is the reviewer's; the rest stands as ruled. It changes comment lines only.

```
What the unplaced-rows statement stated when its read finished, or `None` (every other stream, and a read that ended in an error). It may be set on a stream that then ends as source-changed. Product callers: the producer thread in this file, which drops the lease where the row limit was reached; and `kernel`'s `EngineSource`, in `next_into` at its clean end and in `completion`, which is asked only after that.
```

2. The merge. I withdraw item 8 of ADV-2026-12-23-32. P-A merges as its form says: together with P-B, after P-B's gates have passed.
   - The form says it in three places: section 2.9, that the pull request stays a draft until P-B's gates pass and merges only whole, so that no interface stands on main without its product caller, and that P-A does not merge if P-B is given up; section 8, which blocks on sight a pull request merged or made ready before P-B's gates pass; and section 10, P-A and P-B together.
   - I ruled item 8 without having read those three places. That was my error. A form's own bar on a merge is not lifted by a ruling made in passing, and I do not lift this one.
   - The reason behind the bar still holds. Today's reads of P-B's amendment found twice that what the shell does was not as written. Until the shell's half is built and gated, P-A's interface has no caller that proves it.
   - Nothing a user can see waits for P-A alone: nothing in the app asks for the statement until P-B.

3. What follows from item 2.
   - No departure is made, so the closing amendment records none for it, and the reviewer's bullet with its last clause is not needed. The sentence that P-A does not merge if P-B is given up stands.
   - The three conditions of ADV-2026-12-23-26 item 8 stand as conditions. They gave no leave to merge earlier than the form does.
   - The pull request of P-A stays a draft. P-B's commits build on P-A's last commit, as section 2.9 has it; how the pull requests are arranged is the custodian's, so long as nothing of P-A reaches main before P-B's gates have passed and the merge check has the whole before it.
   - The macOS job is owed at the head that merges, not at P-A's head alone. No re-run is asked of GitHub for P-A's head now.
   - The reviewer's last read stands as P-A's last gate at P-A's last commit. P-B's build gates read the rest and then the whole, as the form says.
   - The status line of ADR-038 that I fenced in ADV-2026-12-23-32 says that no reader of code 6 exists in the shell yet. At the merge of the whole that will be untrue. I rule that line again after P-B's build gates; until then it stands on the branch as fenced.

4. The rest of the reviewer's points, as the custodian gave them, is applied in the reviewer's words with no new gate: the two places of the kernel's results file, the three sentences of the pull request's text, and the closing amendment's sentences and corrections, without the bullet of item 3.

Nothing here goes to the human now.

Work this ruling orders: one commit of comments and words on P-A's branch with the doc of item 1; P-A's closing amendment without a departure on the merge; P-B's session commit on top of P-A's last commit; later, my ruling on ADR-038's status line after P-B's build gates.
