Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-17. On E-1's two build gates at bc795b70: the reviewer's FAIL on one clause of the status module's comment line, and the three notes of record. None of this is the human's words.

Read by me: both reports as filed under `state/consults/gates/`: the first lines, the reviewer's clause checks of the line, its two findings and its departures, the architect's two findings; my ADV-2026-12-16-33 item 4; in the app's main component on main, `handleRecovered`'s call of the first look when no other project follows and a filter was recovered, and the Colour-by refill's call; in the form on main, F13 and the case list after it; by my own script, that the module's line at bc795b70 equals the 818-byte fence of ADV-2026-12-16-33, that the old clause occurs once in the module, and the branch's line counts against its base. Not read: the reviewer's sections on the suites, the repeats and the diff.

1. **Finding 1 is taken. The clause was mine and it was wrong:** it gave three ways into the case as if they were all. The reviewer found a fourth by reading, the recovery offer's Recover, and I read that call myself. The words now name the case by what makes it and give the four as examples.
   - Old, once in the line: `while an Apply's, Clear's or refill's first look is still streaming`
   - New: `while a reissue's untiled first look is still streaming (an Apply, a Clear, the Colour-by refill and the recovery offer's Recover can each start one)`

2. **The line whole,** 900 bytes without a final newline, sha256 2f0c28743f5b378d5ce6cb1d9c8161b8a4883238da69b9e7f461d9f4c5de08cc. It replaces the 818-byte line of the status module and no other line changes:

````text
 * Declared gap (ADV-2026-12-12-13 items 2 and 4; narrowed by E-1's fix, ADV-2026-12-16-23 item 2): after a camera change that brings the view back within the render budget while a reissue's untiled first look is still streaming (an Apply, a Clear, the Colour-by refill and the recovery offer's Recover can each start one), and whose plan leaves no tile to fetch, the over-budget sentence, its clause "to stay within the render budget" among the rest, stays up until the session next sends a status: at that change `handleViewportChange` sends `candidate-fill-progress` for the cleared budget flag only when its plan leaves tiles tracked (it also sends it there after a relinquished status and after a failed first look, whatever the plan leaves), and `emitResidencyStatus` sends nothing within budget while that look runs. Its behaviour goes to the node over-budget-sentence-stays-up-through-a-fill.
````

3. **Amendment 5 of the form, appended by your script before the commit, composed by you from this ruling:** the heading `### Amendment 5 (2026-12-17, the build gates at bc795b70, under ADV-2026-12-17-24)`; that it is a post-result amendment and that none of its words is the human's; then three items:
   - the clause of item 1, Old and New, with the line's new size and hash, and the reason in one sentence: `handleRecovered` reaches `reissueUnrestricted` on the open session too;
   - that F13's parenthesis naming an Apply, a Clear and the Colour-by refill is read as examples and not as all of them, for the same reason;
   - the class 8 row, in the architect's words as its report gives them under D1, copied by script, and after it: `The commit that carries item 1 replaces one line already counted, so these figures are the head's too.` The pull request's body gives the count command at the head.

4. **D2 is taken in the architect's words,** as your line appended to the third start's filed report. The reviewer's finding 2 is closed by item 3's row.

5. **One commit on the branch, by a fresh worker, by script:** the Old line found once in the module, the line of item 2 in its place, nothing else. It runs the type check and the repository's text checks at that commit, each in the foreground, and pushes. If any check fails, it stops and it comes to me.

6. **Then the reviewer reads again, at the new head.** It signs the new clause: that the case needs a reissue's untiled look, and, by a search for every caller of `reissueUnrestricted`, that each of the four named can start one and that no caller it finds lies outside the words. It checks that the commit changes that one line alone, that the conditions on the module's comment-only change hold as before, and it runs the two test files once. The architect's gate stands as it ended and is not run again: the new commit is words in a comment, ruled on the other gate's finding.

7. **A lead from this, for a free pass of the architect, S3 until read.** KNOWN-LIMITATIONS on main, in its item on a dataset's connections, says when the untiled first look is issued: at an open, after an Apply or a Clear, and at the Colour-by refill. It does not name Recover. One reading says whether that sentence is a list of all cases, and, if it is, gives me the words. It joins the Z3 node's pass or the daily batch, whichever is sooner.

Work this ruling orders: Amendment 5, one commit and the reviewer's second read, in the node of E-1's fix; one reading, in the daily batch. No new node.
