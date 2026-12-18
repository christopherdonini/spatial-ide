DOCS-ONLY 3: PUBLISHED fd0eb20ded37647cf2f9832a3c2434c075263533; parent a6f8a7adbe85b07281ec5cf146ae7c13322f8533; this commit KNOWN-LIMITATIONS +8/-0, files 1; whole range KNOWN-LIMITATIONS +98/-27 within 110/30 yes; README and QUICKSTART unchanged yes; fences 3 at the ruling's figures yes; result at item 3's figures yes; numbers in the tip's order then 91 to 103 yes; parts ascend yes; diff-check exit 0; cites exit 0

**Checks before anything else** (w-21-pre.log; the fetch ran first, rc=0 on every line):
```
11d71fc3e502337b7d11b26bd11f75a8406c2103         (read-main-11d71fc3 HEAD)
a6f8a7adbe85b07281ec5cf146ae7c13322f8533         (docsonly HEAD)
(porcelain empty)
a6f8a7adbe85b07281ec5cf146ae7c13322f8533	refs/heads/cut/docs-only-piece-after-the-sitting-on-release-v0-2
7f366ca6c2423c1c96e935acf405cc5b39f17f74         (origin/release/v0.2)
```
Floors: C: above the floor and D: above the floor, at the start and at the end.

**The script** is D:/wt-data/docsonly-1218/w/w-22-apply3.mjs (written new, Node standard library only; the file on disk is the whole script). What it does, from its source:
- It reads the three fences from the ruling's file, using the exact four-backtick `text` / four-backtick rule.
- It asserts exactly three fences, with these shapes:
  - item 102 starts `102. **` and has two lines;
  - item 103 starts `103. **` and has two lines;
  - the third is one line, four spaces then `<!--`, ending `-->`.
- It reads each fence's figures from the ruling's text before it, using the last "N line(s), B bytes … sha256 H" there, and compares them with the fence's own.
- It asserts the head's file equals a6f8a7ad's bytes, has no carriage return, ends with one newline, and holds none of the fences.
- It asserts the last line is a comment following item 101, which is the last item.
- It builds the result two ways, on the text and on an array of lines, and compares them. It also asserts no carriage return and that the file ends with item 103's comment and one newline.
- It compares the result's lines, bytes and sha256 with the ruling's item 3.
- It asserts (i) and (ii) of ADV-2026-12-18-33 item 6, against 7f366ca6.
- It runs `git diff --quiet a6f8a7ad --` on README.md and QUICKSTART.md.
- In write mode it re-asserts the head bytes, writes, and reads back.
- `PASS` or `FAIL` is chosen by each comparison, and a failure throws before any write.

**The `check` log** is w-23-check3.log (rc=0). The whole of it:
```
PASS 1. the ruling holds exactly three fences: found 3
PASS 1. fence 1 is item 102 (first line begins 102. **, two lines): "102. **A row"
PASS 1. fence 2 is item 103 (first line begins 103. **, two lines): "103. **A fil"
PASS 1. fence 3 is the comment line (one line, four spaces then <!--, ends -->): "    <!-- The"
PASS 2. fence 1 at the ruling's figures: ruling: 2 line(s), 2718 bytes, sha256 be4e27df1b283e76b35d5aca605fc3043556023576bbf34237a070eae891ac19; fence: 2 line(s), 2718 bytes, sha256 be4e27df1b283e76b35d5aca605fc3043556023576bbf34237a070eae891ac19
PASS 2. fence 2 at the ruling's figures: ruling: 2 line(s), 847 bytes, sha256 604caff059aafa086d95fea3bca5f222c38a1154b924a95dad8dbaa7708968f2; fence: 2 line(s), 847 bytes, sha256 604caff059aafa086d95fea3bca5f222c38a1154b924a95dad8dbaa7708968f2
PASS 2. fence 3 at the ruling's figures: ruling: 1 line(s), 492 bytes, sha256 b72785f73ce57a4dde511fbd6df8123be05561b7034296798f805117502122a2; fence: 1 line(s), 492 bytes, sha256 b72785f73ce57a4dde511fbd6df8123be05561b7034296798f805117502122a2
PASS head: the worktree's file equals the bytes of a6f8a7ad: sha256 ac1472e11fbff368f7c0e4e9f407af7d51d27638c9eae567bac9e4e795b24f3a
PASS head: no carriage return in the head's file
PASS head: the file ends with one newline
PASS 3. fence 1 absent from the head's file: occurrences 0
PASS 3. fence 2 absent from the head's file: occurrences 0
PASS 3. fence 3 absent from the head's file: occurrences 0
PASS 4. the last line is a comment line: line 646
PASS 4. the last item of the file is item 101 and the last line follows it: item 101 at line 644, last line 646
PASS 5. the two ways give the same file: sha256 d640e1ac6d0e63ab26bc3a469ac2ab148f3a6dfe11fbc1f7524851ae1643a733 and d640e1ac6d0e63ab26bc3a469ac2ab148f3a6dfe11fbc1f7524851ae1643a733
PASS 5. no carriage return in the result
PASS 5. the file ends with item 103's comment and one newline
PASS 6. the result at the ruling's item 3 figures: ruling: 654 lines, 313472 bytes, sha256 d640e1ac6d0e63ab26bc3a469ac2ab148f3a6dfe11fbc1f7524851ae1643a733; result: 654 lines, 313472 bytes, sha256 d640e1ac6d0e63ab26bc3a469ac2ab148f3a6dfe11fbc1f7524851ae1643a733
PASS 7(i). the result's item numbers are the tip's in order, then 91 to 103: 87 items, expected 87
PASS 7(ii). the numbers before the middle heading ascend, and those after it: heading at line 261; before 20 items ascend true; after 67 items ascend true
PASS 8. README.md in the worktree equals a6f8a7ad: git diff --quiet exit 0
PASS 8. QUICKSTART.md in the worktree equals a6f8a7ad: git diff --quiet exit 0
check mode: nothing written
rc=0
```

