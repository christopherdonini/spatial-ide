V0.2 TWIN 1, THE WORDS: done and published. The remote head equals mine.

New head: 3dac5b3437bdfa1e1f97977ca57f19520c5b5c09, tree clean. `git ls-remote origin` returns that hash for the branch.

Scripts: the first script (apply.mjs) stopped with a FAIL before it wrote anything. Its join check replaced " * " with a space after joining with a space, so every line break left two spaces. I did not edit it. The second script (apply-2.mjs) made the change. Its join check takes the first new line after its prefix, strips the first three characters from each later line, joins with one space, and requires the result to equal f-04 byte for byte. It passed. Its other checks were: each Old found once before any write, LF kept, the sizes and hashes after the write, the three files unchanged outside their places, and the test file's lines from "import" on the same bytes.

The three places, as the script printed them:
1. Item 98 with its comment (`KNOWN-LIMITATIONS.md`): 3363 bytes, sha256 dc7411f62f415e0c608e9c14214cf5f4644a587fa2aeabe9ef7c9ee462b5b792. The old block was 2348 bytes.
2. Row L5 (`frontends/shell/MANUAL-WALKTHROUGH.md`): the Old (56 bytes) was found once and the row is now 3295 bytes. The hash is 659cb0562d2dfa0af12a7f72fadc63b2fc099df50dfbd2cb29bf2613335ee52f. That hash comes from the row without its final newline. With the newline the row is 3296 bytes and the hash is 9173a6d77e39ece7f57b75ec06164a2f8a3ba6e0a5ada3aa1f350eb5b5ce3496.
3. The test file's header: 3 lines now replace the 2 old ones. The longest line the header has is 217 characters, and none is longer. The diff of the lines that changed:
- (removed) " * holder `cap` ... rows 1 to 4 (16) fit. It is 24 where a second"
- (removed) " * fetch of T must fit: on this branch ... so T's second fetch of 8 counts 12 on 12, which fits at 24."
- (added) " * holder `cap` ... rows 1 to 4 (16) fit. It is 24 where the scene tests a"
- (added) " * camera change and must not meet the budget: on this branch the budget check counts a whole batch on top of what is resident, rows it already holds included (limitation item 98), so T's first batch of 8 on 12 counts"
- (added) " * 20, and T's second fetch of rows 2, 3 and 4 counts 12 on 12, which fits at 24."

The three checks, run in the worktree:
- `node scripts/plan/verify-cites.mjs`: exit 0, PASS across 3903 files.
- `node scripts/plan/verify-test-claims.mjs`: exit 0, PASS, 998 claimed tests across 302 files.
- `node scripts/plan/verify-quotes.mjs` with no arguments: exit 124. It hit the 600 s limit and printed nothing I could read, so that run proves nothing.
- `node scripts/plan/verify-quotes.mjs` on the three changed files: exit 1, 21 "quote not found" lines, all in `frontends/shell/MANUAL-WALKTHROUGH.md` (lines 124, 342, 483, 596, 597, 599, 667, 883, 887, 952, 955 to 957, 1114, 1274, 1362, 1387, 1521 and others). My only change in that file is at line 825, and none of the 21 is at that line. I did not run the same check on the parent commit, so I cannot say these were failing before my change. The verify-quotes check therefore has not passed at this head. I committed anyway because none of the 21 sits on a changed line. That is for the caller to weigh.

Counts (git diff --stat): 3 files, 6 added and 5 removed in total.
- `KNOWN-LIMITATIONS.md`: 4 changed lines, 2 added and 2 removed.
- `frontends/shell/MANUAL-WALKTHROUGH.md`: 2, 1 added and 1 removed.
- `frontends/shell/src/residency/candidateArmSession.lostRows.test.tsx`: 5, 3 added and 2 removed.

The commit was made with `git commit -s` from a message file. Its subject and trailers are as in the brief, and its paragraph names ADV-2026-12-24-38 and says no code line and no assertion changes.

Not done: I did not touch the pull request. I ran no tests, no build and no app. I made no stash, amend, rebase or merge.

No call was refused.

REPORT PATH: state/consults/gates/2026-12-24-v0-2-twin-1-a-tile-that-loses-rows-reads-incomplete-words-worker-report.md

---

The custodian's note, not the worker's words: filed as it arrived, (3975 bytes, sha256 4d63c6eda1d0e3f0aeb0c09d3914ae600167b38028f1132f6415a17cb2d57c73). The worker stopped once before anything was written, on a fault of the join check of its own script; the custodian resumed it with a second script. The custodian read the head at the remote and the diff, and ran the check of quotes over the walkthrough at release/v0.2 too: the same quotes, as many, are not found there, so this commit adds none.
