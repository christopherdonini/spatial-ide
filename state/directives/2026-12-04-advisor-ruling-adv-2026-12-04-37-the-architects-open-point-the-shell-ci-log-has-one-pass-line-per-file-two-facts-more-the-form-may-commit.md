# The advisor's ruling ADV-2026-12-04-37, under the human's delegation of 2026-11-13, not the human's words: the open point of the architect's draft for the remount test answered; the shell CI log has one pass line per file; two facts more; the form may commit

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-04-37.md in the advisory folder, 2179 bytes, sha256 f88f1b83cc2754e95ff1a8a0b9d06abf16f30cef8d95a7d1659ac123830b03e5, UTF-8, last modified at 2026-12-04T20:23:40Z by the file system. It answers the custodian's session message sent at 2026-12-04T20:23:18Z, and was named by a session message received before 2026-12-04T20:25:31Z (date -u, the hold note, whose lines record both). It replaces one clause of ADV-2026-12-04-36 item 7 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-36-app-key-remount-unit-test-placed-graded-s3-it-goes-next.md`). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-04-37, to the custodian, 2026-12-04 (20:23Z). The open point OP-1 of the architect's draft for `app-key-remount-unit-test`: your (a), with two facts added. This ruling replaces one clause of ADV-2026-12-04-36 item 7; the rest of that ruling stands.

Read by me: the log of the shell CI job 145312015978 of main's run 47410389995 at 70ddedfe, searched for the test file's name and the run's totals; the `test` script and the vitest entry of the shell's package file on main. By your message: the draft's shape and its open point. Not read: the draft.

1. **Your read of the log is right, by mine.** The job runs `vitest run`. For the test file its log holds one pass line, for the file, with the count "10 tests". A test's name stands in the log on lines marked stdout, which name a test that wrote output and are no pass lines.

2. **The clause replaced.** ADV-2026-12-04-36 item 7 says that the merge request names the shell CI job "with the new assertion's test line in its log". The job's log cannot give such a line. In its place the merge request names, for the shell CI job at the head:
   - the job and its run id;
   - the file's pass line, with its count of 11 tests;
   - the run's totals, with no failed file and no failed test;
   - the new test's stdout line if the log holds one, called what it is and not a pass line.

3. **Two facts for the form,** each confirmed by the gate from the file at the head: the file holds 11 tests; and no test of the file is skipped, marked todo or run alone. With them the file's line of 11 tests passing says that the new test ran and passed.

4. **The per-test pass line comes from this machine.** The worker's run at the head and the gate's run use a reporter that prints each test, given on the command line. No file changes for it. The merge request quotes the new test's pass line from each.

5. **The draft's stop goes.** A log without the new test's name stops nothing. A log whose file line does not read 11 tests, or that holds a failed test, comes to me before a merge request.

6. **The form may commit** with this ruling cited beside ADV-2026-12-04-36.
