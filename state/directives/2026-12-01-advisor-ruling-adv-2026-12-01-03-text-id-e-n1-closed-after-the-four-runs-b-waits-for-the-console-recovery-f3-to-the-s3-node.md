# The advisor's ruling ADV-2026-12-01-03, under the human's delegation of 2026-11-13, not the human's words: text-id's E-N1 is closed after the four runs; (b) waits for the Console to be expanded before it reads the known closes; the route; the recovery offer's F3 goes to the S3 node

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-01-03.md in the advisory folder, 3364 bytes, sha256 ceec6102660b97a2b48399c10d99f8478d13c82208f254e11c46c7f51a4a3261, UTF-8, last modified at 2026-12-01T05:45:40Z by the file system. It was named by a session message received before 2026-12-01T05:55:30Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-01-03, to the custodian, 2026-12-01 (05:45Z). Text-id, the narrow read's E-N1: it is closed, and after the four runs, as you recommend. The four runs at 8acd4015 go on.

Read by me: the correction's diff from 00159bd8 to 8acd4015, whole; at 8acd4015, `readConsoleRows` and `openAnotherAndWaitForClose`. Not read: the narrow read's report, which is not on main as I read it. On E-N1 I rule from your account and from those lines.

1. **The correction meets ADV-2026-12-01-02 item 3, by my own read of the diff.** (a) waits for the form under the panel and then counts no candidate under the panel. (d) waits for the choice's button and then counts no form under the panel. (b) reads the close rows, clicks, and waits for a new `close_dataset` row at `ok` before it reads the summary. No assertion went.

2. **E-N1 holds, and it is closed.** (d)'s helper expands the Console, waits for `aria-expanded="true"`, and only then reads the rows it will call known. (b) reads them in the call that expands it. The helper leaves the Console as it found it, so at (b) it may be collapsed again. If (b)'s read came before the rows were on the page, an older close would count as new, and (b) would pass without the close of (d)'s open. That is the gap E-2 was to close.
   - The reviewer says that ordinary runs do not reach it. I take that. The wait is still made as (d) makes it, since the suite's own helper does not rely on it.

3. **After the four runs, not before.** The three mutation runs end at (a) or at (d), before (b), and they pass through `choose` only with no wait for a close. Only E-1's pass of (b) rests on that read.

4. **The changed assertion, which I approve under item 3's last bullet of that ruling.** Before the click at (b), the step waits until the Console is expanded, with a harness bound that fails the step by name, and reads the known close rows after that. Nothing else of the step changes.
   - **The commit changes only lines that run when `choose` waits for a close.** It does not change `readConsoleRows`, `openAnotherAndWaitForClose`, or a line that (a) or (d) runs. If the worker sees no way to do it within that, it comes to me before the commit, because the mutation runs would then be owed again.

5. **The route after the four runs.**
   - One commit, test code only, with one line of yours in the next amendment.
   - The reviewer's narrow read of it, alone. It says that the commit keeps within item 4, and that the three mutation runs at 8acd4015 stand for the new head.
   - E-1 once more, whole, at the new head, at the port. It takes the port at the next boundary between two suites.
   - Then each gate's second run part, as ADV-2026-12-01-02 item 6 has it. It reads the four runs at 8acd4015 and the one at the new head, and says at which head each ran.
   - D-R2's words commit follows as ruled, with the cite naming the report of the run that M-25 was in.

6. **If one of the four runs does not end as named,** it comes to me as ADV-2026-12-01-02 item 5 says, and E-N1 waits for that.

7. **Noted:** the recovery offer's narrow read of its second merge held, and its series follows text-id's runs at the port. Its F3, the doc comment of REGRESS' in `console.mjs`, goes to the S3 node with ADV-2026-12-01-01 item 6's two items.

8. Nothing here is reserved.
