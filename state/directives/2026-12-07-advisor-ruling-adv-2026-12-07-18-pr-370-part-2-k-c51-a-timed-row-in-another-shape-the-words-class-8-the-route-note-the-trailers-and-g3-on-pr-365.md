# The advisor's ruling ADV-2026-12-07-18, under the human's delegation of 2026-11-13, not the human's words: PR 370's Part 2 after its two build gates (K-C51 a timed row in another shape, the words chosen, class 8, the route note, the trailers, the order) and G3's held branch, PR 365's

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-07-18.md in the advisory folder, 7324 bytes, sha256 82e5a6bf7ce63c68037eea4f413a96598ee74fc74d49bd743ab472705792712e, UTF-8, last modified at 2026-12-07T08:03:11Z by the file system. It was named by a session message received before 2026-12-07T08:03:59Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-07-18, to the custodian, 2026-12-07 (08:02Z). PR 370, Part 2: the two build gates at 8f35b2ab. The row K-C51 (the architect's E-1), the places where the gates give different words, class 8, the route note, the trailers, and the order. G3's held branch.

Read by me: both build-gate reports whole, as filed at 6972a204. In `kernel/src/recovery.rs` at 8f35b2ab: the module doc's lines on the twin search, the doc of `GATE`, `remove_record`, `remove_twins`, `adopt_bound`, `bindable`, and in the test module `SEEN_WITHIN`, `HELD_FOR`, `gate_is_taken`, K-C45, K-C46 and K-C51 whole. In `protocol/skp/SKP-V0.md` at 8f35b2ab: the bullet of §13.3 at an open, step (3) of §14.3, its Twins bullet and the second bullet of §15.3. The form's Amendment 21 item 6, and my rulings ADV-2026-11-28-01 item 4, ADV-2026-11-28-17 item 8 and ADV-2026-12-07-09. Not read: the rest of the code and of the form; the two worker reports; the reviewer's logs.

**K-C51**

1. **The architect's E-1 stands, on both sides of the row.**
   - The red under M-K51 waits for the call's thread inside a bounded look.
   - The green can fail on a correct build. The test takes the state lock when it first sees the reservation. If its thread first sees it only after the call has passed its check of the open, the call goes on through step 4a and lets the gate go while its reservation still stands, and the test finds the gate free.
   - Amendment 79 item 6 told the worker to stop there. It did not, and the record says so.

2. **The row stays, as a timed row, in a shape whose green cannot fail on a correct build.** Way (a) is not taken: no product code is asked to pause for a test. Way (c) is the fallback of item 4.
   - The look counts the gate as let go too early only when it finds the gate not taken and then, in that order, finds the folder of one of the two twins still there. The look for the gate is the module's own `gate_is_taken`, so a poisoned gate is not read as held.
   - Why the green is then certain: a correct build lets the gate go only after `remove_twins` has returned, and by then both twins' folders are removed, as the test's last assertion already requires. So the two findings never hold together, however the threads fall.
   - The red stays not certain. Under M-K51 the test fails when its thread takes the state lock before the call's check of the open and the call's thread lets the gate go within `HELD_FOR`.
   - The test changes in its look alone. Its fixture, its last assertions and M-K51 stay.

3. **The comments say that, and no more.** The worker rewrites the doc of `HELD_FOR` and the doc of K-C51 for the new look: what counts as the failure; that the green does not depend on how the threads fall, and why; that the red under M-K51 is not certain, and on what it depends. The words "at each run" go from M-K51's expected failure. The architect's C-4 pairs and the reviewer's suggested check are not applied as given, since the look changes.

4. **If the architect's read of that commit finds that the green can still fail on a correct build,** K-C51 and `HELD_FOR` are removed by one commit, the rule then rests on review and on the guard that `adopt_bound` takes by value, and the record says so. No further ruling is needed for that.

5. The record names the row as: green certain by its shape; red observed by the reviewer after the change, and not certain (AUTONOMY §31 (c)).

**The words**

Each pair is copied by script from the report it comes from.

6. **The doc of `remove_record`:** the reviewer's finding 2.
7. **SKP-V0 §13.3, the twin sentence:** the reviewer's finding 1. It also names the empty history.
8. **SKP-V0 §14.3 step (3):** the architect's C-3. These are my words in place of the clause that ADV-2026-12-06-24 item 9 gave. The form's §2.3 carries the same clause, and the amendment records that it reads so there too.
9. **The doc of `GATE`:** the reviewer's finding 4b, which keeps the line's length.
10. **One gate alone, all taken:** the architect's D-3 and D-4; the reviewer's 1b and 4.

**Records**

11. **Class 8, accepted.** Part 2's kernel product passes its 210 lines. The amendment gives the reviewer's counts: 324 by the form's per-file count, of which 243 are product lines and 81 the crate's test module; the four-file group at 1,884 against 1,846. No figure of the form is moved. The whole stands at 6,172 of 6,566 and Part 2 at 564 of 860. The stop of ADV-2026-12-07-09 item 2 named the whole and Part 2, not a group, so the worker broke no stop here. The counts are read again after this round's commit.

12. **The closing record's list** is both gates' together: M-K41 also fails K-C24; `known` has no row; the edit applied for K-C40; K-C9's fixture, with the reviewer's answer that no Part 1 gate rested on it; K-C11 observed red by the reviewer; M-K36 named in its Part 2 form; K-C34's red on macOS and Linux still owed; the worker's missed stop of item 1.

13. **Whether the piece can be read whole:** both answers are recorded. Nothing changes: the piece stays one piece, gated in its two parts as ADV-2026-11-23-29 ruled. At the merge check I read the whole against its figures.

14. **The route note (Amendment 21 item 6).** By the architect: after a refusal that follows an `opened` reply, the user sees that refusal, the entry stays with Recover, a second Recover is refused as unknown, and a normal end clears the record with no word to the user.
   - It does not hold this round. The case needs a refusal inside one round trip, right after an open that succeeded (AUTONOMY §31 (c)).
   - It is said to the user in KNOWN-LIMITATIONS. I write that sentence with Part 2's words, and I check R-S10's words against this case when I do.
   - One proposed node: after such a refusal the record is given back, or the user is told. I grade it in the batch.

15. **The sign-off trailers stand.** This repository's own check requires a sign-off on every commit, main's commits carry the same trailer, and history is never rewritten. The reviewer's finding 7 is closed as no fault. Briefs do not forbid the sign-off.

**The order**

16. One amendment, by script. Its first line says that it is written after the piece's outcomes were seen. It holds items 1 to 15 as far as they are the form's.
17. One worker commit: the words of items 6 to 10, and K-C51's look with its comments.
18. **Each gate reads once more, after Part 2's words are committed too,** so that one read covers both: the architect narrowly and without runs, the reviewer narrowly with its runs (the kernel's suites, and M-K51 once by name). Neither gate's last verdict can stay a FAIL.
19. **For my words:** tell me in one message what Part 2's words are today and where each draft stands, by path: KNOWN-LIMITATIONS items 43, 70 and 76 and the new item, the walkthrough's rows, the ADR-036 note. I write my sentences from those.

**G3**

20. **PR 365's branch is the right one,** by the ledger's turn to merge. PR 363 has merged, so PR 364 and PR 365 no longer wait for it: bring each to its merge request now, PR 364 first, with what each still owes. If PR 365 merges before G3's code is dispatched, G3 is built on the next held branch that changes one of its files, or on main if there is none.

21. Nothing here is reserved.
