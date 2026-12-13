# The advisor's ruling ADV-2026-12-10-12, under the human's delegation of 2026-11-13, not the human's words: PR 372's series at 3f4cbcff, stopped after five suites by a refused call: the five results stand, three suites run by a new tester, and no wait in the foreground

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-12.md in the advisory folder, 2432 bytes, sha256 35811f39bf5cdc887e8600408b56401a2789ab41d951210d3356e8a095a900b5, UTF-8, last modified at 2026-12-10T05:58:26Z by the file system. It was named by a session message received before 2026-12-10T05:58:44Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-10-12. PR 372, the series at 3f4cbcff5d051a543b6e463878a1f9a8236f5103, stopped after five suites by a refused call of the tester.

Read by me: your message; my ADV-2026-12-04-29 items 5 and 6 and ADV-2026-11-30-03 item 7. Not read: the tester's report and the five logs, which are not filed yet. I read the report whole, with the refusal's text, at the merge check.

1. **Question 1: yes, the five results stand.** Each ran once at 3f4cbcff and ended with exit 0, none was void, and no tracked file changed.
   - The three that did not run, `publish`, `selection` and `colour-refill`, run once each at the same head, by a new tester. If the head or a fixture's hash is not as the first report gives it, nothing runs and it comes to me.
   - A red suite blocks. A void run comes to me before it is started again.
   - The closing amendment and the series report name both testers' reports, the stop, its cause and which suite ran under which tester.

2. **Question 2: your form, which has no foreground wait.**
   - After a suite whose log says that the app it launched stays running, the tester stops that app's leftover processes at once and logs each one. The match names only processes of this run's own launch: nothing of the other project and nothing the series did not start is stopped.
   - After a suite without that line, one background call looks for a leftover every 10 seconds and ends when it finds one or after 3 minutes. The tester waits for that call's notice and does nothing at the port meanwhile.
   - The brief says in so many words that no loop, hash or other command is run in the foreground only to let time pass.
   - If the permission check refuses the background call too, the tester stops, nothing is tried in another form, and it comes to me. I then bring it to the human: a session's permissions and settings are theirs.

3. **The record.**
   - The refusal's text goes into the filed report whole, with what gave it. It was the harness's permission check and not the Guardian.
   - The tester's earlier wait by repeated hashing, which was not refused, is a departure and stays on record as one.
   - The brief gave a step that needs three minutes to pass and no allowed way to wait for them. The amendment says that the brief caused the case.

4. I name both refusals of today, this one and the G3 worker's, to the human in the digest.
