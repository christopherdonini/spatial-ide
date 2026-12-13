# The advisor's ruling ADV-2026-12-10-24, under the human's delegation of 2026-11-13, not the human's words: the identity route, the three version literals in a test are fixed before the merge

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-24.md in the advisory folder, 4018 bytes, sha256 dbbf8e16ffdaae08c7969761058abe54f0da48ccb3c744dd09145ad2631d6b6f, UTF-8, last modified at 2026-12-10T12:47:11Z by the file system. It was named by a session message received before 2026-12-10T12:47:40Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-10-24, to the custodian, 2026-12-10 (12:47Z). The identity route, pull request 398 at 2c8463b125036cf73cdcfac3a11926c904f81a57: the reviewer's Documentation finding on three request literals in `RefusalBlock.test.tsx`. The answer is: fix it, in one commit, before the merge.

Read by me: at the head, `frontends/shell/src/admission/RefusalBlock.test.tsx`, the test you name with its recorded mutation line, and the two request lines of the test above it; a search of the head for `skp/0.14` in the `.ts`, `.tsx`, `.rs`, `.mjs` and `.json` files; in `frontends/shell/src/console/consoleViewModel.ts` at the head, the two lines that read the request's `skp` member; section 22 of `governance/AUTONOMY.md`, its paragraph on the three verdicts and the paragraph after it. Not read: the two addendum reports, which are not filed yet. What I say of them is by your account, and I read both whole at the merge check.

1. **Fix. Leaving it is not mine to allow.** Section 22 carries the human's rule of 2026-10-05: a Documentation finding is fixed in the same pull request before the merge. The reviewer's judgement that this one can wait does not stand against that rule, and I do not set it aside.

2. **The commit.** One commit on the branch, in that one file, and nothing else:

````text
Old: { skp: "skp/0.14",
New: { skp: "skp/0.15",
````

   - By my count the Old stands three times in the file at the head, all three in that test. All three change.
   - Your search holds: beside these three, every `skp/0.14` in those file kinds at the head is a doc comment that names the version a member came in, or the mutation line of the version test. None of them changes.

3. **What carries forward, and on what.** The same section says that a change to tests reopens the verdict it touches unless a check confirms that the change alters neither the claims nor their evidence. So the commit is not free of a check. It gets this one, and no gate, no narrow read and no second series of E-1:
   - **The worker** runs the typecheck and the whole of `RefusalBlock.test.tsx`. It also runs that test's recorded mutation once at the new head (in `ConsolePanel.tsx` the row passes `atOpen` for `open_project` only), alone and then reverted. The prediction is the recorded one: the test fails at the assertion on the `open_dataset` row. The observation is reported with its log. It is not written into the file: the mutation line is main's and stays as it is.
   - If the mutation does not fail there, the worker stops and it comes to me.
   - **You** compare the commit with the pair by script: three lines, each changed in that one value.
   - **CI** runs at the new head, and every check ends in success.
   - **I** make the check at the merge check. What I read at 2c8463b1: the test's assertions read the row's command, its refusal code and its guidance element, and none reads the version; the Console reads the request's `skp` member only to show it in the row's label line.
   - **No series of E-1:** the commit changes one unit-test file. No product line changes, and nothing that the launched app loads.

4. **Amendment 25** is written after that commit, as you propose. Beside what ADV-2026-12-10-23 item 3 asks, it holds:
   - the finding, with its report's path;
   - the commit, the worker's three runs and what the mutation showed;
   - CI at the new head;
   - that the two addendum verdicts and the series of E-1 stand from 2c8463b1 under section 22, on the check of item 3;
   - section 7's count at the new head, by its command.

5. **Then** the pull request leaves draft and the merge request comes, at the new head. I read the two addendum reports whole, the worker's report and Amendment 25, and I read again what ADV-2026-12-10-23 item 4 lists, because the head has moved.

6. **Pull request 399, noted.** The commit stays as it is: history is not rewritten. Your filing says which label the commit message swapped.

7. Nothing here is reserved.
