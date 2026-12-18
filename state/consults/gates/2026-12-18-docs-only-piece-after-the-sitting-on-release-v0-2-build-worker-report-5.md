DOCS-ONLY 4: PUBLISHED cb2da3fd0af4b4e6a2c2e19b5ecf484a9dbca54b; parent fd0eb20ded37647cf2f9832a3c2434c075263533; this commit KNOWN-LIMITATIONS +1/-1, files 1; whole range KNOWN-LIMITATIONS +98/-27 within 110/30 yes; README and QUICKSTART unchanged yes; fences 2 at the ruling's figures yes; head at item 4's figures yes; result at item 4's figures yes; one line differs yes; numbers in the tip's order then 91 to 103 yes; parts ascend yes; diff-check exit 0; cites exit 0

**Checks before anything else** (w-32-pre.log; the fetch ran first; rc=0 on every line):
```
96c592371eca120f47837ef99630ea82dd46278c         (read-main-96c59237 HEAD)
fd0eb20ded37647cf2f9832a3c2434c075263533         (docsonly HEAD)
(porcelain empty)
fd0eb20ded37647cf2f9832a3c2434c075263533	refs/heads/cut/docs-only-piece-after-the-sitting-on-release-v0-2
7f366ca6c2423c1c96e935acf405cc5b39f17f74         (origin/release/v0.2)
```
Floors: C: above the floor and D: above the floor, at the start and at the end.

**The script** is D:/wt-data/docsonly-1218/w/w-33-apply4.mjs (written new, Node standard library only; the file on disk is the whole script). What it does, from its source:
- It reads the two fences from the ruling's file by the exact four-backtick `text` rule, and asserts exactly two. Fence 1 must follow the line beginning `2. **The span that goes out,**` and fence 2 the line beginning `3. **The span that takes its place**`, each fence being one line.
- It reads each fence's figures from that fence's own item (the last "N line(s), B bytes … sha256 H" there). It reads item 4's head and result figures from the ruling's line beginning `4. **The file that results,**`.
- It asserts the head's file equals fd0eb20d's bytes and is at item 4's figures.
- It asserts the old span is found once and the new one not at all in the head's file.
- It builds the result two ways, by the span's index and slices, and by splitting on the span and joining, and compares them. It asserts the old span is not found and the new one is found once in the result, with no carriage return.
- It compares the result with item 4's figures.
- It compares the result line by line with the head's file: same line count, exactly one line differs and it held the old span, and item 100's comment line (the line after) is unchanged.
- It asserts ADV-2026-12-18-33 item 6, as (i) and (ii) against 7f366ca6.
- It runs `git diff --quiet fd0eb20d --` on README.md and QUICKSTART.md.
- In write mode it re-asserts the head bytes, writes, and reads back.
- Every PASS or FAIL prefix is chosen by its comparison, and a failure throws before any write.

**The `check` log** is w-34-check4.log (rc=0). The whole of it:
```
PASS 1. the ruling holds exactly two fences: found 2
PASS 1. fence 1 follows item 2 (the span that goes out) and fence 2 follows item 3 (the span that takes its place): item 2 at line 9, fence 1 at line 11, item 3 at line 15, fence 2 at line 17, item 4 at line 21
PASS 1. each fence is one line
PASS 2. fence 1 at the ruling's figures: ruling: 1 line(s), 165 bytes, sha256 9d56690803ed9d02f1f50b72517e016ae18f36f7d625e353a678700db3685b08; fence: 1 line(s), 165 bytes, sha256 9d56690803ed9d02f1f50b72517e016ae18f36f7d625e353a678700db3685b08
PASS 2. fence 2 at the ruling's figures: ruling: 1 line(s), 336 bytes, sha256 d6bd70b187f4fdb848bb15576a3f5d5ae55d50bb04ae67b835e3409f399140d8; fence: 1 line(s), 336 bytes, sha256 d6bd70b187f4fdb848bb15576a3f5d5ae55d50bb04ae67b835e3409f399140d8
PASS head: the worktree's file equals the bytes of fd0eb20d: sha256 d640e1ac6d0e63ab26bc3a469ac2ab148f3a6dfe11fbc1f7524851ae1643a733
PASS 3. the head's file at the ruling's item 4 figures: ruling: 654 lines, 313472 bytes, sha256 d640e1ac6d0e63ab26bc3a469ac2ab148f3a6dfe11fbc1f7524851ae1643a733; head: 654 lines, 313472 bytes, sha256 d640e1ac6d0e63ab26bc3a469ac2ab148f3a6dfe11fbc1f7524851ae1643a733
PASS head: no carriage return in the head's file
PASS 4. the span that goes out is found exactly once in the head's file: occurrences 1
PASS 4. the span that takes its place is not found in the head's file: occurrences 0
PASS 5. the two ways give the same file: sha256 f8a3c96c8b922929c927a65987c0d55b5ecd4fed46a1112d175738ff50bd9610 and f8a3c96c8b922929c927a65987c0d55b5ecd4fed46a1112d175738ff50bd9610
PASS 5. in the result the old span is not found: occurrences 0
PASS 5. in the result the new span is found exactly once: occurrences 1
PASS 5. no carriage return in the result
PASS 6. the result at the ruling's item 4 figures: ruling: 654 lines, 313643 bytes, sha256 f8a3c96c8b922929c927a65987c0d55b5ecd4fed46a1112d175738ff50bd9610; result: 654 lines, 313643 bytes, sha256 f8a3c96c8b922929c927a65987c0d55b5ecd4fed46a1112d175738ff50bd9610
PASS 7. the result has the same number of lines as the head's file: 654 lines each
PASS 7. exactly one line differs, the line that held the old span: line 641
PASS 7. that line is item 100's second line and its comment line follows it unchanged: item 100 head line 640, comment line 642
PASS 8(i). the result's item numbers are the tip's in order, then 91 to 103: 87 items, expected 87
PASS 8(ii). the numbers before the middle heading ascend, and those after it: heading at line 261; before 20 items ascend true; after 67 items ascend true
PASS 9. README.md in the worktree equals fd0eb20d: git diff --quiet exit 0
PASS 9. QUICKSTART.md in the worktree equals fd0eb20d: git diff --quiet exit 0
check mode: nothing written
rc=0
```
The differing line is line 641, the line that held the old span. In the last-but-one pass line of item 7 the "item 100 head line 640" is the head's item 100 heading line and "comment line 642" is its comment line.

