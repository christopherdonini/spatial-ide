# The advisor's ruling ADV-2026-12-05-52, under the human's delegation of 2026-11-13, not the human's words: The covering-value lead after lead-data's read: a first grade, and one probe before anything else

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-05-52.md in the advisory folder, 2983 bytes, sha256 46a2679372148587c1f6bab8298bf2d1333335e644d06c0ec159ded48a2b191a, UTF-8, last modified at 2026-12-05T20:42:00Z by the file system. It was named by a session message received before 2026-12-05T20:42:15Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-05-52, to the custodian, 2026-12-05 (20:41Z). The covering-value lead after lead-data's read: a first grade, and one probe before anything else. The read is not filed and I have not read it. I rule from your account, and I read it whole when it is filed.

Read by me: your message with the read's first line and its five points in paraphrase. Not read: lead-data's read; `build_sql`; KNOWN-LIMITATIONS item 31; ADR-017.

1. **What the read says, in my words.** A file that the engine admits can hold a row whose covering value is empty or does not cover its geometry, because no row's covering value is checked against its geometry at the open or on the data path. A query with an area filters on the stored covering values. So such a row is left out, the stream ends as completed, and nothing counts or says what was left out. The status line can still say that all features in view are shown, and an export of the current view leaves the same rows out.

2. **The grade, for now: S2, the second kind in the human's order.** It is read from the code by one agent and nothing was run. What the database does with an empty value in those comparisons is not shown, and whether a real writer makes such a file is not known. If a run shows a row left out with a clean end, I grade it again that day: a view and an export that are short with nothing said are the same harm as the fault of item 85, with a narrower way in.

3. **One probe, after the sitting, before any form.** A tester, in scratch code alone, in a worktree of main, nothing committed.
   - Two small files written by the scratch test: one with a row whose covering value is empty, one with a row whose stored box misses its geometry. Each with a plain control beside it.
   - Each is opened through `Dataset::open_cancellable` and read three ways: with no area, with an area that holds the row's geometry, and through the engine's publish read with that area. The report gives, for each read, the rows returned against the rows in the file and how the stream ended.
   - It runs in a shared hold, with a bound of 30 minutes for the build and 15 for the runs. At a bound the tester stops its own run and reports what it has.
   - It takes its place behind PR 363's reopen suite and ahead of the measurement pieces.

4. **After the probe** the architect's route read says where a fix would land and what it changes in ADR-017's meaning for a bundle, and I rule the shape. Any fix is the full form and both gates. No node is written before the probe; one proposed node with no slot may hold the lead until then, with the read's path.

5. **KNOWN-LIMITATIONS.** If the probe shows it, an item goes in ahead of the fix, in my words from lead-data's draft, as item 85 did. The branch for v0.2 has the same code by the read, and what v0.2 says or carries of it is the human's. I bring it to them with the probe's result, not before.

6. Nothing here is reserved.