**The `write` log** is w-24-write3.log (rc=0). It carries the same pass lines (the last being `write` mode's two lines in place of the check-mode line) and ends:
```
PASS write: the file is still the head's bytes
PASS write: the file written reads back as the result: 313472 bytes sha256 d640e1ac6d0e63ab26bc3a469ac2ab148f3a6dfe11fbc1f7524851ae1643a733
rc=0
```

**Checks at the new head**
- Script w-25-checks3.mjs, log w-25-checks3.log, rc=0. It re-reads the fences by a different extraction (a regex). Output:
```
PASS numstat names KNOWN-LIMITATIONS.md alone: 8 0 KNOWN-LIMITATIONS.md
PASS fences read again: 3
PASS item 102 stands once and its comment line follows it at once
PASS item 102 has one empty line before it
PASS item 103 stands once and its comment line follows it at once
PASS item 103 has one empty line before it
PASS third fence stands as a whole line 2 time(s), expected 2
PASS the file ends with item 103's comment line and one newline
PASS no carriage return
PASS (i) numbers in the tip's order then 91 to 103: 87 items, expected 87
PASS (ii) heading at line 261; before it 20 ascend: true; after it 67 ascend: true
PASS git diff --check exit 0, output length 0
ALL CHECKS PASSED
rc=0
```
- Cites: `node D:/wt/docsonly/scripts/plan/verify-cites.mjs`, timeout 600000, log w-26-cites3.log. The last lines are "verify:cites PASS — every rooted (in-tree) path:line reference across 3902 file(s) resolves. (267 loose reference(s) advised above.)" and rc=0.

**Numstats, as git gave them**
- a6f8a7ad to HEAD (w-28-numstat-commit.txt):
```
8	0	KNOWN-LIMITATIONS.md
```
- 7f366ca6 to HEAD (w-29-numstat-range.txt):
```
98	27	KNOWN-LIMITATIONS.md
133	108	QUICKSTART.md
58	47	README.md
```
- Range script w-31-range.mjs, log w-31-range.log, rc=0, compared against a6f8a7ad's numstat over the same base (w-30-numstat-prev.txt):
```
PASS whole range KNOWN-LIMITATIONS.md +98/-27 against at most +110/-30
PASS README.md whole range +58/-47 against a6f8a7ad's +58/-47 over the same base
PASS QUICKSTART.md whole range +133/-108 against a6f8a7ad's +133/-108 over the same base
PASS whole range names three files: KNOWN-LIMITATIONS.md,QUICKSTART.md,README.md
rc=0
```

**Commit and publish**
- The commit is fd0eb20ded37647cf2f9832a3c2434c075263533, signed off with `-s`, from w-27-commit-message.txt. Only KNOWN-LIMITATIONS.md was staged, by path.
- The push was a fast-forward, in its own call, with no force. No pull request was opened and no gh call was made.
- ls-remote:
```
fd0eb20ded37647cf2f9832a3c2434c075263533	refs/heads/cut/docs-only-piece-after-the-sitting-on-release-v0-2
```
- `git status --porcelain` printed nothing.

**Files read**
- Rulings ADV-2026-12-18-33 and ADV-2026-12-18-31, whole.
- Amendment 5 of the form, and the ADV-2026-12-18-30 fences, which the new script did not read; this script reads only the -33 ruling.
- The last two lines of KNOWN-LIMITATIONS.md at the head.
- I did not read the architect's draft.

**Needed and not given:** none.

**Departures from the message, the brief and the form:** none.

REPORT PATH: state/consults/gates/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-build-worker-report-4.md

No call was refused.
