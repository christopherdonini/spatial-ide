Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-26-18. Item 100 of `KNOWN-LIMITATIONS.md` on `release/v0.2`: the one sentence on memory after reloads, fenced, with its place and its source comment.

Read by me, on main at 3ef710cd4dc764b73ab17bd24dcb063f1de1f9c4: the reviewer's signing report, whole; Part B of the architect's paper, with its clause table. On `release/v0.2` at 03ac70f5cbaffb59cf384c5bc53a38c67ea138ba: item 100 whole with its comment, and that the two sentences between which the new one goes stand there once, one after the other. Not read: Part A of the architect's paper, the run's logs, the driver.

1. The sentence. It is the reviewer's, seven clauses signed true, with the reviewer's change of "once at rest", and with one word more: "test" after "In one". The reviewer's report says of "In one test run" that it is as true, since a script drove the run; I take it because it tells a reader that no person met this. 247 bytes, sha256 eae5a542703a0ae3d35e2599d8117f9ae49139784cffe5c2138ccf8e55689ded:

```
In one test run on a development build, in which the window was reloaded before each open of the same file, the app's own process, once the window had been left alone for a while, held more memory after each further open than after the one before.
```

2. Its place: the one the reviewer names. It goes behind the sentence "The reloaded window cannot close what the earlier window opened." and before the sentence that begins "Closing the app frees the project;", with one space on each side. No other word of item 100 changes, and no "because" or "so" is added.

3. The source comment. The item's comment stays as it is. A second comment goes on a line of its own right under it, indented as it is. Its words are mine, put together from the reviewer's list for the source comment, so the narrow read of the piece that enters them signs each of its clauses. 699 bytes, sha256 cbcd7862f0f1a8e8bcfa59437281f33d740cef5883a08ec3298851f95ac7663d:

```
<!-- The sentence that begins "In one test run on a development build" is the advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-26-18 on the architect's draft with the reviewer's change of words. It is from one run of eight opens on a build of release/v0.2 at 18036c1e, in which a script reloaded the window and opened the file through the development hook, not through the file dialog. The run showed no cause. The reviewer signed each clause against the run's logs and the code of release/v0.2 at 03ac70f5 (state/consults/2026-12-26-item-100-of-the-release-branch-one-sentence-on-memory-after-reloads-signed-reviewer-report.md, on main). -->
```

4. How it goes onto the branch: as ADV-2026-12-26-14, item 2, has it. Under the human's approval ADV-2026-12-17-05, item 2; with the next words piece for the branch after the fifth repair, and alone only if no other is ready then. That piece's narrow read says that the sentence stands once at the place of item 2, that the comment's clauses are true, and that no sentence of item 100 reads untrue beside it. Main takes nothing for it.

5. If the run of the release build shows something of this sentence to be otherwise before it is on the branch, it comes back to me before it goes in.

Work this ruling orders: the sentence and the comment of items 1 to 3 in the next words piece for `release/v0.2`, with the narrow read of item 4.
