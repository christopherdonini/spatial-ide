Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-20-20, written 2026-12-20 at 18:27Z. The piece recentre-stall-three-observations: S1's stop on the form's §8 item 1 (a hit of the release bundle's check on the new line prefix); one corrected site inside the form as written; what happens if the hit stays.

Read by me, from the repository's objects at the worker's local commit 027c0b1ce894a65807ab900be9786068c010f00f: the watchdog's file, the new trace file and the build gate's file, each whole; the piece's difference in the canvas component and in the release bundle's check; the list of the files changed from B with their counts; every line of the shell's source outside its tests that names the gate's call, by search. In the form: §2.1, §2.5, §4's table for the watchdog's tests, §8. On main: the line of the shell's package file that defines its full check, and the line of the shell's CI workflow that runs it. Not read: the worker's hand-back, which is not filed yet; the build's log; the bundle. Nothing was run by me, so item 2 is a reading of the code and not a diagnosis.

1. The stop was right. A hit of that check is §8 item 1. Nothing is pushed, and the check was not edited. Way (c), a narrower check, is not taken, now or later: the form says a hit is real.

2. What I read. At that commit the shell's source outside its tests calls the gate 39 times. In 38 of them the call is the whole test of its statement: an if on the call or on its negation, or the test of a conditional value. One of the 38 is the piece's new effect in the canvas component; the other 37 are on main, where the check is a step of the shell's full check that CI runs, and it passes there. The one call that is not the whole test is the new one in the watchdog's end function, where the phase is compared first and the gate's call is the second operand of an "and". The effect in the canvas component tests the call alone, and by your account its emitter is absent from the bundle. So the lead is the shape of that one test, not the gate.

3. The correction, inside the form as written. §2.1 says the first statement of the end function tests the gate and the phase. The first statement tests the gate's call alone, as every other site does, and the phase is tested inside it. Outside that test the function is as it was. No form text changes, and no amendment is owed for it: nothing of §2 or §8 is changed.
   - It is a new commit on the local branch. No commit is amended and nothing is rebased.
   - Tests T1 to T4 are run again, and mutations M1 to M4 are observed again at the new head, because the lines they change have moved. The other mutations stand as observed, each with the commit at which it was seen, where the new commit does not change their files.
   - Then the full check of the shell from the start, inside a hold, and the scripted count of §7.

4. If the release bundle's check passes: S1 goes on to its end and the branch is pushed. The worker's report and the pull request's body say plainly that a hit was met at 027c0b1ce894a65807ab900be9786068c010f00f, never pushed as a head, what the corrected site is, and that the check then passed. Each code gate says whether the site meets §2.1 and §2.5, and reads the release bundle's check at the head it reads.

5. If the hit stays: the piece stops again with nothing pushed, and the architect reads ways (a) and (b) against §2.1, §2.5 and the gate's own file before I rule. Not before: one small commit and one run answer it sooner than a read does.

6. A lead, not ordered here: the gate's file does not say that its call must be the whole test of a statement for the release build to drop the guarded code. If item 3 confirms it, record it with the piece's record at S4 as a lead for a later piece on that file's comment. The file is outside this piece's Scope.

7. Nothing here is reserved. No dependency, no string the app shows.

Work this ruling orders: the corrected site as one new commit, T1 to T4 and M1 to M4 again, the shell's full check and §7's count; then S1's end and the push, or the stop of item 5.
