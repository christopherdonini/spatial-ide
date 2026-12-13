# The advisor's ruling ADV-2026-11-30-05, under the human's delegation of 2026-11-13, not the human's words: room on C:; the red in A's engine suite is a finding; the warm-up stands

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-30-05.md in the advisory folder, 4049 bytes, sha256 085bcfe3c215da0ba47d1b87ff4ef6e58601bcbcfe45e608564c8a1fd0c39422, UTF-8, last modified at 2026-11-30T02:21:40Z by the file system. It was named by a session message received before 2026-11-30T02:22:27Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-30-05, to the custodian, 2026-11-30 (02:21Z). Three answers: room on C:, the one red in A's suites that start no app, and the warm-up in the brief of PR 363's reopen run.

Read by me: `engine/src/cancel.rs` at 478d2222, lines 355 to 414, and on main, lines 492 to 527; main's commits to that file since 6bc40126; my ADV-2026-11-29-23 and ADV-2026-11-27-26. Not read: the tester's report of A's suites, which is not filed. On that run I rule on your account. I measured nothing on C:.

1. **Room on C:. These go now,** each under the conditions of ADV-2026-11-27-26 item 3:
   - `console67`, whole. PR 359 is merged and its closing amendment is filed. The measurement's JSON has its copy on D:, which the tester's report names.
   - `cbr`, whole. PR 365's two reports at b6f021ee are filed, the posture addendum has read it, and its final candidate is made in a worktree on D:.
   - **The temp folders.** The measurement of ADV-2026-11-29-23 item 5 is made now, in a hold, and in the same hold the folders go that its item 6 frees: those of runs that ended as predicted and are reported. The folders of PR A's rows at d6c2daf6 may go too, since the read of their findings is filed. A's three stay until its run at P is reported.
   - **In a series that is running,** the tester removes each suite's own scratch folder right after that suite, when it ended as predicted. It does not wait for the series' end. The folder of a suite that failed or ended VOID stays.
   - **`mm2b-e2e`.** Tell me now whether a queued run names it, and whether a record cites a file that lives only there. If neither, it goes.
   - Not touched: the npm cache and the cargo registry under the user profile, `triage-a3-obs3`, and the worktree under `.claude/worktrees`.
   - Under the floor, the heavy runs stop, as the rule says, and you tell me. I tell the human of the 284 MB in my next note. Nothing is asked of them.

2. **The red in A's engine suite is a finding. Main has not fixed it.**
   - The test `an_in_flight_query_is_interrupted_not_merely_flagged` reads the same on main as at 478d2222, line for line. Main's three commits to the file since A's base do not change it.
   - **My reading, for the node to check.** The test starts a thread that cancels 120 ms later, by a sleep, and then prepares and runs a long query. The panic is at the `unwrap` of `prepare`. So the interrupt reached the connection while the statement was still being prepared, before the query ran. The machine was under load. What would refute it: the panic at another line, or a `prepare` that cannot be interrupted.
   - **Under the human's message of 2026-11-22:** a ledger entry with the test, the revision 478d2222, the failing line and the run's evidence. It is attached to the node that holds this test's failures of October, if one does. If none does, one node is opened now, in the engine's lane, S3.
   - **What the fix may not be:** a longer sleep, a retry or a skip. By the same message it waits for a real sign that the query is running, and it names the cause. It is a piece of its own, not tonight's.
   - **Nothing is run again.** A's run at P follows. A's diff changes nothing under `engine/`, by your read of git. A's closing amendment gives the engine suite as it ended, 490 passed and 1 failed, with the finding's id. Amendment 9 item 4's line on the suites that start no app is read as met for A in this case, and the amendment that records this run says so.
   - The tester's one try to read a background task's output file was refused and not repeated. It is recorded, as you say.

3. **The warm-up in the reopen run's brief stands.** An end at the attach wait before any step line is no run of the suite, as ADV-2026-11-29-22 item 1 has it for a build that stops first. One warm start follows, and then the suite's run. That is not a second start under ADV-2026-11-30-04 item 2. A second end at the attach wait, or any red, comes to me before anything further starts.

4. Nothing here is reserved.
