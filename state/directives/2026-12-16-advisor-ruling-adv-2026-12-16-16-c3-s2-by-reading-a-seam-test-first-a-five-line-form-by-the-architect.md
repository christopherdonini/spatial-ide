Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-16. On the architect's reading of C-3, its grade and its place. None of this is the human's words.

Read by me: the reading as filed under `state/consults/`, whole. Not read: the shell's code; the status-line form's paragraph that declares C-3. Every fact of the code below is by the reading, and the reading ran nothing.

1. **The reading is taken, and C-3 is no longer a lead.** It is a fault by reading, not yet observed: the budget check counts a batch's rows before the rows the map already holds are dropped. So a batch of mostly held rows can let tiles go, be trimmed and raise the over-budget flag while the distinct data fits.

2. **Its grade is S2, by reading.** Three things carry the grade:
   - where a trim cut only held rows, the status line says that parts of the view are not drawn while every row is drawn;
   - a tile marked partial then holds the flag, and the fill queue, through later camera changes;
   - by the reading, ordinary use reaches it: a file of 10,000 rows or fewer with more than a million vertices is its plain example.
   The grade is read again on the seam test's outcome.

3. **First a seam test, as for E-1.** A five-line form drafted by the architect, and the reviewer alone.
   - The case is the reading's plain example: the first look holds every row, and a covering tile's batch of held rows alone passes the limit as the check counts it.
   - The test asserts what should hold when the distinct data fits: no tile is let go, the batch is not marked trimmed, the tile is not marked partial, and the session sends no over-budget status. The form says which of these it asserts at the ingest's level and which at the session's.
   - It is predicted red on main and is marked as an expected failure in the way E-1's test is. The mutation is the form's to propose.
   - The form says which of the reading's cases it leaves out (2b, 2c, and the two of row 34), and the fix's form records them.
   - Red as predicted: I place the fix's full form. Green: the work stops before any commit of the test, and the reading goes back to the architect with the run.

4. **Row 34 stays inside this node.** A trim that falls only outside the view raises the flag by the same check. The fix's form says whether it carries that case or leaves it as a piece of its own. It gets no grade of its own now.

5. **For the fix's form, recorded in the node now:** the reading's notes 2 and 4. Its note 1, the code's own comment that calls the order a minor inefficiency, is corrected in the fix's piece and not before.

6. **The status-line form's paragraph that declares C-3.** The five-line form's draft says in one line whether that paragraph is still true in the light of the reading. If it is not, its words come to me, and the status-line form takes one appended amendment.

7. **`release/v0.2`.** The draft says, by reading `origin/release/v0.2`, whether that branch holds the same order. Nothing of this goes into that branch: what v0.2 contains is the human's, and I bring it to them.

8. **Place.** The architect drafts E-1's fix first, then this five-line form. The seam test runs when a place is free and displaces nothing at its gates. The covering piece does not wait for it, as ADV-2026-12-16-14 item 5 has it.

Work this ruling orders: the seam test's five-line form and its piece, in the node `c3-budget-check-on-a-batch-before-its-duplicates-are-dropped`; the node's record takes items 2, 4 and 5. No new node. The fix's form is ordered when the outcome is in.
