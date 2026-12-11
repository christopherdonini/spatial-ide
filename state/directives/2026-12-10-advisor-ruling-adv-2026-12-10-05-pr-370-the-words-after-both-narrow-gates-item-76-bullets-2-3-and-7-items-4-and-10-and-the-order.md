# The advisor's ruling ADV-2026-12-10-05, under the human's delegation of 2026-11-13, not the human's words: PR 370's words after both narrow gates (bullets 2, 3 and 7 of KNOWN-LIMITATIONS item 76, one sentence each of items 4 and 10, the comments, row AI7) and the order after them

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-05.md in the advisory folder, 6496 bytes, sha256 9638f0256ea3029b24273d6685460a631b6b3e66251efa673fcd60066cd2c43d, UTF-8, last modified at 2026-12-10T02:59:49Z by the file system. It was named by a session message received before 2026-12-10T03:00:09Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-10-05. PR 370, the recovery offer: the words after both narrow gates (rows 1049 and 1050), the custodian's Q1 to Q5. It changes bullets 2, 3 and 7 of KNOWN-LIMITATIONS item 76 as ADV-2026-12-10-01 and ADV-2026-12-10-03 gave them, and one sentence each of items 4 and 10. The words below are the advisor's, not the human's.

Read by me: both reports, whole (the architect's at 093668a5, FAIL on Evidence; the reviewer's at fa063c1c, FAIL on words alone); item 76 at fa063c1c; the two sentences of items 4 and 10 with their paragraphs; `adopt_new` in the kernel's recovery.rs at fa063c1c; `adopt_project` and `reopened` in session_history.rs at 5c1ad536. Not read: the tests the gates name (K-C19, K-C20, K-C26, K-7); `changeClauses`; item 3 beyond its title; the comments of items 4, 10, 70 and 76.

**Item 76**

1. **Bullet 2 (the architect's W-5 and the custodian's Q4).** The whole bullet becomes:

````text
    - At a start, a session that never saved whose data file cannot be found can only be discarded, and no re-link is offered. One whose file is found is listed with Recover, and Recover is refused if the file cannot then be opened. That is always so for a file that was opened by row position because its id column cannot serve (item 3): Recover does not offer that choice, so those changes can only be discarded. The changes of a session that had saved a project are offered when that project has been opened, on the data that open found, also when the file was chosen where it is now, as item 73 says.
````

   - The string `NOT_FOUND_TEXT` stays as it is.
   - That the row-position case is refused at a start rests on reading; neither gate found a test for it. The closing amendment says so. Whether Recover should offer the choice there is a lead for the batch.

2. **Bullet 3 (Q1: the architect's W-3, the reviewer's findings 1 and 2).** The three cases are taken; the words are mine, in place of both gates' and of the custodian's joined bullet. The whole bullet becomes:

````text
    - A project that was opened in a later run of the app and then changed counts as a session that never saved, as long as the project is not saved in that run. It also counts as one after a save there, while the project's earlier offer is unanswered or another window of the app holds its history (item 70). Its changes are offered at a start, under the data file's name. Recover there opens the data file and not the project, and brings back only the changes made after the project was opened. A filter or a style value that the project file holds and that was not changed after the open does not come with them; a filter that was changed comes back whole, with any condition of the project's filter it still held. The project file is not changed. Once changes offered when the project was opened have been recovered there, the project no longer counts as such a session: later changes in that run are kept with the recovered ones, a start does not list them after a crash, and they are offered when the project is next opened.
````

3. **Bullet 7, its first condition (Q2): the reviewer's sentence.**
   - Old: `while another window of the app holds a saved project's session history made from the same data at the same place,`
   - New: `while another window of the app holds the session history of the project that session had open, or of a copy of that project, with the data at the same place,`

4. **Item 76's comment.**
   - For bullet 3, the two gates' words joined. Old: `(give such an open a record of its own, an unsaved- one);` New: `(give such an open a record of its own, an unsaved- one), which StepRecorder::adopt_project there cannot move at a save while the project's folder of an earlier run is there; StepRecorder::adopt_bound and StepRecorder::push in recovery.rs (a Recover at the project's open binds that open to the project, so record_step continues the project's record, which walk does not take at a start and at_open offers at the next open); changeClauses and commitFilterChange in App.tsx (a change to the cards records the whole combined filter as one filter.apply step);`
   - For bullet 7, the architect's pair of W-4, as its report gives it.
   - For bullet 2, the architect's pair of W-5, as its report gives it.
   - Where the comment names the rulings behind bullets 2, 3 and 7, this ruling's id is added in the form the comment already uses.

**Items 4 and 10**

5. **Item 4 (W-1), with the custodian's change.**
   - Old: `Nothing restores them from the session record.`
   - New: `After a crash, Recover brings back from the session record the filter, as one card, and the style values that were set, but not the view (item 76).`
   - The comment: the architect's pair, as its report gives it.

6. **Item 10 (W-2): the architect's words,** sentence and comment, as its report gives them. I read `adopt_new`: it opens the file at the record's place with the header's CRS assertion and identity declaration, and asks nothing.

**The rest**

7. **W-6 (row AI7): the architect's pair.** The Part's bytes change with it, and the amendment of item 10 gives the new size and sha256, which I compare at the merge check.

8. **The reviewer's findings 5 and 6:** as given. Finding 4 is closed by item 4 above.

9. **S-1 and S-2,** the two source comments, go into the same commit in the architect's words, with no ruling (AUTONOMY §31).

**The order (Q5)**

10. A post-result amendment gives every text of this ruling as it lands, and says which earlier fences it replaces. It also records that K-C51 and `HELD_FOR` were removed at fa063c1c, that the order inside `adopt_bound` now rests on review and on the guard it takes by value, and that no row tests it.

11. One words commit follows, with items 1 to 9 and nothing else.

12. Then each gate reads that commit once, narrowly and with no run, and gives a verdict. A FAIL does not stand as a gate's last word on the piece.
    - The architect reads the removal at fa063c1c, as it asked, and the words commit: that each text landed as ruled, and that bullets 2, 3 and 7 and the sentences of items 4 and 10 are true of the code.
    - The reviewer reads the words commit for its findings 1 to 6: that bullet 3 as I worded it covers its findings 1 and 2, and that the rest landed as given.
    - A finding on a word of mine comes back to me with the gate's words.

13. The tester's trial of Part AI's lines goes on beside this and holds nothing.
