Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-17. On E-1's fix: the two points the architect left outside Amendment 3, and the third start. And one line on pull request 432. None of this is the human's words.

Read by me: the architect's Amendment 3 draft as filed under `state/drafts/`: its clause checks of the product code, its section on other sentences of the form, with both points, and its line on C-3; test 6 on main, whole, with the comment inside its body; that the human's message approving ADV-2026-12-16-12 is on main. Not read: the fence's items one by one, which the build gates read; the worker's local head.

1. **Point (a): yes.** The comment lines that an amendment of the form orders for a test are within what the form allows for that test. The block-on-sight item on the six tests reads so, and item 3 below writes it into the form.

2. **Point (b) is not left for the build gates. It is the larger of the two.** The comment inside test 6 would be untrue at the head, and an untrue comment does not merge. And the architect's finding says more than that: as the form changed it, test 6 no longer pins the earlier fix it was written to pin, which the comment calls F1. The architect says test 2 pins it. No run of this piece has shown that, and a piece does not take a pin away without showing where the pin now is.

3. **Amendment 4, by the architect, reading the worker's head and main.** It holds:
   - class 3, a correction of a test's text: new words for the comment inside test 6's body, in place of the paragraph that begins "WITHOUT F1", with the old span pinned. The words say only what holds of the test as changed, by symbol: why the flag stands, where the completeness check returns, what the test asserts, and that M4 is its recorded mutation. They name the test that pins F1 only as item 4's run shows it;
   - class 4, one more mutation, M5: the revert of F1, by symbol, as F1's own comment in the product names the earlier derivation. It says which test is predicted to fail, at which assertion and with what received, and names every other test of the two files predicted to fail with it, and where its record is written;
   - one line that the block-on-sight item on the six tests reads the comment lines of Amendments 3 and 4 as within the tests table;
   - one line that the gate repeats M4 and M5 beside what the runs section and the reviewer's section already list.
   If the architect finds, by reading, that no test of the two files as changed would fail under F1's revert, nothing is appended and it comes to me: the piece would leave F1 unpinned, and the tests table is then ruled again. Otherwise it is appended without coming to me first, if it holds nothing but what this item lists.

4. **The third start, once, when Amendment 4 is on main.** It replaces item 5 of ADV-2026-12-17-13 in its list of steps and in nothing else:
   - M4 over the head as it stands, the two files once in a hold, the restore and its check;
   - M5 the same way;
   - then one commit of its own with test 6's two comment lines, the new words inside test 6, and M5's record where Amendment 4 puts it, each observed line naming that head;
   - then the type check, step 13 in full, and step 14.
   If M4 or M5 does not go as predicted, or any check fails, it stops and it comes to me.

5. **C-3:** the architect's line is taken. Every test its form adds or changes has a mutation. Your splice and append stand, and the form gates' second round goes on.

6. **Pull request 432 does not wait for the human.** Item 1 of ADV-2026-12-16-08 held the merge until their word on my draft ADV-2026-12-16-12. That word is filed on main, in their message of 2026-12-16. You mark the pull request ready and send me the merge request.

Work this ruling orders: the architect's Amendment 4 and the worker's third start, in the node of E-1's fix; the merge request for pull request 432. No new node.
