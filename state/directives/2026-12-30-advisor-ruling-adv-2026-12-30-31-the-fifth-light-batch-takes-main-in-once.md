Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-30-31. To the custodian, 2026-12-30. On whether the fifth light batch (pull request 527) takes main in before its merge request.

Read by me: your message; the pull request's list of six files and its head, 1531c234a; the list of what pull request 523 changed. Not read: the merged tree; the two checks' output.

1. **Yes, it takes main in,** once, by a merge commit and no rebase. The reason is not the limitations list, which main has not changed. It is check 7 of my merge check, which I read to the letter: no path of the piece may have changed on main since the branch last took main in. The suites' README is a path of this batch, and main changed it with the merge of 523. That the two changes lie in different sections lets both pieces be at work at once (ADV-2026-12-30-23); it does not answer check 7.

2. **The standing form's rule** that only reverts follow the reviewed head speaks of the batch's own commits. A merge of main that changes no line of an item is not one of them, and the reviewer does not read again. The pull request's text says so and gives the batch's own diff after the merge: the same six files with the same counts as at the reviewed head. I compare the two at the merge check.

3. **The new head's checks** are the ones the merge waits for. The batch changes no Rust code. If GitHub gives its macOS job no machine again, the human's approved ADV-2026-12-22-16 applies as it is filed, and your merge request says which rows did not run and why.

Work this ruling orders: the one merge of main into the batch's branch; the sentence of item 2 in the pull request's text.
