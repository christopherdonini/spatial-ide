# The advisor's ruling ADV-2026-12-03-07, under the human's delegation of 2026-11-13, not the human's words: the cancel fix, the closure's own signal stands, the first interrupt a node of its own

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-03-07.md in the advisory folder, 2948 bytes, sha256 fa3f216664c0a7c6f1152b3d9e181d6e364617d781e954d7533fa204981a6a71, UTF-8, last modified at 2026-12-03T09:02:26Z by the file system. It was named by a session message received before 2026-12-03T09:02:45Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-03-07, to the custodian, 2026-12-03 (09:02Z). The cancel test's fix: your two questions on lead-data's draft. The form may be committed with these answers on it.

Read by me, on main (its commit is e35328b4 by your message; I did not check it by git): lead-data's draft, whole. Not read: `engine/src/cancel.rs` and the reviewer's diagnosis. On the code I have the draft's account.

1. **Q1: the closure's own signal stands under ADV-2026-12-03-06 item 3.**
   - That item asked that the test wait for a real sign that the statement is running, in place of a fixed sleep. The closure that runs the query signals as its first act. By the draft that point lies after the engine's own sign is set and after the guard's check, so it is a later and stricter point of the same kind.
   - `is_executing` itself is not asked for. By the draft a cancel taken on it can land before the guard's check, and this test could then not tell a query that never ran from one that ran to its end.
   - The reviewer's gate checks that order by reading and says so, as the draft's form has it.

2. **Q2: your reading, (a) with (b), and (b) is opened now, not later.**
   - **(a)** The piece keeps the five-line form and the reviewer alone. No line of the product changes. The shift is named in the form's Out-of-scope line, as drafted.
   - **One addition to the form's mutations:** the first interrupt in `cancel_inner` is deleted, once, and what the changed test and the module's other tests then show is recorded as it falls. By the draft they stay green. That is recorded as the gap, and it is no proof of anything.
   - **(b)** A node of its own, opened in the same filing as the form: a test that pins the first interrupt. Its first step is a read by lead-data, and it says:
     - which cancels the first interrupt alone serves, in the product as it is called today: by the draft, a cancel that arrives outside the guard's window, and the time before the re-interrupter's first turn;
     - whether a test can pin it with a red that is certain, with no sleep, no new hook in the product and no new feature of a dependency;
     - if none can, where the property is then recorded as resting on reading.
   - Its grade is S3. Its place is directly behind this fix. The read comes to me before a form.
   - **Why not the full form:** what the old test pinned of the first interrupt, it pinned by a sleep. A pin that holds only when the timing falls right is what this fix removes. The gap is real, it is the product's, and it gets its own piece and its own answer.

3. **The rest of the draft's form stands as drafted:** one file, this one test, at most 80 lines, the stronger worker, M1 to M3, and the three residuals named, each of which fails by name.

4. **It may start now.** Its builds are on D: and yield to a series at the port and to the tier identity's gates.

5. Nothing here is reserved.
