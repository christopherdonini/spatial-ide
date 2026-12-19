Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-19-30. The wide-decimal tests' folder per test, pull request 459: the reviewer's two findings, and what its body says before it is readied.

Read by me, on main at 658add7c and on the piece's branch at 975cdfb2af61d87ae50d1ace9dd10a5424cfb6b9: the reviewer's report, its verdict line, its findings and its posture sentences; the form's five lines; by diff from the merge base, the file's counts and each comment line the commit changes. Not read: the worker's report and its logs; the rest of the diff.

1. **D-1: the module's doc comment line stays as the commit has it.** It lies outside the form's Scope line, and the reviewer is right to say so. It also is right that the line as it stood would be untrue of the changed code, and was untrue before. A piece does not leave a comment it has made untrue; that is the lesson of the wide decimal's own build gates this morning. The line is not reverted. No re-gate.

2. **The pull request's body takes two additions before it is readied.**
   - The reviewer's sentence, as proposed: "One line outside the form's Scope line changed: the module doc comment now says each file is written under the test's own temp folder; the old words (this run's own temp folder) were untrue at BASE, where every run shared one fixed folder."
   - For E-1: the command the worker's tests ran under, its exit code as the worker's log ends, that it ran inside a shared hold, and that the format check is the pull request's own check.

3. **The reviewer's report.** The three defects the custodian names in it are recorded in the filing note; none changes its verdict. Its bounds script ended in failure on the one line of item 1 and on nothing else, by the report's own account in its verdict line.

4. **Then the merge check.** When the pull request is out of draft with the body so amended, I check it and merge it.

Work this ruling orders: the two additions to the pull request's body; the pull request readied.
