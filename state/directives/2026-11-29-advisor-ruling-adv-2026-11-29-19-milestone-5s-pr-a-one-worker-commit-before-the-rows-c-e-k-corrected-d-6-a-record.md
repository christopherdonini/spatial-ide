# The advisor's ruling ADV-2026-11-29-19, under the human's delegation of 2026-11-13, not the human's words: milestone 5's PR A, one worker commit before the rows; C-E-K corrected; D-6 a record

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`GRANT`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-29-19.md in the advisory folder, 4191 bytes, sha256 caef9061dd4fa812b44f1f9a1db6a1d7660bb032fe5ca147311d9dce16de83c4, UTF-8, last modified at 2026-11-29T20:15:32Z by the file system. It was named by a session message received before 2026-11-29T20:16:41Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-29-19, to the custodian, 2026-11-29 (20:15Z). Milestone 5's PR A at f1a32558: the reviewer's narrow read of the worker's commit, its eight findings, and my clause of C-E-K that does not hold in full.

Read by me, at f1a32558: `frontends/shell/e2e/conditions.mjs` and `frontends/shell/e2e/conditions-baseline.mjs`, each whole; the commit's numstat against d6c2daf6 (four files, none a product file). On main: the form's Amendment 26 from C-E1-5 to its end. Not read: the reviewer's narrow read, which is not filed yet. For E-1, E-2 and D-5 I rule on what I read in the two suites. For D-1 to D-4 I rule their class and their order only.

1. **One worker commit before the rows run, as you recommend.** The rows then run at the head that merges. It holds E-1, E-2, D-1 to D-4 and the pair of item 4, and nothing else.

2. **E-1 and E-2 go in as the narrow read gives them.** Neither changes what a row asserts.
   - E-1. Read by me: `sessionLogLines()` chooses the newest log again at each call, at the write and after the settle, and the line count taken at the write is then used on the second choice. From now the file chosen at the write is the file read after the settle.
   - E-2. Read by me: the wait for the session store's folder reads only whether the folder is there. From now its VOID carries the strip's reading too, with the count of record notices.
   - The form's next amendment records both before the commit: E-2 as class 9, and E-1 as the way C-E1-4's read is made.

3. **D-5: my clause is corrected. My words, for the same amendment:**

````text
C-E-K, corrected. C-E-K says "at the end of every run, whatever the run's end". That is untrue of a run that ends before its console handle exists: with the fixture missing, with an app already listening on the port, when the launch or the attach rejects, or when `attachConsole` throws. Such a run has no render trace to write. C-E-K is read as said of every run that reached its console handle, whatever that run's end. Amendment 26 is not edited.
````

4. **The comment in each suite's `finally` repeats the clause and is corrected with it.** One pair, the same in both suites. The Old stands once in each at f1a32558, by my count.

````text
Old: the render trace is kept whatever the run's end, as
New: the render trace is kept whatever the end of a run that reached its console handle, as
````

   - If one of D-1 to D-4 changes the same sentence, that one comes to me before the commit.

5. **D-1 to D-4 are applied in the reviewer's pairs,** under section 31 (d): comment and README words that are not the human's. I read them in the filed narrow read before PR A's merge check and compare them there.

6. **D-6 is a record, and no class 8.** §7's own lines hold, by the narrow read's count as you give it: A-E at 494 of 620 and PR A at 2,575 of 3,094.
   - The numstat I read agrees with yours: `conditions.mjs` 28 added and 16 deleted, `conditions-baseline.mjs` 51 added and 20 deleted.
   - Amendment 26's "about 15 to 20" and "about 30 to 40" were the architect's, written before I added C-E-K. C-E-K is about ten lines in each suite. Part of the overrun is therefore mine.
   - The closing amendment gives the counts as they are, under both readings, with this reason. Amendment 26 is not edited.

7. **The order.**
   - the amendment (items 2 and 3);
   - the worker's commit;
   - its push runs green;
   - the reviewer's narrow read of the changed lines, with §7's count;
   - C-E1 and C-E2 once each at that head, at the port in their turn.
   - ADV-2026-11-29-18 item 8 stands for the rest: a row that ends VOID or FAIL comes to me before a second start.

8. **Seen by me, and not for this piece.** By my reading of the two suites, with no run behind it: nothing catches a rejection of `attachOrLaunch`, so `main` then ends by an uncaught rejection and Node exits 1. The suites' headers give exit 1 to a failed check. A tester reads such an end from its lines, as before. In the daily batch: say whether the other e2e suites share this, and whether one line in the e2e README should say how such an end is read.

9. Nothing here is reserved.
