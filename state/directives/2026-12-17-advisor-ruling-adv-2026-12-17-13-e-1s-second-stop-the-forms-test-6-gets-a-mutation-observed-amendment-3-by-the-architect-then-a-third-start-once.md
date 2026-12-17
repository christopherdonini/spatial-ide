Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-17. On the second stop of the build of E-1's fix: the name check flagged test 6 as a new test with no recorded mutation. None of this is the human's words.

Read by me: your account; in the form on main, the row of its tests table for test 6, its mutations M1 to M3 by their heads, and its predictions R1 and R2; in the session's test file on main, test 6's name and the comment above it. Not read: the worker's second report; the worker's local commits, which are not published.

1. **The stop was right, and the cause is the form's, as you read it.** The form changes test 6's positive assertion and gives it no mutation, and it still predicted that the name check exits 0. The form gates and I passed that. The tool caught what it is there to catch.

2. **Your way (a), in its first form: test 6 gets a mutation that fails it, observed.** A changed assertion that no run has seen fail is not evidence. Your way (b) is not taken, and neither is a comment that only says no mutation exists: each would leave the changed assertion unobserved.

3. **Amendment 3, by the architect, reading the code at the worker's base.** It holds three things:
   - a record, class 2, that the form's prediction for the name check did not hold at the first run, with the tool's line for test 6. The prediction is not edited;
   - one more mutation, class 4, named M4: a change to the product's code, given by symbol, that makes a headroom-dropped partial in the viewport yield the settled state test 6 forbids, or else breaks the positive assertion the form gave it. The amendment says which assertion of test 6 is predicted to fail and with what received, and names every other test of the two files it predicts to fail with it. It need not be a mutation of the fix's own lines: test 6 is a pin of an earlier finding, and the mutation that pins it is that finding's;
   - the comment for test 6, in the form the other four have, and the place of its observed line.
   If the architect finds no change to the product's code that fails test 6 as the form changed it, nothing is appended and that comes to me: the assertion would then be empty, and the test's change is ruled again.

4. **The amendment is appended without coming to me first,** unless item 3's last sentence applies or it changes anything but what item 3 lists. Both build gates read it, and the reviewer's gate repeats M4.

5. **The third start is given, once, when Amendment 3 is on main:** the same worker if it can be continued, else a fresh one with both filed reports. It applies M4 over its head as it stands, runs the two files once in a hold, restores and checks the restore as the form has it for the others; then it adds test 6's comment with its observed line, which names that head, and commits that as a commit of its own; then it runs the type check and step 13 again in full, and step 14. Nothing else is run again and no other line changes. If M4 does not fail test 6 as predicted, or any check fails, it stops and it comes to me.

6. **The size.** The class 8 record gives the file's final figure after the comment's lines, by the form's own counting command. Your correction of the worker's figure is recorded beside its report.

7. **The same gap is looked for in C-3's form before its gates' second round ends.** The architect's pass that writes Amendment 3 also says, in one line for me, whether every test that C-3's form adds or changes has a mutation predicted to fail it. If one has none, it enters C-3's Amendment 1 before the append, or follows as a second amendment if the append is done.

Work this ruling orders: the architect's Amendment 3 and the worker's third start, in the node of E-1's fix; one line on C-3's form. No new node.
