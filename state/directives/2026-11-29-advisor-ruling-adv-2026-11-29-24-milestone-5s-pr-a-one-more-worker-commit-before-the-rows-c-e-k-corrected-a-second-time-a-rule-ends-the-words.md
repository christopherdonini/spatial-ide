# The advisor's ruling ADV-2026-11-29-24, under the human's delegation of 2026-11-13, not the human's words: milestone 5's PR A: one more worker commit before the rows, C-E-K corrected a second time, and a rule that ends the round of words

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`GRANT`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-29-24.md in the advisory folder, 6180 bytes, sha256 9fa05cdb3c2c917c00c2fe7237de6b0c08f31e403e6a3114fabfd50740898c8e, UTF-8, last modified at 2026-11-29T22:01:22Z by the file system. It was named by a session message received before 2026-11-29T22:01:48Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-29-24, to the custodian, 2026-11-29 (22:01Z). Milestone 5's PR A at 093a5c6d: the four findings of the reviewer's narrow read. One more worker commit before the rows, my clause of C-E-K corrected a second time, and a rule that ends the round of words.

Read by me: the narrow read of 093a5c6d as filed on main at c50764a7, whole; the form's Amendments 27 to 29. At 093a5c6d: `frontends/shell/e2e/conditions-baseline.mjs`, whole; `frontends/shell/e2e/conditions.mjs`, lines 1 to 30 and 180 to 230; line 931 of `frontends/shell/e2e/README.md`; and a search of `frontends/shell/e2e` for `process.on(`, `process.once(`, `SIGINT` and `SIGTERM`, which finds nothing.

1. **(iv) and (i): the rows wait, and one further worker commit goes first, as you recommend.** It holds E-1's pair, D-1's two pairs, the pair of item 3 and the comment pair of item 5, and nothing else. Two of these change a code line of C-E1's own suite, so the rows run after it.

2. **E-1 and D-1 go in as the read gives them.** I read each Old once at 093a5c6d (`conditions-baseline.mjs` lines 171 and 17, README line 931) and each New against lines 159 to 171 of the suite.
   - E-1's string is one that a tester reads at a VOID. The app shows it nowhere.
   - D-1 is under section 31 (d).

3. **(ii) D-2: the pair is made to say what the clause says.** My sentence in ADV-2026-11-29-19 item 2 was wider than the pair I took with it. The clause stands, and the wait's read carries the whole reading:

````text
Old: async () => ({ found: existsSync(SESSION_STORE), recordNotices: (await read(page)).recordNotices })
New: async () => ({ found: existsSync(SESSION_STORE), ...(await read(page)) })
````

   - The Old stands once, at line 153. The predicate stays `(r) => r.found === true`, and the wait's return value is still not used. `read` returns no key named `found`.
   - Why the whole reading: at this VOID a tester needs the strip's top, its S-3 and S-5 lines and the Problems rows, and not only how many record notices there are.
   - It is the class 9 that Amendment 27 item 3 records, and no new one. The next amendment says, before the code, that this pair replaces the narrow read's E-2 pair.
   - The pair is mine, and no run stands behind it. If the worker's `node --check` or its tests speak against it, the worker stops and it comes back to me.

4. **(iii) D-3: words, and no handler.** The reviewer is right. It is the second time that a clause of mine said "whatever". The text below names the mechanism and nothing wider. My words, for the form's next amendment:

````text
C-E-K, corrected a second time. The corrected C-E-K of Amendment 27 says "every run that reached its console handle, whatever that run's end". That is untrue of a run that is stopped from outside after it reached the handle: by Ctrl+C, by a kill, or when the tester's runner ends it at a timeout. Neither suite handles a signal, so its `finally` does not run and no trace is written. C-E-K is read as said of the mechanism and of nothing wider: each suite tries the write in the `finally` around its one call of `run`, at every end that `run` returns or throws to that `finally`, and at no other end. A write that fails is logged. Amendments 26 and 27 are not edited.
````

5. **The comment in each suite's `finally` is corrected with it.** One pair, the same in both suites. The Old stands once in each at 093a5c6d (`conditions.mjs` line 210, `conditions-baseline.mjs` line 245).

````text
Old: the render trace is kept whatever the end of a run that reached its console handle, as
New: the render trace is written in this `finally`, at every end that `run` returns or throws to it and at no other (a run stopped from outside writes none), as
````

6. **Why no handler.**
   - `console.mjs`, which C-E-K names as its model, has none, and by my search no e2e suite has one.
   - By Node's documentation as I read it, a process on Windows cannot handle the end that `taskkill /F` or a runner's timeout gives it. A handler would cover Ctrl+C and little else, and the clause would still be untrue. No run stands behind this reading.
   - Nothing asserts on the file.
   - If a row is one day stopped by its runner and its trace is missed, a handler is weighed then, as a node of its own.

7. **What a tester does with it.**
   - A run that is stopped from outside is recorded as not run. Its report says that no render trace was kept. It comes to me before a second start.
   - If the rows' brief gives the runner a limit, the limit lies above the suite's own bounds taken together, so that a suite that waits in vain ends by its own VOID and keeps its trace. The suite's line in the brief names the limit and how it was reckoned (ADV-2026-11-29-21 item 7).

8. **The order.**
   - the form's next amendment, with item 4's text, item 3's pair and E-1's string, before the code;
   - the worker's commit;
   - its push runs green;
   - the reviewer's narrow read: each pair by byte, `node --check` on both suites, and §7's count. By my reading every pair changes a line in place, so the counts should not move;
   - C-E1 and C-E2 once each at that head, at the port in their turn. ADV-2026-11-29-18 item 8 stands.

9. **A rule for this piece, so that the round of words ends.** From the narrow read of this commit on:
   - A finding that changes only comment or README words, and comes with its pair, does not hold the rows. Such findings are collected and applied in one words commit after the rows have run. The reviewer then states that no code line of either suite differs from the head the rows ran at.
   - A finding that changes a code line, or that is on a ruled text, still comes to me before the rows.
   - ADV-2026-11-29-19 item 1 said that the rows run at the head that merges. That stays for every code line. For comment and README words I relax it here, for this piece only.

10. **The reviewer's next free turn goes to PR 359's recompute, before this narrow read.** PR 359 is first in the merge order, and its measurement has been filed since 34fa8d3b. If something that I do not see holds the recompute, tell me.

11. Nothing here is reserved.
