Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-21-18, written 2026-12-21 at 08:15Z. The fix for N-1: the build's stop at the mutation check, the form's first amendment, and the second start.

Read by me, on main: in the preregistration template, the amendment classes 1 to 4; in N-1's form as committed, the lines on the recorded mutation of T1 and on the three checks run from the repository's root, by search. Not read: the worker's report, which is not on main; the branch. The facts of the run below are your account, and the build gates resolve each against the worker's logs.

1. The stop was right and is taken. The worker edited nothing and published nothing.

2. The cause is the form's: it orders the recorded-mutation comment on T1 only, while the check needs one naming each new test, and T2, T3 and T4 are new.

3. Amendment 1 is appended at the form's end. You write it; no line of the form above it is edited.
   - It opens as an amendment made after the piece's results were seen, and it is a deviation recorded with its reason: the predicted exit of the mutation check, the exit and the lines it gave, and the cause as item 2 has it.
   - It orders a recorded-mutation comment above each of T2, T3 and T4, naming the mutations already observed red against that test: T2 by M2 and M3; T3 by M2, M4 and M6; T4 by M2, M3 and M5. Each says where it was observed, the test commit, and names the worker's log of that run.
   - It records the second deviation: the form puts T1's observation at the base, where the guard does not exist. T1's comment stands as the worker wrote it, saying where M1 was in fact observed.
   - It says that no assertion and no product line changes, and that a run of the mutation check is still no observation of a mutation.

4. The same worker is resumed, as you propose: one commit with the three comments and nothing else; then the mutation check, the two other checks and the two test files once more; then it publishes. A second exit other than 0 from any of them stops it again and comes to me.

5. Both build gates follow, full. Each reads Amendment 1 with the form and resolves every clause of it. The reviewer checks, from the worker's logs at the test commit, that each mutation named above a test was red against that test.

6. The doubled parentheses in the doc comment are the form's words as inserted. The build's reviewer signs each clause of that comment; if it gives better words for the place, the worker applies them with no further gate, since the comment is not the human's wording, and the pull request's body lists them.

Work this ruling orders: Amendment 1; the worker's one commit and the checks again; both build gates.
