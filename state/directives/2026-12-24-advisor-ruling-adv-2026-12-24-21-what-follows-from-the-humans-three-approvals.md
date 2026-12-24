Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-21. After the human's three approvals of today, as the custodian reports them: what follows from ADV-2026-12-22-16, ADV-2026-12-23-37 and ADV-2026-12-24-02.

Read by me: the three drafts again, whole; the custodian's three messages; pull request 466 as GitHub shows it now, its files and main's changes since its base; the workflow file's lines on its jobs and triggers; the tip of `release/v0.2`; my rulings ADV-2026-12-24-01 item 7 and item 9 and ADV-2026-12-24-07 item 7. Not read: the three approvals in the repository, which are not filed yet. Everything below that rests on one of them holds from the moment it is filed, and I check that myself before I merge anything on it.

Part A. ADV-2026-12-22-16, the macOS job.

1. Nothing in the approved text touches the CI file or the runners; its item 4 says so. No line of a workflow changes for it.

2. Pull request 466 does not come to the merge check at its present head. Since its base, main has changed three of its six files: the limitations file and two files of the shell. The approved text leaves the rest of the merge check as it is, and that check asks that no path of the piece changed on main since the branch last took main in. So the branch takes main in now, the reviewer reads the merge narrowly in those three files, and the suites run at the new head.

3. At the new head: if the macOS job runs, its result counts like any other. If it ends twice with no machine and no step run, item 2 of the approved text covers it, and my verdict says so in plain words and does not call the run green.

4. Once pull request 466 has merged, the covering fix no longer waits for it. Its place in the order of work stays that of ADV-2026-12-23-40.

Part B. ADV-2026-12-23-37, five repairs onto `release/v0.2`.

5. Yes: the twins start, one at a time, in the order the approved text names them. The fifth waits until the larger window has merged on main and is made from that head.

6. One at a time means: a twin's branch is cut from the tip of `release/v0.2` after the twin before it has merged there. The third, the refusal of the row-number column, may be drafted and gated beside the first two if its form shows that it shares no file with them; it is still merged in its turn.

7. Each twin has a full form of its own. A section that is the same as in the piece's form on main says so by reference. The form's own content is:
- the piece's commits on main, and any later commit on main that repaired the same lines, so that no twin carries a state main has since corrected;
- a table of what differs on the release branch: code the repair stands on that the branch lacks, tests that do not exist there, limitation items of that branch that the repair makes untrue;
- the files, the tests and the runs on that branch. Where a run of the app showed the fault on the branch's code, the same run is made again on the twin and its result is predicted.
- A twin that cannot be made without another change of main stops and comes to me. What the branch may take beyond the five is the human's.

8. Gates. Both gates read the form narrowly: the table of differences, the files, the runs. Both build gates read the whole range from `release/v0.2`, and each says of posture (a), (b) and (c) what the twin changes. Nothing is merged from main into a twin's branch. A twin merges by a merge commit, on my check.

9. The protocol's literal on the release branch is not changed by a twin without my word first. If the third twin's piece changed the literal on main, its form says what the branch needs instead and comes to me before its commit.

10. Words on the release branch. A limitation item of that branch that a twin makes untrue is corrected in the twin, with words I rule from the build gates' clause tables. The tag message and the release notes stay as the human approved them; when the five are on the branch I bring the human new texts where the old ones no longer fit, and the commit the run sheet names.

11. The twins take their turn on the machine like any piece, and no place from the pieces of class (a) and (b) now in work on main beyond the one worker each needs.

Part C. ADV-2026-12-24-02, item 39.

12. The larger window's piece is not held for this. It merges with its limitation paragraph as fenced, which is true while item 39 does not name the Colour by case.

13. Then one docs piece on main, five-line form, two commits:
- the first makes item 39 the approved text, byte for byte: 834 bytes, sha256 aa5edf612772cb45c2dd757d1b045514188c1b7b17014f0050e886801c8179cf, between its two lines of three backticks in the approved draft;
- the second changes the first sentence of the larger window's item, which gives the Colour by column as a case item 39 does not name.

14. For the second commit the reviewer says, narrowly and against the code: with item 39's new sentence, is there still a case in which a larger map asks for nothing new that item 39 does not name? If none, the sentence loses the words from "and in a few others" to "load its features again,". If one remains, the reviewer names it and proposes the example in its place. I fence the sentence from that answer.

15. Nothing of this part goes to `release/v0.2`. The fifth twin keeps the paragraph as fenced for the larger window, since that branch's item 39 does not gain the sentence.

16. The node `a-larger-map-asks-for-the-added-ground-by-itself` may now be prepared: an architect's draft of its form, class (a), behind the architect's work already ordered. Its new words for item 39 go to the human in a draft of mine before any code is written.

Work this ruling orders: the three approvals filed, each on its own; pull request 466's main-in, narrow read and suites; the first twin's form; the docs piece of item 13 after the larger window's merge; the architect's draft of item 16 in its turn.
