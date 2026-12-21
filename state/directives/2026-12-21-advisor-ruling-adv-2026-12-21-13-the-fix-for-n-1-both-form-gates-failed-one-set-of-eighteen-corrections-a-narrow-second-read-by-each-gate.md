Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-21-13, written 2026-12-21 at 05:55Z. The fix for N-1: both form gates ended FAIL; one set of corrections is ruled, then a narrow second read by each gate before the form's commit.

Read by me, on main: the architect's form gate report, its verdict and mapping, its section on the residual and item 89, its six findings and its corrections C1 to C8 with C6 in two parts; the reviewer's form gate report, its verdict, its six findings, its seventeen corrections and its departures. By git at d274603b6d5875df81dde83413f98f32f042f15e, in the shell's App file: the doc comment above the handler of a Recover reply, and the line that clears the map-request refusal. Not read: either report's steps and list of files read; the form as built, beyond the lines the corrections quote.

1. Both gates are taken as they ended: FAIL, each for the same three blocking faults, with the reviewer's restore check as a fourth. Both say that my ruling ADV-2026-12-21-09 is entered in full and, on each of the three parts of the security posture, that the piece changes nothing.

2. One set of eighteen corrections is applied to the form by script, each OLD found once, in the words of the gate named and no others.
   - From the architect's report: C1, C2, C3, C4 and C8.
   - From the reviewer's report: 1, 2, 4, 5, 6, 9, 10, 12, 13, 14, 15, 16 and 17.
   - Not applied, because the other gate's words are taken for the same line: the architect's C5, C6a, C6b and C7; the reviewer's 3, 7, 8 and 11.

3. Where the two gates gave different words for one line, my reasons.
   - The residual, in the form's clause and in the doc comment the build writes: the architect's C1 and C2. They say when the reply is dropped by the one condition the guard tests, another open admitted before the reply lands, and they name the cases in which nothing is dropped; item 89 needs both. In the doc comment they also give the last clause its subject again, the open on the map. As the comment stands on main, what that first look can clear is the refusal of the recovered filter's request, and C2 says "that refusal", which meets the reviewer's point that "it" would read as the record.
   - The two booleans: the architect's C3 for the sentence and C4 for the invalidator; the reviewer's 4 and 5 for the test that reaches the case and for M6.
   - M5: the reviewer's 1, with its 2, which makes the fourth test's refusal one that puts the panel in the refused state.
   - M2 and M3, and R1's file set: the reviewer's 9, 10 and 14, which say where the fourth test fails and which file R1 runs.
   - The Authority line: the architect's C8, which also names item 3 and says that its words are not landed.

4. The second attempt of each gate is a narrow read by the gate's author of the corrected form: the eighteen changed places, each against the code, and whether they agree with each other. In particular C3 with the reviewer's M6, and C1 and C2 with each other. Each says PASS or names a finding, and says again on each part of the posture whether the piece changes it. Both PASS before the form's commit. A finding comes to me.

5. Item 89's words stay mine and come before the build gates, as one fence line for the heading with its bold markers and one for the text, which the reviewer's correction 13 now makes the form's condition.

6. The departures are notes: two early commands of the reviewer changed folder, against its brief; and its scripts are named by path, size and sha256 in place of their text. The same holds as in ADV-2026-12-21-12 item 5.

7. Nothing is built before the form's commit.

Work this ruling orders: the eighteen corrections applied; the two narrow reads; then the form's commit and the build.