**The `write` log** is w-35-write4.log (rc=0). It carries the same pass lines and ends:
```
PASS write: the file is still the head's bytes
PASS write: the file written reads back as the result: 313643 bytes sha256 f8a3c96c8b922929c927a65987c0d55b5ecd4fed46a1112d175738ff50bd9610
rc=0
```

**Checks at the new head**
- Script w-36-checks4.mjs, log w-36-checks4.log, rc=0. It re-reads the fences by a regex. Output:
```
PASS numstat names KNOWN-LIMITATIONS.md alone, one added and one removed: 1 1 KNOWN-LIMITATIONS.md
PASS fences read again: 2
PASS new span found 1 time(s), expected 1
PASS old span found 0 time(s), expected 0
PASS no carriage return
PASS (i) numbers in the tip's order then 91 to 103: 87 items, expected 87
PASS (ii) heading at line 261; before it 20 ascend: true; after it 67 ascend: true
PASS git diff --check exit 0, output length 0
ALL CHECKS PASSED
rc=0
```
- Cites: `node D:/wt/docsonly/scripts/plan/verify-cites.mjs`, timeout 600000, log w-37-cites4.log. The last lines are "verify:cites PASS — every rooted (in-tree) path:line reference across 3902 file(s) resolves. (267 loose reference(s) advised above.)" and rc=0.

**Numstats, as git gave them**
- fd0eb20d to HEAD (w-40-numstat-commit.txt):
```
1	1	KNOWN-LIMITATIONS.md
```
- 7f366ca6 to HEAD (w-41-numstat-range.txt):
```
98	27	KNOWN-LIMITATIONS.md
133	108	QUICKSTART.md
58	47	README.md
```
- Range script w-39-range.mjs, log w-39-range.log, rc=0, compared against fd0eb20d's numstat over the same base (w-42-numstat-prev.txt):
```
PASS whole range KNOWN-LIMITATIONS.md +98/-27 against at most +110/-30
PASS README.md whole range +58/-47 against fd0eb20d's +58/-47 over the same base
PASS QUICKSTART.md whole range +133/-108 against fd0eb20d's +133/-108 over the same base
PASS whole range names three files: KNOWN-LIMITATIONS.md,QUICKSTART.md,README.md
```

**Commit and publish**
- The commit is cb2da3fd0af4b4e6a2c2e19b5ecf484a9dbca54b, signed off with `-s`, from w-38-commit-message.txt. Only KNOWN-LIMITATIONS.md was staged, by path.
- The push was a fast-forward, in its own call, with no force. No pull request was opened and no gh call was made.
- ls-remote:
```
cb2da3fd0af4b4e6a2c2e19b5ecf484a9dbca54b	refs/heads/cut/docs-only-piece-after-the-sitting-on-release-v0-2
```
- `git status --porcelain` printed nothing.

**Files read**
- ADV-2026-12-18-39, whole, and Amendment 6 of the form.
- Items for ADV-2026-12-18-33 item 6 were taken from my own earlier script and that ruling's earlier reading; I did not reopen that file this round.

**Needed and not given:** none.

**Departures from the message, the brief or the form:** none, except that I did not reopen the ADV-2026-12-18-33 ruling file (the message listed it for item 6's assertions, whose wording my script uses unchanged).

REPORT PATH: state/consults/gates/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-build-worker-report-5.md

No call was refused.
