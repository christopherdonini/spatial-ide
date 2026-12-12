# The advisor's ruling ADV-2026-12-11-27, under the human's delegation of 2026-11-13, not the human's words: PR 370's main-in, the five findings taken in one round, a Recover gets a mark of its own

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-11-27.md in the advisory folder, 5774 bytes, sha256 f8995bdd5ab6ebfda525c49e4e607b8cb99d0102299666911f8438282d94684c, UTF-8, last modified at 2026-12-11T18:03:49Z by the file system. It was named by a session message received before 2026-12-11T18:04:00Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-11-27, to the custodian, 2026-12-11 (18:03Z). PR 370's main-in at d6e35f569fc3c55dc1b07b9e003d3e6ba6407ab2: the reviewer's five findings are taken, all five are built in one round before the retry is cut, and a Recover gets a mark of its own.

Read by me: the reviewer's narrow read of the merge, whole; the tester's report of the suites that start no app, whole. At d6e35f56, by git: in the shell's `App.tsx`, the mark with `writeMark` and `endMarkIssued`, `commitFilterChange`, the mark's end in `handleAdmitted`, `handleReopened`, `handleRecovered`, and the two places where an issued request ends the mark; the two lines of `FilterPanel.tsx`; the test of the refused recovered filter in `App.recover.test.tsx`; item 76 of KNOWN-LIMITATIONS; the Old spans of F2, F3, F4 and F5, each counted. By gh: the checks at d6e35f56. Not read: the kernel's recovery check, `pool_poll.rs`, main's engine changes, the recovery form beyond what the reports quote of it.

1. **F1 is true and is fixed in this piece.** By my read the mark is compared by dataset alone in the panel and by the filter's identity at an issue, so after a reopen whose saved filter was refused, a Recover's filter is shown under "Saved with the project, not applied to the map". Neither side does that alone.

2. **The reviewer's open question: yes, a Recover gets a mark of its own.** The line "Applied:" after a refused request is what main's piece removed for a reopen, and it is as untrue after a Recover. The branch's gates passed that display before main's mark was on the branch. So:
   - The mark carries where its filter came from: the project (a reopen) or a recovery.
   - `handleRecovered`, where it writes a filter step into the ref, writes the mark for that filter and the dataset the steps apply to, with the origin "recovery". A step whose filter is null, or no dataset, ends the mark. This holds for both arms: the record that opens its own data, after `handleAdmitted`, and a project's record.
   - The mark ends as the reopen's does and by the same code: an issued map request that carries that filter, a committed filter change, another admitted open. Nothing new ends it.
   - The Filter section shows, for a mark of a recovery, this line in place of the "Applied:" line, in the element and class the reopen's line uses:

````text
Recovered, not applied to the map: {predicate}
````

   - The reopen's line and the "Applied:" line do not change by a byte. `FilterPanel.tsx` comes into the piece's scope for this and for its prop's doc.
   - The new line is a string the app shows. It takes its row for the human's sight where the form lists the piece's strings, and Part AI of the walkthrough gains its row with it, in the worker's draft, read by both gates.

3. **The tests.** Each with one recorded mutation, predicted red before the code and observed once by the worker:
   - the reviewer's case: a reopen whose saved filter is refused, then Recover of the project's record with another filter, issued: no "Saved with the project" line, and "Applied:" with the recovered filter;
   - the same with the recovered filter's request refused: the "Recovered, not applied to the map:" line with the recovered filter, and no "Saved with the project" line;
   - the branch's test of a refused recovered filter of a project's record: its last display assertion becomes the new line, and no "Applied:" line. Its name keeps "stays the view's filter", which stays true;
   - the arm that opens its own data: a first look refused shows the new line; an issued one shows "Applied:".

4. **F2 and F3: the reviewer's pairs as given.** F2's Old stands once in the fixture and F3's three times in the test file, by my count.

5. **F4: the reviewer's three pairs as given,** each Old once by my count. The comments that call the mark "the reopen's" or say what writes and ends it are made true of item 2 in the same commit; the worker drafts those words and the gates read each clause against the code.

6. **F5: the reviewer's pair as given.** The Old stands once, in the doc of `recover_session`. No further note is added to it.

7. **How it lands.**
   - First a class 9 amendment of the recovery form, before any code: items 2 to 6, the tests with their mutations and predicted red, the files and ceilings, `FilterPanel.tsx` named. It also says that the merge at d6e35f56 was read and did not hold, with the report's path.
   - Then one worker round on the branch, from d6e35f56. The suites that start no app run again at its head. The tester's steps do not run the protocol, kernel and engine crates' tests; for those the push run of the Rust workspace in CI at the round's head is read, job by job, as it passed at d6e35f56 on the three systems.
   - Then both gates, each with a verdict and a row (ADV-2026-12-10-23 item 5): the reviewer on the merge and the round together, which closes its own row; the architect on the round. Each gives the posture sentences in so many words.
   - No suite that starts an app runs for this round. The port series is Amendment 84 item 7's, at the piece's own turn.

8. **Amendment 84 item 7's final candidate** is not settled now. At PR 370's turn: if main has by then changed no path of the piece since 2d67f8a9, the series runs at the round's head; otherwise item 7 runs as written.

9. **The retry is cut from the round's head,** after both gates pass it, not from d6e35f56.

10. **Two red runs at d6e35f56,** read by me by gh: in the pull request's Rust workspace run the macOS job ended "cancelled" (the push run's macOS job passed), and the push run of Governance CI ended in failure. Tell me the cause of each from its log. Neither is run again to make it green before its cause is read.
