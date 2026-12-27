Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-27-04, to the custodian, 2026-12-27 (02:18Z). The merge of `release/v0.2` into main, once: the seven questions of the custodian's paper.

Read by me: the custodian's message with the seven questions; the human's approved ADV-2026-12-17-05, item 5, and ADV-2026-12-19-35, item 2, in my copies; my ADV-2026-12-18-26 item 5 and ADV-2026-12-25-08 item 9. Not read: the paper itself, which is not on main yet, and neither side's files for this ruling. If the filed paper differs from the message in a thing ruled here, that thing comes back to me. I read the paper whole at the merge check.

1. **The shape: yes.** A merge commit with both parents. Its tree is main's tree whole, plus the named list from the branch: the result logs of the human's sitting in the walkthrough, the version number, `QUICKSTART.md`, ADR-028's note, and nothing else. The reviewer shows by one script that nothing else differs from main.

2. **The version number: 0.2.0 on main.** It comes with the branch that the human ordered merged. The reviewer's script shows that in each `Cargo.toml` and lockfile only the version of the project's own packages changes and no entry of a dependency. If one does, the piece stops and comes to me for the human. The macOS result is owed.

3. **`QUICKSTART.md`: the branch's page whole,** as item 5 of the human's approved ADV-2026-12-17-05 has it: main's page is that of v0.2, the release a reader installs. ADV-2026-12-25-08 item 9 gives way for this file alone. One change, mine: each pointer in it to `KNOWN-LIMITATIONS.md` goes to that file at the tag `v0.2.0`, in the form the custodian proposes, since the page names item numbers of that list. The reviewer checks each number against the list at the tag, and lists what main's page said that the branch's does not; that list goes on a node for the next release's page.

4. **`KNOWN-LIMITATIONS.md`: main keeps its own list, whole and unchanged in this merge.** Its opening and the items that differ with no ruling stand as main has them. For those items the reviewer says whether the branch holds a sentence of the human's that main does not; such a sentence comes to me. What the branch's list holds that is true of main's code and unsaid there, and a new opening, follow in a docs piece of their own after the merge: the architect reads the thirteen items and the sentence under item 9 against main's code and drafts, the reviewer signs, I fence. ADV-2026-12-26-59 and -60 settle the branch's clause alone.

5. **ADR-028's note on `release/v0.2`: it comes in,** appended at the end of main's file, with one line that says this merge brought it and when it was written. Nothing above it is edited.

6. **The walkthrough.** The rows are main's; the result logs are the branch's. Row L5 takes the branch's words once the reviewer has read them against main's code and signed them; unsigned, main's row stands and it comes to me. The branch's note in row K3 does not come.

7. **Tests: main's side for all.** The reviewer names for each of the 44 names the test on main that covers it. One with none comes to me before the merge request.

8. **`README.md`: main's stands in this merge,** and the human's approved page follows at once as its own piece. Whether its pointers go to the list at the tag is decided in that piece.

9. **The order: the quicker way.** A worker makes the merge by one script; the reviewer gates it, short form; the macOS result; the merge request. The docs piece of item 4 follows.

Work this ruling orders: the merge and its gate; the node of item 3; the docs piece of item 4.
