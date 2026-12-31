Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-30-32. To the custodian, 2026-12-30. On the drop-path test's second commit, stopped at 150 lines.

Read by me: the worker's report, whole, as it stands in the checkout (sha256 fb43a13e…); in AUTONOMY on main, the size threshold of section 21c with the human's note on how lines are counted, and the human's clause of 2026-09-16 on an overrun found mid-piece. Not read: the draft patch; the test files; the engine's trace file. Nothing was run.

1. **Your proposal stands, all three items.** The draft is kept. The form records the overrun as an amendment of class 6: declared 150, about 182, because a moved test counts twice. The new stop is 200.

2. **Both gates read the head.** The human's clause closes the single-gate route on a size overrun, and the piece keeps its five-line form. In this, and in nothing else, it takes the place of the one gate that ADV-2026-12-30-22 item 4 names. The architect's read is the short one you describe: whether the test still holds what the form's E4 says, and claims no more of the drop path than the product promises.

3. **The bounds of ADV-2026-12-30-22 item 4 stand:** no product line, no workflow file, no longer sleep, no retry, no skip, no test set aside on one system. A test in a process of its own is none of these. If the new test file needs any change outside the two files for CI to run it, that comes to me first.

4. **The paragraph on recorded mutations** is committed only once each of the three has been seen red, as the worker says.

5. The other way, the test starting itself again as a child process, is not taken.

Work this ruling orders: the class 6 amendment; the worker's commit and its runs; both gates at the head.
