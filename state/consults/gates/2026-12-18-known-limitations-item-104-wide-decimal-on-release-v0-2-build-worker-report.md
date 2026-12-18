KL104 V02: PUBLISHED 3cee32fc439cf6556a523cf1b2b7e692b509ba85; base 728a6fbe47d19fb21bea694fc8aff7cdf1886c32; main 434e7eca0e9c5191bb865507596ed9832956daa1; KNOWN-LIMITATIONS +6/-0; files 1; head figures equal; 104 lines 1; commits 1; cites exit 0

The fetch gave rc=0. V and M are the two hashes in the first line.

**Base script.** It is w-01-base.sh in D:/wt-data/kl104-1218/w, and its log is w-01-base.log.
```
form_rc=0
ruling_rc=0
base sha equal f8a3c96c8b922929c927a65987c0d55b5ecd4fed46a1112d175738ff50bd9610
rc=0
```

**Worktree command.** It printed "Preparing worktree (new branch ...)", a progress stream, and "HEAD is now at 728a6fbe4 Merge pull request #452 from <owner>/cut/docs-only-piece-after-the-sitting-on-release-v0-2". I have not pasted the progress stream.

**Apply script.** It is w-03-apply.mjs in w. I did not paste it whole, to keep the report short. Its logic follows the brief step for step. It finds the fence between the first ````text line and the next four-backtick line. It asserts the fence, base and head figures, and finds item 85, the paragraph and the comment. It takes `check` or `write`, prints each figure as "got X form Y equal|differs", and exits non-zero on any "differs".

**check log (w-04-check.log).**
```
fence lines: got 6 form 6 equal
fence bytes: got 3469 form 3469 equal
fence sha256: got 2f7916c84fac505a11c68950f9d7d9cc5cb58aba66ad234baadcc8ffae87f846 form 2f7916c84fac505a11c68950f9d7d9cc5cb58aba66ad234baadcc8ffae87f846 equal
fence has CR: got false form false equal
base lines: got 654 form 654 equal
base bytes: got 313643 form 313643 equal
base sha256: got f8a3c96c8b922929c927a65987c0d55b5ecd4fed46a1112d175738ff50bd9610 form f8a3c96c8b922929c927a65987c0d55b5ecd4fed46a1112d175738ff50bd9610 equal
base ends newline: got true form true equal
item 85 count: got 1 form 1 equal
comment line number: got 259 form 259 equal
comment ends -->: got true form true equal
line after comment empty: got  form  equal
only empty lines to heading: got true form true equal
item 85 line: got 253 form 253 equal
paragraph line: got 258 form 258 equal
heading line: got 261 form 261 equal
head lines: got 660 form 660 equal
head bytes: got 317112 form 317112 equal
head sha256: got 6440da4ad784160450506afb6a1cc442dc3a06a1a665856c26210c1b699f3f50 form 6440da4ad784160450506afb6a1cc442dc3a06a1a665856c26210c1b699f3f50 equal
check: head written to w
rc=0
```

**write log (w-05-write.log), last four lines.** The earlier lines repeat the check log.
```
head sha256: got 6440da4ad784160450506afb6a1cc442dc3a06a1a665856c26210c1b699f3f50 form 6440da4ad784160450506afb6a1cc442dc3a06a1a665856c26210c1b699f3f50 equal
base bytes unchanged before write: got 0 form 0 equal
write: done
rc=0
```

**Step 2 checks.** The script is w-06-checks.sh, the log is w-06-checks.log, and rc=0.
```
6	0	KNOWN-LIMITATIONS.md
numstat equal
lines equal 660
bytes equal 317112
sha equal 6440da4ad784160450506afb6a1cc442dc3a06a1a665856c26210c1b699f3f50
104 count equal 1
rc=0
```

**Step 3 cites.** The command ran in the foreground. The log is w-07-cites.log, and rc=0. The last line is `verify:cites PASS — every rooted (in-tree) path:line reference across 3902 file(s) resolves. (267 loose reference(s) advised above.)`

**Step 5 commit checks.** The script is w-09-final.sh, the log is w-09-final.log, and rc=0.
```
numstat equal 6/0/KNOWN-LIMITATIONS.md
commits equal 1
3cee32fc439cf6556a523cf1b2b7e692b509ba85
```

**Publish.** The push was in its own call. I ran no gh call and opened no pull request.
- The ls-remote line was `3cee32fc439cf6556a523cf1b2b7e692b509ba85	refs/heads/cut/known-limitations-item-104-wide-decimal-on-release-v0-2`.
- `git status --porcelain` printed nothing.

**Floors.** D: above the floor and C: above the floor at the check before the worktree. D: above and C: above at the end.

**Files read.** w-02-form.md, w-02-ruling.md (copies, read by the apply script), the logs I wrote, and the verify-cites output tail. I read the form's copy whole. I did not read the ruling's copy with a file tool, because the script took the fence.

**Paths needed and not given.** None.

**Departures from the brief or the form.** None. One detail: the script also printed the item 85, paragraph and heading line numbers (253, 258, 261), all equal to the form's.

REPORT PATH: state/consults/gates/2026-12-18-known-limitations-item-104-wide-decimal-on-release-v0-2-build-worker-report.md

No call was refused.
