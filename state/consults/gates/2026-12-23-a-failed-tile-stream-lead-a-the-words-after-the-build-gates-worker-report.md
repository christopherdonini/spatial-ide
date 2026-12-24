LEAD A, THE WORDS: DONE; merge commit 419a20f18146d7c7e7776cf754d23d5b5a34beac; new head d03e9ce5195f693cb1ee0b5fd414181b5fb15bfc; the item's fence equal, the comment's fence equal, number 107; places 5 of 5; code lines changed 0; checks 7 of 7 pass; the sum 854 of 931
REPORT PATH: state/consults/gates/2026-12-23-a-failed-tile-stream-lead-a-the-words-after-the-build-gates-worker-report.md

This report takes the place of the first.

1. HEAD was e732a01f3 and the porcelain empty at the start. Pass.
2. Main taken in. `git fetch origin` exited 0. `git merge --no-ff --no-commit b47de7625b9c2c3521a0e5ad3fbfe4c26f5ebe80` stopped on one conflict, KNOWN-LIMITATIONS.md, the one allowed. Script w/s2.mjs wrote MAIN's bytes, one empty line, then OLD HEAD's item with `106.` changed to `107.`. Its own comparisons printed: MAIN's highest number is 106, the file begins with MAIN's bytes, and the item's other bytes equal OLD HEAD's. `git commit -s` exited 0, giving 419a20f18 (`chore: main taken in (b47de7625)`). MAIN...HEAD then named the nine files and no other.
3. The item. Script w/s3.mjs, exit 0. Fence 1 is 821 bytes, sha256 ac41946a...16ff0e, and fence 2 is 188 bytes, sha256 6dd2d6fa...2c4; both matched. Nothing above the item changed. The item's bytes after its number equal the fence. The file ends with one newline. The comment's last sentence is replaced, and its `ruled in` clause now names ADV-2026-12-22-37 (item 3) and ADV-2026-12-23-06 (items 2 and 3).
4. The five places. Script w/s4.mjs, exit 0. The pairs.json hash matched (8435def4...3d2fe). Each `old` stood once and each `new` is present once, 5 of 5. Three are in candidateArmSession.ts, one in the failedTile test, one in e2e/README.md.
5. Checks, all passing:
   - w/s5.mjs, exit 0. Source file: 6 added, 5 removed. Test file: 2 added, 2 removed. Every changed line is a comment. The one trailing-comment line, `tilesEndedShort.clear();`, has unchanged text before `//`. Code lines changed: 0.
   - `RECORDED MUTATION` distances to the first `it(`: 365 and 175 characters, both within 500.
   - `git diff --check`, exit 0.
   - verify-cites, exit 0: PASS, 6399 files.
   - verify-test-claims, exit 0: PASS, 1445 claimed tests.
   - verify-quotes, first run, whole tree: exit 124 at the 600 s limit with an empty log (w/quotes.log). It did not finish, and I did not edit anything for it.
   - verify-quotes, second run, on the nine files of the diff, exit 0 (w/quotes-2.log): it scanned 9 files. Its last line reads `verify:quotes PASS — 1 checked, 1 verified, 0 baselined, 0 advisory, 0 baseline entry errors, 0 hash-reference errors ... 0 ruling-cite errors`. One path differs from the coordinator's list: the diff names frontends/shell/src/streaming/tileViewportStreamManager.ts, not residency/, so I used the diff's path.
   - Sum of lines, added plus removed, MAIN to working tree, over the nine files: 854, at most 931.
6. The commit. Four files by name, `git commit -s`, exit 0, d03e9ce51, subject `docs: shell: the words after the build gates of lead A (ADV-2026-12-23-06)`. The body says what changed and that no code line, test statement or string did. It ends with the Co-Authored-By line, and `-s` added the Signed-off-by line. 4 files changed, 11 insertions, 10 deletions. The diff is the one in step 5: KNOWN-LIMITATIONS.md +2/-2, README +1/-1, test file +2/-2, candidateArmSession.ts +6/-5.
7. The push, in a call of its own, no force, exit 0 (e732a01f3..d03e9ce51). `git ls-remote origin` for the branch gives d03e9ce5195f693cb1ee0b5fd414181b5fb15bfc, which equals HEAD.
8. `git status --porcelain` is empty.

Departures: one earlier call that only passed time (an echo, before the first verify-cites notice). The first verify-quotes run was the brief's whole-tree form and did not end. The second ran on files, at the coordinator's word.

Files I wrote, all in D:/wt-data/leada-words-1223/w: s2.mjs, s3.mjs, s4.mjs, s5.mjs, old.md, main.md, base.md, cites.log, quotes.log (empty), quotes-2.log and claims.log. The remaining scripts, in order, are the s2 to s5 files above.

No call was refused.

---

The custodian's note, not the worker's words: the report of the commit of words that ADV-2026-12-23-06 ordered, as it arrived (4088 bytes, sha256 7f3a7de1b2d113846c556bb9b36ec6951db15540f1b979e3b62a1d9905d98daf). It takes the place of a first report that stopped at the check of quotations: the custodian's brief had that check read the whole tree, which did not end inside its time limit while a build ran, and the custodian then had it read the nine files of the branch.
