Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-18. On the point the reviewer's build gate leaves for me on the node `kernel-approval-module-doc-quotations-of-docs-09-and-the-third-producer`: whether a source comment for the debug-only case of clause 4.3 is still owed. Yes, it is owed, in a piece of its own, and it does not hold this one. None of this is the human's words.

Read by me: `governance/AUTONOMY.md` §31 on main, where the human's item 2 of 2026-10-11 is reproduced; the form's reading on the debug-only case; the two lines of the architect's draft on clause 4.3; in the shell's commands file on main, the command `binding_publish_export_e2e_destination`, its `#[cfg(debug_assertions)]` line and the end of its doc comment; my own ADV-2026-12-16-49. Not read: the two build gate reports of the piece, its diff, the approval module.

1. **The comment is owed.** The rule is the human's, item 2c of their message of 2026-10-11: a case that needs a dev-only switch does not block, the author names it, and it is recorded in the source comment. The architect's draft said so at clause 4.3 and then added no such line. My ADV-2026-12-16-49 item 1 took the changes as drafted and did not see that. A ruling of mine does not set a rule of the human's aside, and that item did not mean to. Naming the case on the form and at each gate does not stand in for the comment.

2. **This piece is not held for it.** By the same rule the case does not block. The piece comes to my merge check as gated. Its pull request's body names the case and says that the comment follows in a piece of its own, under this ruling.

3. **The comment's piece,** on main, after this one has merged.
   - What it adds: a plain comment beside the sentence of change 4 in the approval module, which records the case. No line of the module's doc changes and no other file.
   - The words are the architect's, as the author of the sentence. Each clause is signed against the code by symbol. The draft comes to me before any commit (ADV-2026-11-27-10 item 2).
   - It says no more than the command's own doc comment in the shell already says of the case.
   - The five-line form and the reviewer. The reviewer signs each clause, says in so many words that no line of the module's doc changes, and gives the three posture sentences. If it does not say changes nothing three times, the piece stops and comes to me.
   - It takes a place only when no work for v0.2 and none of the S2 work can use it.

4. Nothing of this goes to `release/v0.2`.

Work this ruling orders: one new node for the comment's piece (item 3), which you add and name to me; one sentence in this piece's pull request body (item 2). The architect's draft of the comment when a place is free.
