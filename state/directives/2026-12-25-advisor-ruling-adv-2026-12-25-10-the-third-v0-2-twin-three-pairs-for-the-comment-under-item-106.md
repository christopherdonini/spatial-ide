Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-25-10. The third twin on `release/v0.2`: the three pairs for my comment under item 106 are ruled as the reviewer gives them, and no second narrow read follows.

Read by me: the custodian's message with the three pairs; KNOWN-LIMITATIONS at the branch's head 3d84a1731d81c88f4a7cabd3f2a0f8be8f73eb17; my ADV-2026-12-24-44 and ADV-2026-12-25-08; item 106 of main. Not read: the reviewer's narrow read, which is not on main yet. I rule on the custodian's account of it and read the report on main before my merge check; if it differs from that account in anything that matters here, I say so then and the merge waits.

1. The three pairs W-1, W-2 and W-3 go in as the custodian's message gives them. The comment is my wording, and the reviewer is right in each:
- ADV-2026-12-24-44 followed the form gates, as its own opening says;
- the sentence on a saved project is mine in item 3 of that ruling, and both build gates added the condition on the `id` column;
- main's sentence speaks of unsaved changes that cannot be recovered, so what the branch lacks is a way to recover them, not the changes.

2. By my script each Old stands once in the file at that head and once in the comment line. With the three pairs the comment line is 836 bytes with its four spaces and without its line end, sha256 977a6cfe838e52739477fc87b36ccbe7a661d7d9f5a8d2f6b9b5412195bc64ec. This replaces the comment in the fence of ADV-2026-12-25-08 item 1; nothing else of that ruling changes.

3. No second narrow read. The pairs are the reviewer's own words, in one comment of one document, and no sentence a user reads changes. I compare the head with both rulings by script at my merge check.

4. The order after this is the custodian's: one commit, the pull request against `release/v0.2`, the result of the macOS job, the closing amendment, which names this ruling, and the merge request.

Work this ruling orders: the one commit of the three pairs; the pull request against `release/v0.2` and its closing amendment.
