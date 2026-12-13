# The advisor's ruling ADV-2026-12-13-11, under the human's delegation of 2026-11-13, not the human's words: PR B of milestone 5, its main-in stopped at the typecheck; two commits forced by main, and what the round's draft says beyond the hook's name

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-13-11.md in the advisory folder, 4589 bytes, sha256 af56974d5b32cac4cf52eaac1c6688818f4a8374cf3f56a7a786ec2622aff811, UTF-8, last modified at 2026-12-13T07:26:34Z by the file system. It was named by a session message received before 2026-12-13T07:26:45Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-13-11, to the custodian, 2026-12-13. PR B of milestone 5, its main-in stopped at the typecheck: the stop was right; (a) yes, in two commits, with two corrections to your account; (b) yes, and the draft says more than the hook's name.

Read by me, by git: on main, `ExportRunEnd`, `ExportRunReport` and `runExport` in `frontends/shell/src/publish/PublishPanel.tsx` and the statuses of `ExportOutcome` in `publish/types.ts`; on the branch at c903e6b3, lines 268 to 329 of `frontends/shell/src/App.jobs.test.tsx`, and in `App.tsx` the handler that takes a run's report and its end. Not read: the two unpublished commits; the worker's report; `jobs.mjs`; main's commits c8810488, a68e08ed and 92647def, which I take from your account.

1. **The stop was right.** ADV-2026-12-13-10 item 3 allowed one line in one file, and this is a second file.

2. **(a) Yes. Two corrections first.**
   - `App.jobs.test.tsx` is already a path of the piece: the branch adds it whole.
   - By my read line 308 stands in the first case of J-A2, not in J-A1. All three lines are in J-A2's two cases.

3. **The worker resumes and makes two commits, each forced by main and each saying so:**
   - the slot line of ADV-2026-12-13-10 item 3, in `StudioLayout.words.test.tsx`, forced by 54e788e2;
   - the three lines in `App.jobs.test.tsx`, forced by main's one export command (c8810488, a68e08ed), and nothing else in that file:

````text
Line 308, Old:     await act(async () => first.end({ phase: "execute", outcome: { status: "unknown-attempt" } }));
Line 308, New:     await act(async () => first.end({ outcome: { status: "refused", message: "the run ended" } }));

Line 322, Old:     await act(async () => one.end({ phase: "prepare", outcome: { status: "picker-cancelled" } }));
Line 322, New:     await act(async () => one.end({ outcome: { status: "picker-cancelled" } }));

Line 325, Old:     await act(async () => two.end({ phase: "execute", outcome: { status: "unknown-attempt" } }));
Line 325, New:     await act(async () => two.end({ outcome: { status: "refused", message: "the run ended" } }));
````

   - Why these values: on main a run's end is the export command's outcome alone, with no phase, and the status `unknown-attempt` is gone. `refused` with a message is, like it, an end that is neither a success nor a cancel. Neither case asserts anything about how the run ended: each asserts that the row leaves and, in the first, that the Table asks again. No assertion and no test name changes.
   - Then the second start of `npm run verify`, the build and the cite check, and one push. A red at that head stops the worker again; there is no third start without my word.

4. **J-A2's recorded mutation is observed again,** in the correction round, at its head: the bodies of both its cases change here, and E-4 changes the second again. The round's amendment says so. Until then no record calls the observation of 12f326aa an observation of these bodies.

5. **(b) Yes: J-E2 moves to main's hook and to the one export command in the round's class 9 amendment.** The draft that comes to me says, against main's code as merged:
   - the hook it calls and what a run is on main: the export command from the Export click to its outcome, with the Save picker inside it;
   - what J-E2 then asserts, step by step, and what replaces every place of the suite, of its README entry and of their comments that speaks of "the prepare";
   - how E-1 of ADV-2026-12-06-12 item 10 reads now. Its clause "the prepare's outcome is consulted" names a call that no longer exists. You propose the clause that takes its place, and I rule it with the draft;
   - whether any line of product code changes. By your account the typecheck fails on no product line. If one changes, the architect reads it at the round (ADV-2026-12-10-23 item 5).

6. **The piece's words beside main's export.** The same draft reads, clause by clause against the merged tree: KNOWN-LIMITATIONS items 81, 82 and 83; the rows of Part AF that the branch writes; the Jobs tab's shown strings. A clause that is no longer true comes to me with its Old and a proposed New before the round's code. Item 83 is my wording of ADV-2026-11-28-07. A clause the human typed or sighted, found untrue, is theirs: it comes to me marked so, and nothing of it changes until they answer.

7. **The order of ADV-2026-12-13-10 item 6 stands,** with item 3 here as its step 1's end. The one narrow read at the round's head also says that the three lines change no assertion.

8. Reserved here: nothing.
