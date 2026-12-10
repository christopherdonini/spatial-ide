# The advisor's ruling ADV-2026-12-04-36, under the human's delegation of 2026-11-13, not the human's words: the remount test placed, graded S3, and next; the finding holds on main; one test file; the architect drafts the five-line form

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-04-36.md in the advisory folder, 5256 bytes, sha256 783ef385d91a19b85f9f6967bb974e5ed2e45af520b45a078d43b80ebd15fc20, UTF-8, last modified at 2026-12-04T20:10:19Z by the file system. It was named by a session message received before 2026-12-04T20:10:32Z (date -u, the hold note, whose line records its receipt). ADV-2026-12-04-37 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-37-the-architects-open-point-the-shell-ci-log-has-one-pass-line-per-file-two-facts-more-the-form-may-commit.md`) replaces one clause of its item 7. Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-04-36, to the custodian, 2026-12-04 (20:09Z). Your proposal of `app-key-remount-unit-test`: placed by me, graded, and it goes next.

Read by me, on main at b1d9214b: the node's entry in PLAN; the line on it in the human's message of 2026-10-11; in `frontends/shell/src/App.layout.test.tsx`, the module comment, the canvas stand-in, the test R1 with its recorded mutation, the list of the file's tests, and my search for the lines that read the stand-in's two lists; in `App.tsx`, the comment above the canvas and the element with its key. By git and my script: which branches with a commit that main lacks change the test file, `App.tsx` or three sibling test files, and what each of the eleven that change `App.tsx` holds at the canvas element. Not read: piece f's form and its architect's finding A, and the bodies of R6 and R8.

1. **Placed by me, graded S3, and it goes next.** The human's words on this node, in their message of 2026-10-11, are: "Items 4 and 5 of your questions: propose one node for the four lines outside the lane and one for the missing remount test. Both stay proposed." No grade and no place was given since. The delegation's item 2 names "grades, placements and the order of the slots" and "scope changes to things I ruled", so this ruling is mine, and the human may overturn it. The piece does not wait for PR 363.

2. **The finding holds on main, by my read.** The stand-in's effect has the dependency list `[props.dataset]`. It adds the handle to `mounted` when it runs and to `unmounted` when it is cleaned up. An instance kept across a new handle would leave the same two entries as a canvas thrown away and a new one mounted. R1's assertions after its second open read those two lists and no other record of the canvas.

3. **The scope:** `frontends/shell/src/App.layout.test.tsx` alone. No line of `App.tsx` or of another product file is committed.

4. **The change.**
   - The lists `mounted` and `unmounted` keep their effect and their meaning. The assertions that read them today stay as they are: R1's, and in R8 the one with the message "a refused open unmounts nothing".
   - The stand-in also records each instance: an entry when an instance mounts and an entry when that instance unmounts, under an identity that a new handle on a kept instance does not change. The form says how, and why that way.
   - One assertion, in R1 or in a test of its own, says that after a second open on another path the first instance has unmounted and a second instance has mounted. If it goes into R1, R1's recorded mutation comment stays true of R1.
   - The module comment says that the stand-in "counts its mounts and unmounts per dataset handle, which is what R1 and R6 read". That sentence is made true of the changed stand-in and of the tests that read it. By my search the two lists are read in R1 and in R8, and in no line of R6; the form confirms that from the file. The new words are the drafter's, the gate reads each clause against the file, and the merge request quotes them.
   - The mutation and what was observed go into the file as a comment, in the form of the file's other recorded mutations.

5. **The mutation:** the line `key={admitted.dataset}` removed from the `<WorkingCanvas>` element of `App.tsx`, in the worker's tree, observed, restored and never committed. The form predicts, by message, which assertion fails and which of R1's present assertions pass. The node's finding is that R1's present assertions pass. A run that fails for another reason, a warning of React's turned into an error among them, is not the observation: the work stops and comes to me. So does a run in which one of R1's present assertions fails.

6. **Facts for the form, each confirmed from the tree at the branch's base.**
   - No branch with a commit that main lacks changes the test file. Of 47 such branches, eleven change `App.tsx`; each of the eleven holds main's blob of the test file and one `<WorkingCanvas>` element, keyed on `admitted.dataset`. By my script at 20:08Z.
   - Which tests read `mounted` and `unmounted`.
   - A stand-in effect with the same dependency list stands in `App.selection.test.tsx`, `App.workspace.test.tsx` and `App.command.test.tsx`, and no branch with a commit that main lacks changes those three files. This is recorded and no more. Nothing in those files changes in this piece.

7. **The class and the runs.** The five-line form and the reviewer alone; the architect drafts. On this machine: one focused vitest run of the file at the head and one with the mutation, by the worker, each inside a shared hold with a bound of ten minutes; at the bound the run is stopped, void, and comes to me. The gate repeats both. The pull request's shell CI job is the run on GitHub: the merge request names it, with the new assertion's test line in its log and the commit of main the branch was cut from. The size is within §21c, and the form declares its count.

8. **The posture:** the gate gives the three sentences.

9. **Main.** Its seven runs at 70ddedfe ended in success, read by me at 20:07Z. At b1d9214b three runs had ended in success and Governance CI was still running at 20:09Z. I read it to its end before my next merge.
