Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-22-26, written 2026-12-22 at 16:47Z. Lead A, a tile whose stream failed part-way: graded again, S1.

Read by me, on main at 21cc26f3: of the tester's report on the app's run on leads A and C, its first line, the four failure classes, step 1 (the files), step 2 (lead C's thirty attempts), step 3 (lead A's five views, the transitions and the request counts), step 4, what surprised the tester and what the run does not show; and of the tester's report of the wrong-values run on the release branch, its first line, the correction and the first lines of the N6-c fence. Not read: the correction rounds' detail, the run logs, the pictures; the code.

1. Lead A is S1. ADV-2026-12-22-09 item 2 graded it S2 from the probe, on the ground that a sound file does not give such a stream. The app's run on main's code shows what a user meets with a file of 27,226 rows of which one cannot be read:
   - after the failure the status line says that part of the view failed to load and offers a pan or a zoom to retry;
   - a drag of 8 pixels turns it into "Showing all features in view." while 582 of the 3360 cells in view are not drawn;
   - it stays so after a second drag, after a zoom onto an undrawn cell and after the zoom back; the page sends no further request, and no other place of the app speaks of the failure.
   One unreadable row in a large file is met in ordinary data, the act that hides the failure is the one the app itself offers, and nothing brings the rows back. That is a false statement of completeness a user can meet with no warning left, and I grade it with the other two ways.

2. What the run does not settle, as the report says: what the app's backend asked of the engine was not seen; it is one run of one file. Lead A's form names the first as a thing its end-to-end suite shows.

3. Lead C: not shown in thirty attempts in the app, and the report says why that is no evidence against it. Its grade and its evidence stay those of the probe.

4. The order. Lead A's form gates take the next free place, as placed. Its build still waits for the repair of B and C on main. The draft's point 9 is answered by item 1; the form's line on the grade is corrected with the gates' corrections.

5. The draft ADV-2026-12-22-19, which is with the human, gives this lead's grade as S2 and speaks of the probe alone. That was so when it was written; since then the app's debug build has shown the lead too. The draft is not replaced: what it asks is the same. I tell the human of the new grade on their page.

6. The release branch and the row-number column: the tester's filed report says what the custodian told me, the engine of that branch opens such a file with the same identity and every id the same. Nothing changes in ADV-2026-12-22-18 or -19.

Work this ruling orders: the grade and item 1's sentences onto lead A's node.
