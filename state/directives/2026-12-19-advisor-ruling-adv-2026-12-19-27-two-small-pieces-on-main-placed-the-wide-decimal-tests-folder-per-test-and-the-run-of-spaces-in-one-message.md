Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-19-27. Two small pieces on main placed: the wide-decimal tests' folder per test, and the run of spaces in one message of the engine.

Read by me, on main at 0a5aa045: the message literal in `build_index_observed` in the engine's dataset source, and, by search of the engine, the kernel, the shell's source, the documents and KNOWN-LIMITATIONS, every other place where its words stand. Not read: the wide-decimal test file's fixture code; which tests assert the message.

1. **Both are placed now,** each as a five-line piece with the reviewer alone and its own pull request against main. Neither touches `release/v0.2`.

2. **The tests' folder** (node `engine-wide-decimal-tests-temp-folder-per-test`). The engine's wide-decimal test file alone. Each test makes its fixtures in a folder of its own, cleared first, as the kernel's tests do. No assertion changes and no test is added or removed. The file's tests are run once, green, inside a shared hold. It goes at once.

3. **The message** (node `build-index-observed-message-literal-run-of-spaces`). The text is ruled here, so it does not come back to me before its merge unless item 4 applies.
   - Before, in the literal: `, so there is nothing to`, then 22 spaces, then `index in this slice`.
   - After: `, so there is nothing to index in this slice`, with one space. No other byte of the file changes: one line, one in and one out.
   - It is the text the function's own doc comment already gives as its example.

4. **What its form finds first, by search:** every test that asserts the old text, and every document that quotes it. A test that asserts the old text changes with it, in the same commit, and the form names it. If KNOWN-LIMITATIONS, the walkthrough or a string the human approved quotes the old text, the piece stops and comes to me.

5. **Its order against the NaN containment,** which changes the same file. The two are never open on that file together. If this piece's pull request has merged before both NaN form gates pass, the NaN build's branch is cut from main after it. If the gates pass first, the NaN build does not wait, and this piece is made after the containment has merged.

Work this ruling orders: two five-line forms, each committed before its change; two pull requests against main, each with the reviewer's gate.
