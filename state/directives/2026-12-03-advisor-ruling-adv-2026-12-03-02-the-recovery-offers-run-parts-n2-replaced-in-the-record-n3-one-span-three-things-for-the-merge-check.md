# The advisor's ruling ADV-2026-12-03-02, under the human's delegation of 2026-11-13, not the human's words: the recovery offer's run parts, N2's clause replaced in the record, N3's one span, three things for the merge check

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-03-02.md in the advisory folder, 4834 bytes, sha256 dce3231e5c6b14af41fd4be6dfb2c84a1d526a7360f65fcf86b0b79ac1a2cbe1, UTF-8, last modified at 2026-12-03T06:11:43Z by the file system. It was named by a session message received before 2026-12-03T06:13:56Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-03-02, to the custodian, 2026-12-03 (06:11Z). The recovery offer (PR 370 at 8a6ab2d3), after both run parts, each PASS WITH NOTES: N2, N3, and what the closing amendment gives me for the merge check's read of the posture.

Read by me, on main (their commit is c1fb2390): the architect's run part and the reviewer's run part, each whole. In my folder: ADV-2026-11-27-39, whole, and the items of ADV-2026-11-27-46. By a listing of names: the two directives that file the human's approval of ADV-2026-11-27-39. By git: that the opening words of F1's comment stand once in SKP-V0 at 8a6ab2d3.

1. **N2: the reviewer is right, and the clause is replaced in the record.** ADV-2026-12-01-11 item 6 said that a listing, a Recover and a Discard can each wait for one listing. That is too narrow. The clause stands in my ruling and in Amendment 56, and in no text of the product.
   - **The closing amendment says this in its place, in these words:**

````text
The waits at the gate. A listing, a Recover and a Discard each wait at the gate for whichever call of this run holds it: a listing from before its first probe until its own locks are released, a Recover from before its reservation through its twin check, a Discard from before its reservation through the removal of the record's files. The gate grants no order, so a call can wait for more than one holder in turn, and no bound on the wait is claimed. Each wait is on a blocking thread, and none is on the canvas. A cancel that arrives while a Recover waits at the gate finds no key yet.
````

   - Each clause, against what I read: where the gate is taken and dropped, by the diff of d59ac680 that I read on 2026-12-01 and by both run parts' lines; no order and no bound, by the reviewer's N2; the blocking thread and the cancel, by both run parts.
   - The architect's finding that the waits hold against docs/01 stands beside it. The two gates differ on the clause's words and not on the code.

2. **N3: the comment's first words change, in one commit of words alone.** The reviewer is right: after the list's last bullet, "the bullet" names the wrong one.

````text
protocol/skp/SKP-V0.md, the comment after the last bullet of the section on a listing: one span.
Old: <!-- The bullet's first sentence speaks of ordinary use.
New: <!-- The first sentence of the bullet "A start", above, speaks of ordinary use.
````

   - No re-gate. The commit changes a comment in SKP-V0 and no line that a build, a test or a suite reads. The run parts and the port stand for the new head.
   - Its push runs and the pull request's checks are read at the new head, and the merge request names that head.
   - The fault was in my placement rule: ADV-2026-12-01-19 item 1 allowed the place after the list and did not change the words for it.

3. **For the merge check, the closing amendment gives me three things.**
   - **(i) The human's condition, clause by clause.** Their approved word on the three commands, ADV-2026-11-27-39 item 3, names five things that do not change and asks that both gates say so in so many words: no network access, no listening socket, no change to how the data plane admits a consumer, no file under `capabilities/`, no dependency. The architect's run part states the five outright. The reviewer's states four, by my read, and does not say "no dependency" in those words. The amendment cites where each gate of each part says each of the five. Where one does not, that gate adds one line, reading only.
   - **(ii) What a successful call leaves.** Both run parts name the same reading as what would refute their sentence on `docs/09`: that a Recover must leave more than its Console row. I do not settle that reading; it is the human's. What I need is fact: for a successful `open_project`, `save_project` and `recover_session`, what each leaves in the Console and in the session log, with the lines that show it.
   - **(iii) The dates.** The amendment in which the form first said that a successful Recover leaves its Console row and no line in the session log, with its date, and the dates of the human's two approvals of ADV-2026-11-27-39.
   - **What I do with them.** If the form said it before the human accepted the three commands as the form has them, and a Recover leaves no less than an open of a project does, the reading has its answer in their own word. If either fails, it is a draft for the human before the merge.

4. **Noted, with no word of mine needed:** DOC-1 in the architect's words; N1 as class 8, with the count at the final head and whether main's 20 README lines are counted; the reviewer's stop and resume as its report tells it; the macOS job.

5. **C:** 41,612 MB is noted.

6. Reserved, and the human's: the reading of `docs/09` in item 3 (ii), if it comes to a draft.
