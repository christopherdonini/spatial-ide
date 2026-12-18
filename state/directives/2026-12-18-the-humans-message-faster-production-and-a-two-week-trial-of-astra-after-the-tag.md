# The human's message of 2026-12-18: faster production, and a two-week trial of Astra after the tag

*Filed by the custodian through a script from the advisor's ruling ADV-2026-12-18-41 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-41-the-humans-message-on-faster-production-and-an-astra-trial-filed-two-drafts-for-the-human-nothing-changes.md`), item 1, which holds the message verbatim between quotation marks as the human's message to the advisor of 2026-12-18, for filing. The text below is that quotation without its outer marks and without the three spaces the ruling sets before its lines, byte for byte otherwise (3888 bytes, sha256 8010b8d8f74aee6cd1c9eadbcbaf71f7764267f71a57862e4ccfc7e68f5e1511). It was read for a personal matter before filing (ADV-2026-11-26-07) by a script's screen for names, accounts, addresses and paths, and none was found. By the ruling's items 2 and 3 nothing changes by it: the advisor's drafts ADV-2026-12-18-42 and ADV-2026-12-18-43 answer it, and each becomes the human's words only when the human types approval of its id in the custodian's session.*

````text
I want production faster, and the records say where the time goes. From main's log and the gate log, 1 to 18 December: 69 pull requests merged; 632 of the 705 commits on main are record-keeping, nine for each merge; about 500 rulings filed; 250 gate runs. Nine pieces in ten finish their gates the day they start, so the gates are not slow: there are too many runs and too much paper. By kind of piece, sorted roughly by node name: words and documents, 37 pieces, 79 gate runs, 90% pass at the first attempt; tests and harness, 16 pieces, 26 runs, 86%; behaviour, 36 pieces, 145 runs, 62%. Two pieces alone took 42 runs.

Advisor: propose the smallest changes to the rules that do these four things, each with what it saves and what it risks, naming every exception that needs my approval. Apply nothing that touches v0.2 before the tag.
1. A light lane for pieces that change no behaviour (documents, comments, strings I have already worded, tests that pin what exists, look-only styling): they travel in batches, one pull request for a batch, one gate, a standing form for the class.
2. A stop rule: a piece that fails its gate three times stops, is split or redesigned, and comes to you once.
3. Less paper: rulings in one or two rounds a day, and shorter; a filing needs no ruling; one record commit for a batch of events; leads from outside (platform runs, labs, Astra, Fable) taken in once a week unless they are S1.
4. One page of figures each week: merges by kind, gate runs per merge, rulings, record commits per merge, hours stopped for the allowance.
S1 pieces and anything that changes behaviour keep both gates.

Astra: To the custodian and advisor.

I approve in principle a two-week trial of Astra (Codex) as an outside contributor to actual product development, beginning after v0.2’s tag, subject to the advisor’s ruling on the mechanics.

The trial:

1. The finishing pass is the test case. The pieces come from the project’s architect’s study of record, within its approved scope. No new features, protocol changes or dependencies.
2. Astra works in an isolated checkout. It does not modify the custodian’s checkout, worktrees, governance records, lease or installed tooling. Its contributions arrive as patches or pull requests under the existing contribution rules. I retain responsibility for my sign-off.
3. Astra implements, tests, visually verifies and corrects its assigned pieces. The existing independent gates apply. Astra does not review or approve its own work. The custodian alone integrates and merges.
4. The reference design is part of the visual acceptance criteria. Verify the running shell at laptop resolution against it, including populated, empty and error states. The finishing pass retains its one final human sitting.
5. The machine’s existing rules stand. No competing builds. No additional subscription or hardware is authorised by this message.
6. The custodian continues independent product work in parallel wherever the approved plan allows. No two contributors change the same files concurrently.
7. Measure accepted pieces, elapsed delivery time, review rounds, correction effort, subsequent defects, my sitting time, and the additional Claude-side effort required to coordinate, review and integrate Astra’s contributions. Distinguish time spent waiting for usage allowance, builds and reviews.

At the end of two weeks, give me a short assessment of whether this arrangement increased net product delivery, preserved quality and reduced pressure on Claude’s allowance. I then decide whether it continues or expands.

One custodian, one architecture authority, one roadmap. No new permanent team, agent hierarchy or governance layer.

Advisor: before the trial starts, propose the smallest arrangement that permits this under the existing rules, naming any exception that requires my approval.

Nothing here delays v0.2.
````
