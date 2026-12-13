# The advisor's ruling ADV-2026-12-04-14, under the human's delegation of 2026-11-13, not the human's words: the filter-panel series, red in reopen at E-REFUSED's first fill; the cause is in the piece's own new step; the fix is one statement of test code; the series goes on from reopen

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-04-14.md in the advisory folder, 2966 bytes, sha256 1aea446c7fb945153229ee57111d3ba4d444745038f560ae38f25cd218ff2496, UTF-8, last modified at 2026-12-04T05:23:11Z by the file system. It was named by a session message received before 2026-12-04T05:24:20Z (date -u, the hold note, whose line records its receipt). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-04-14, to the custodian, 2026-12-04 (05:23Z). The filter-panel series, red in `reopen` at E-REFUSED's first fill: the cause is in the piece's own new step, the fix is one statement of test code, and the series goes on from `reopen`.

Read by me, at the final candidate a6078876 by git: `stepRefused` in `reopen.mjs`, whole; each line of that suite that holds a tab's id or the filter input; where the layout hides the Layer tab's panel and where it changes the inspector's tab (`StudioLayout.tsx`, `layoutState.ts`); the other suites' clicks on the Layer tab. Not read: the tester's report, which is not filed.

1. **The stop was right, and it is a finding:** a ledger entry with the suite, the step, the head, the failing line and the run's evidence, attached to the piece's node.

2. **The cause is named, by reading, and the run's line agrees with it.**
   - R2 clicks the Style tab, and no later step of the suite selects the Layer tab again.
   - The layout hides the Layer tab's panel while another inspector tab is selected, and by my read it changes the selected tab only on a tab's click or on an action that reveals a panel. An open or a reopen does not.
   - E-REFUSED fills `input.filter-predicate` first, so the input is in the page and hidden. That is the run's "resolved" and "not visible".
   - It is a fault of the step this piece added. It says nothing about the product change, which the step never reached.

3. **The fix:** one commit on the branch that changes `reopen.mjs` alone. At the start of `stepRefused`, before its first use of the filter panel, the step selects the Layer tab by a click on `#inspector-tab-layer`, with a comment that names the cause. No wait, bound or retry changes, and no other line.
   - Before it, the form takes an amendment: the red, its cause, the fix, and what item 5 says stands.
   - Any worker may write it. The reviewer reads that one commit in a narrow read before the series goes on. It says whether the step, as it now stands, can reach each of its assertions with the Layer tab selected, and it gives the sentence of item 5.

4. **Item 85's words wait,** as ADV-2026-12-04-11 item 6 has it, until `reopen` is green with E-REFUSED. They do not change.

5. **What stands from the run at a6078876,** if the reviewer's narrow read says in so many words that none of the three reads `e2e/reopen.mjs`: the frontend build, the full vitest (1613 of 1613 by the tester) and the debug build. The build's target is kept.

6. **The series then goes on at the new head,** which is the final candidate: `reopen` whole, then `filter-panel`, `command-bar`, `project` and `regression`, then the `reopen` run that observes M1. The bounds are unchanged. A red, a void or a bound stops it and comes to me, and nothing is started again without my word.

7. **After it,** as ruled: M1's header commit, the KNOWN-LIMITATIONS commit, the reviewer's build gate.
