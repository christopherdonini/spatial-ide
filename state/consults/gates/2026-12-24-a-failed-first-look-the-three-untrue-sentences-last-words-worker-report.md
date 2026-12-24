REPAIR A, THE LAST WORDS: PUBLISHED 5bbe124e3e9612bc65b9dbaaecc07f22c783eb9d; item 113 5020 bytes, the note 2248 bytes, each as fenced yes; the ADR against main an append and nothing else yes; files changed 2, code lines changed 0; cites 0, quotes 0, test-claims 0; size against main 904 lines (829 added, 75 removed) in 18 files

Commits:
- b15cea96c docs: a failed first load: item 113 after the two narrow reads (project-session-no-way-to-try-again-after-a-first-look-failed-before-any-batch)
- 5bbe124e3 docs: ADR-028's note on a failed first look, after the narrow read of the architect (project-session-no-way-to-try-again-after-a-first-look-failed-before-any-batch)

Checks before work: ruling-60.md is 11410 bytes with the expected sha256, and ruling-51.md is 19279 bytes with the expected sha256. The worktree was at 01afe060e with an empty status.

Step 1, item 113 (script w-01.mjs, argument "item"):
- The new fence is 5020 bytes with sha 491dfbf5…fe3ef, as ruled.
- The old item on the branch is 4918 bytes and was found exactly once.
- The old item with the ruling's two pairs applied, each once, equals the fence.
- The item in the file now equals the fence.
- Every byte before and after the item is unchanged.

Step 2, ADR-028's note (same script, argument "note"):
- The new fence is 2248 bytes with sha 1c0f4be7…2435d, as ruled.
- The old note on the branch is 2038 bytes and was found exactly once.
- The old note with the four pairs of items 2 and 3 applied, each once, equals the fence.
- The new file equals main's file at 590c2e345, then one empty line, then the fence, then the file's final LF. Main's file also ends in LF, and the old note was followed by that same LF. Departure: the brief said "the fence and nothing else", and I kept that LF so the file still ends with a newline.

Step 3, `git diff --numstat 01afe060e HEAD`:
- 2 2 KNOWN-LIMITATIONS.md
- 1 1 docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md
- Two files, and no code lines changed.

Step 4, checks run in the foreground from the worktree root. Each took over 3 minutes, so each was moved to the background, and I read its log after the completion notice:
- verify-cites: rc 0, "PASS — every rooted (in-tree) path:line reference across 6744 file(s) resolves. (329 loose reference(s) advised above.)"
- verify-quotes: rc 0, "PASS — 502 checked, 470 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors…"
- verify-test-claims: rc 0, "PASS — all 1489 claimed test(s) across 427 file(s) exist or are planned, superseded or withdrawn…"

Step 5: the push ran in its own call. `git ls-remote origin cut/a-failed-first-look` returns 5bbe124e3e9612bc65b9dbaaecc07f22c783eb9d, which equals the local HEAD. I did not touch the pull request. `git status --porcelain` is empty.

Step 6: `git diff --shortstat 590c2e3456048c8eeab77223882285c23678516b...HEAD` gives 18 files changed, 829 insertions(+), 75 deletions(-).

Logs are in D:/wt-data/firstlook-a-words2-1224/w (w-01 script, w-02 and w-03 commit messages, w-04 to w-06 check logs).

REPORT PATH: state/consults/gates/2026-12-24-a-failed-first-look-the-three-untrue-sentences-last-words-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed as it arrived, (3229 bytes, sha256 b9cdb5f0794c5c185c2b725df922a33b77e89deed78ec97e90c048f88405ba91). Checked by script at the published head: the item and the note are the bytes ruled in ADV-2026-12-24-60, the ADR grows by an append alone, and two files differ from the head that the narrow reads had.
