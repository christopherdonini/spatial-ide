# The advisor's ruling ADV-2026-12-04-01, under the human's delegation of 2026-11-13, not the human's words: the node shell-filter-panel-says-applied-after-a-refused-reopen is class (a), change A; the panel's not-applied line; what the form settles; the form drafted now, for both form gates

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-04-01.md in the advisory folder, 6345 bytes, sha256 af7368ca39436c7f455bd0affeece23b3b06b9ce96bb56fb1ef929b0c36c94c1, UTF-8, last modified at 2026-12-04T00:22:35Z by the file system. It was named by a session message received before 2026-12-04T00:29:33Z (date -u, the hold note). It answers the architect's proposal (`state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-class-and-form-architect-proposal.md`). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-04-01, to the custodian, 2026-12-04 (00:22Z). The node `shell-filter-panel-says-applied-after-a-refused-reopen`: its class, its change, and the architect's open points 3 to 9.

Read by me: the architect's proposal, whole, on main at 2f84ce47. In the shell's sources as main has them: `FilterPanel.tsx` from the component's first line to its end, and in `App.tsx` the functions `handleReopened`, `commitFilterChange` and `reportViewportOutcome`, the places that read `activeFilter`, and the comment lines on the refusal recovery; in `viewTransitions.ts` the two filter transitions. ADV-2026-11-16-06 item 2. Main's runs. Not read: the worker's read again (read whole on 2026-12-03); `candidateArmSession.ts`, the two stream managers, `openProject.ts`, the test files and `reopen.mjs`. For those I take the proposal's account, and the gates check it.

1. **The class is (a):** the full form and both gates. The piece changes what the operator is told about whether their filter applies, and it crosses §21c.

2. **The change is A.** The panel says "Applied:" only for a filter that has been sent and issued. Not B: it would switch the operator's cards off without their asking, and a later save would write them so. Not C, for the proposal's reasons.

3. **Open point 3: (i).** One line while the mark stands, whether the first look is still under way, was refused, or ended in another way without being issued.

4. **The line's words** (open point 4). They are mine under the delegation. The string is a P6 placeholder like my other strings, and the P6 sight list gains its line. I do not rule whose words P6's are.

````text
Saved with the project, not applied: {predicate}
````

   - `{predicate}` is the filter's predicate text, as the Applied line shows it.
   - While this line shows, the Applied line does not. The element's class name is the form's.
   - The piece adds no other string the operator sees.

5. **Two things the form settles, from my read of the code.**
   - **Which object carries the mark.** In `handleReopened`'s branch for saved cards, the ref takes the result of one call of `combineClauses`, and the view's filter is the result of the reducer's own call for `filter.clauses.set`. By my read these are two objects. In the other branch, a saved filter with no card, they are one. So the form says which object is marked, and how the panel's rule and the clearing each reach it. T-R1 and T-R2 each run in both branches.
   - **Each place that can clear the mark.** The form lists each call site that sends a request carrying the ref's filter, and says of each whether an issued outcome there clears the mark. The proposal's list (the first look in either arm, a baseline pan, a refill) leaves out the re-issue that `applyFilter` makes after a refused Apply. By the proposal's §1, after a reopen into the state that re-issue carries the saved filter. After a first look refused by a transient code it may be issued, and the data then shows under the saved filter. The form gives it a test, or the gates say by reading that it cannot be issued there.
   - The falsification gets its mirror: the panel shows the not-applied line for no filter whose request was issued.

6. **The doc comment of the `appliedFilter` prop** is true after the change. Its words are the worker's, and both gates read them.

7. **Item 85** (open point 5). Its words come to me when the branch is built, with each Old as main has it then: the two sentences and the comment clause the proposal names, and whether "with no notice about the column" stands. They go on the branch as one commit that changes `KNOWN-LIMITATIONS.md` alone, before the reviewer's build gate, which checks each sentence against the code and its runs (ADV-2026-12-03-27 item 6). The architect's build gate is not run again for that commit.

8. **E-REFUSED's route** (open point 6). The worker reads the kernel's reopen first, and the form records the route and its predicted outcome before code.
   - First choice: the suite edits the clause and filter text in its own saved project file to name a column the file lacks, if the kernel's reopen takes the edited file. That is what a project saved before PR 381 looks like to the reopen.
   - Second: the re-link slot. The form names which slot it means; PR 363's is not on main.
   - If neither reaches the state, it comes to me.
   - The step runs on the suite's own store and edits the suite's own project file, no other.
   - If the map stays empty after Clear in the default arm, that is a finding and comes to me before anything is changed for it.

9. **The worker** (open point 7): worker-high.

10. **Left out and named** (open point 8), in the source comment and on the PLAN node, and the form's §1 says the piece fixes none of them: the empty map; baseline's repeat; a card still shown switched on; the Table and Export scopes, which read the view's filter; a scan that fails after an issued mint; a late first-look rejection beside a new filter; the candidate session's `currentFilter` divergence.

11. **The suites and the bounds** (open point 9).
    - `reopen`, `filter-panel`, `command-bar`, `project` and `regression`, once each at the final candidate, in one series that starts with the debug build by hand (ADV-2026-12-01-20 item 3). `selection` and `recording` are not run for this piece.
    - M1 is observed once: one `reopen` run on a tree that carries it, recorded in the series report.
    - Bounds: the debug build 45 minutes. Each suite twice its wall time in the last filed green run on main's tree, rounded up to five minutes, and at least ten. Each mutation's focused vitest run ten minutes. The full vitest suite twice its last filed time, rounded up to five minutes.
    - At a bound the run is stopped, recorded as void with what was running, and comes to me. A red comes to me. No run is started a second time without my word.

12. **The posture.** Each gate gives the three sentences. A "changes" or a "cannot say" brings the piece to the human.

13. **Its place.** On main, S3, not behind PR 363. The form is drafted now and goes to both form gates. It comes to me before them only with a question.

14. **Main's runs** at 3debf439 (seven) and at 97167d8f (four) ended in success, read by me. My pace allows the next merge.
