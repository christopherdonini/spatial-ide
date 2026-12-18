# The advisor's draft ADV-2026-12-18-42, for the human's approval, not the human's words and not in force: faster production

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders (`state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-22-what-goes-to-the-human-is-one-draft-draft-d-taken-as-standing-rules-the-sittings-checkout-a-worktree-on-d.md`), beside the advisor's ruling ADV-2026-12-18-41 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-41-the-humans-message-on-faster-production-and-an-astra-trial-filed-two-drafts-for-the-human-nothing-changes.md`), whose item 2 names it, in answer to the human's message of 2026-12-18 (`state/directives/2026-12-18-the-humans-message-faster-production-and-a-two-week-trial-of-astra-after-the-tag.md`). It is not the human's words until they type their approval of its id in the custodian's session; until then every rule stands (ADV-2026-12-18-41 item 3). One span is withheld by the custodian: the first line names the human by a short name, replaced by a bracketed note (ADV-2026-11-26-07); the rest is as received (4337 bytes as received, sha256 56a2e013aceae35633015f5047ca5c8b75ae1d4c97d9938e13f6a2497d3a6a7e).*

---

Draft for [the human; a name withheld by the custodian]'s approval.

To the custodian, 2026-12-18. The advisor reads this as filed and places it. I want production faster with fewer gate runs and less paper. What follows holds from the v0.2 tag on. Nothing in it touches v0.2 before the tag. The classes of 2026-11-16, which ran to the tag, go on after it with these changes.

1. **What does not change.** An S1 piece keeps the full form and both gates, and a piece that changes behaviour keeps the form and the gates its class has today. The tests, the declaration of tests before code, gate reports filed whole, the advisor's merge check and its verdict, my words and the advisor's byte for byte, the rule on security posture, the rule on flaky tests, the machine's rules, the Guardian and everything reserved to me stay as they are.

2. **The light lane.** It is for pieces that change no behaviour:
   - documents, KNOWN-LIMITATIONS wording and comments;
   - strings I have already worded, entered byte for byte. A message on the wire is among them when its text alone changes and its code, its fields and its structure do not;
   - tests that pin what exists, with no change to product code;
   - look-only styling of the shell: colour, spacing, type and the like, with no change to what a control does, to what is shown or to where the pointer acts.

   Such pieces travel in batches. A batch is one branch and one pull request. Its body lists each item with its kind, its files and the ruling that holds its words. One standing form covers the class; the architect drafts it once and the advisor rules it. One gate, the reviewer, reads the batch once. It says for each item, by its own diff, that the item is of the class and changes no behaviour, and it gives the posture sentences once for the batch. An item it finds outside the class, or wrong, is taken out of the batch by a commit and goes its own way; the rest goes on. For such a pull request the standing form and the body's list are "the form's list" of the advisor's merge check. Words the app shows, KNOWN-LIMITATIONS words and walkthrough words are still ruled by the advisor before they are entered. In doubt an item is not of the lane.

3. **The stop rule.** A piece whose gates have ended FAIL three times in all stops. The architect writes one page: why the three failed, and whether to split or redesign. It comes to the advisor once, who rules: split, redesigned or dropped. Before the third, a FAIL goes back to the worker with the gate's report and comes to the advisor only when the finding bears on ruled words, on the form's claim or on security posture. An attempt that a tool stopped is not counted.

4. **Less paper.**
   - The custodian sends its questions to the advisor together, twice a day. A merge request, an S1 and a refusal by the Guardian or a permission check go at once. Work that waits for a round does not stop the queue.
   - A ruling is at most one page: the decision, the exact words in a fence where words are ruled, and the work it orders.
   - A filing needs no ruling. The custodian files my messages, reports, consults and leads under the standing rules. The advisor rules only where something is decided.
   - Records are committed in batches: once at each round, once before a merge request for what that pull request rests on, and once after a merge. An agent may act on a ruling from the advisor's folder, by its hash, before it is filed. A merge still waits for the filing.
   - Leads from outside, which are platform runs, labs, and what Astra or Fable send, are collected where they arrive and taken in once a week, in one filing and one ruling. One whose first line says S1 is taken at once. This replaces what I said of platform reports on 2026-12-06.

5. **One page of figures each week,** on Monday: merges by kind, gate runs for each merge, gates failed, pieces stopped under item 3, rulings, record commits for each merge, hours stopped for the allowance, and any defect that got past. The custodian's script takes the counts from main's log and the gate log, and the custodian writes one line at each stop for the allowance and at each start. The page is kept in the advisor's folder, not in the repository.

6. The advisor puts this in force by ruling at the tag, and the wording goes into AUTONOMY in the one docs pull request I asked for on 2026-11-16.
