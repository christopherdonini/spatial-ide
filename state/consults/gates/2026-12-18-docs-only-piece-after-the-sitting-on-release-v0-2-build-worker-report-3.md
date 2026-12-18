DOCS-ONLY 2: PUBLISHED a6f8a7adbe85b07281ec5cf146ae7c13322f8533; parent d6391b005213373f79e663491004fde634a715d9; this commit KNOWN-LIMITATIONS +14/-2, files 1; whole range KNOWN-LIMITATIONS +90/-27 within 100/30 yes; README and QUICKSTART unchanged yes; fences 6 at the ruling's figures yes; result at item 4's figures yes; numbers in the tip's order then 91 to 101 yes; parts ascend yes; diff-check exit 0; cites exit 0

**Checks before anything else** (log w-10-pre.log). Each printed what the message predicted, with exit code 0:
```
8652741ebb87af8d609f2c1ce06bd01a4245c207          (read-main-8652741e HEAD)
d6391b005213373f79e663491004fde634a715d9          (docsonly HEAD)
(porcelain empty)
d6391b005213373f79e663491004fde634a715d9	refs/heads/cut/docs-only-piece-after-the-sitting-on-release-v0-2
7f366ca6c2423c1c96e935acf405cc5b39f17f74          (origin/release/v0.2, after fetch)
```
Floors: C: above the floor, D: above the floor, at the start and at the end.

**The new script** is D:/wt-data/docsonly-1218/w/w-11-apply2.mjs (8658 bytes). It was written new with the file tool, not copied. The only edit before its first run was replacing a pointless always-true condition in one pass line with the plain shape test. It reads the six fences from the ruling's file in D:/wt/read-main-8652741e and types none. It has the modes `check` (writes nothing) and `write`. Its assertions, from its source:
- It finds fences as the lines between an exact four-backtick `text` line and the next exact four-backtick line, and requires six.
- Each fence's shape is tested. Items 99 to 101 begin `99. **`, `100. **` and `101. **`, and each has two lines. Fences 4 and 5 are one line, and the sixth is one line starting with four spaces and `<!--` and ending `-->`.
- Figures: for each fence it reads the last "N line(s), B bytes … sha256 H" in the ruling's text before that fence, and compares lines, bytes and sha256.
- It checks the head's file equals the bytes of d6391b00, has no carriage return, and ends with one newline.
- Each fence is absent from the head's file.
- The head's last line is a comment line following item 98, which is the last item.
- The ending of item 9's line is found once. The line begins with the label `**In v0.2.0` after three spaces, and the comment line is the first non-empty line after the paragraph, begins `<!--` after spaces, and ends ` -->`.
- It builds the result two ways, on the text and on an array of lines, and compares them. It also asserts no carriage return and that the file ends with the comment and one newline.
- It reads the result figures (lines, bytes and sha256) from the ruling's item 4 and compares them.
- Numbers: (i) equal to the tip's in order, then 91 to 101; (ii) each part ascends.
- README.md and QUICKSTART.md equal d6391b00, by `git diff --quiet`, with the exit codes printed.
- In write mode it re-asserts the head bytes, writes, reads the file back and compares.
- Every `PASS` or `FAIL` prefix is chosen by the comparison, and the first failure throws before any write.

**The `check` log** is w-12-check2.log (rc=0). Every line below was printed by the script:
```
PASS 1. the ruling holds exactly six fences: found 6
PASS 1. fence 1 has its shape (first line / one line / comment): "99. **A second save "
PASS 1. fence 2 has its shape (first line / one line / comment): "100. **After the win"
PASS 1. fence 3 has its shape (first line / one line / comment): "101. **A file whose "
PASS 1. fence 4 has its shape (first line / one line / comment): "For a file whose `ge"
PASS 1. fence 5 has its shape (first line / one line / comment): "The paragraph's last"
PASS 1. fence 6 has its shape (first line / one line / comment): "    <!-- The advisor"
PASS 1. items 99 to 101 are two lines each
PASS 2. fence 1 at the ruling's figures: ruling 2 line(s), 1092 bytes, sha256 5635829c1266d1d060d8eaf792111077e972f5b3ef07e7db086ceb712ff52e68; fence 2 line(s), 1092 bytes, sha256 5635829c1266d1d060d8eaf792111077e972f5b3ef07e7db086ceb712ff52e68
PASS 2. fence 2 at the ruling's figures: ruling 2 line(s), 1452 bytes, sha256 c2651726d6ccea793c6c1e5cffb26d8d80a7c98ea37be228e2d39d82a7fb3de3; fence 2 line(s), 1452 bytes, sha256 c2651726d6ccea793c6c1e5cffb26d8d80a7c98ea37be228e2d39d82a7fb3de3
PASS 2. fence 3 at the ruling's figures: ruling 2 line(s), 1525 bytes, sha256 f40c0af6d6a2cd9c9bfe4535c599d0ef891920487c220a42ccfd1d2f32d762f8; fence 2 line(s), 1525 bytes, sha256 f40c0af6d6a2cd9c9bfe4535c599d0ef891920487c220a42ccfd1d2f32d762f8
PASS 2. fence 4 at the ruling's figures: ruling 1 line(s), 313 bytes, sha256 4099e840f9e4460a887d304d0668af98ea048833883fdf1977c01c61609279f4; fence 1 line(s), 313 bytes, sha256 4099e840f9e4460a887d304d0668af98ea048833883fdf1977c01c61609279f4
PASS 2. fence 5 at the ruling's figures: ruling 1 line(s), 365 bytes, sha256 f8e67e62b82ff7d3df656ffff9cc6988fa31806aab4d9c8fd88bbb2de6b94506; fence 1 line(s), 365 bytes, sha256 f8e67e62b82ff7d3df656ffff9cc6988fa31806aab4d9c8fd88bbb2de6b94506
PASS 2. fence 6 at the ruling's figures: ruling 1 line(s), 528 bytes, sha256 036a96131f064f610295c7a45123c60331b5d4070a6f7caac36bc879d7d37768; fence 1 line(s), 528 bytes, sha256 036a96131f064f610295c7a45123c60331b5d4070a6f7caac36bc879d7d37768
PASS head: the worktree's file equals the bytes of d6391b00: sha256 e54c292207cbae2756c7842c01052b8446e3aaebc3ae0f6c8645f496b464af64
PASS head: no carriage return in the head's file
PASS head: the file ends with one newline
PASS 3. fence 1 absent from the head's file: occurrences 0
PASS 3. fence 2 absent from the head's file: occurrences 0
PASS 3. fence 3 absent from the head's file: occurrences 0
PASS 3. fence 4 absent from the head's file: occurrences 0
PASS 3. fence 5 absent from the head's file: occurrences 0
PASS 3. fence 6 absent from the head's file: occurrences 0
PASS 4. the last line is a comment line: line 634
PASS 4. the last item of the file is item 98 and the last line follows it: item 98 at line 632, last line 634
PASS 5. the ending of the item 9 line is found once in the file: occurrences 1
PASS 5. that line begins with the label In v0.2.0: line 140
PASS 5. the comment line under the paragraph begins with <!-- after any spaces and ends ' -->': line 141
5. paragraph line 140; comment line 141
PASS 6. the two ways give the same file: sha256 ac1472e11fbff368f7c0e4e9f407af7d51d27638c9eae567bac9e4e795b24f3a and ac1472e11fbff368f7c0e4e9f407af7d51d27638c9eae567bac9e4e795b24f3a
PASS 6. no carriage return in the result
PASS 6. the file ends with item 101's comment and one newline
PASS 7. the result at the ruling's item 4 figures: ruling 646 lines, 308917 bytes, sha256 ac1472e11fbff368f7c0e4e9f407af7d51d27638c9eae567bac9e4e795b24f3a; result 646 lines, 308917 bytes, sha256 ac1472e11fbff368f7c0e4e9f407af7d51d27638c9eae567bac9e4e795b24f3a
PASS 8(i). the result's item numbers are the tip's in order, then 91 to 101: 85 items, tip's 74 then 91 to 101
PASS 8(ii). the numbers before the middle heading ascend, and those after it: heading at line 261; before 20 items ascend true; after 65 items ascend true
PASS 9. README.md in the worktree equals d6391b00: git diff --quiet exit 0
PASS 9. QUICKSTART.md in the worktree equals d6391b00: git diff --quiet exit 0
check mode: nothing written
rc=0
```
In the figures lines the words "fence 2 line(s)" are the script's label text for the fence's own line count.

**The `write` log** is w-13-write2.log (rc=0). It repeats these lines, with `write` mode in place of the last "check mode" line, and ends:
```
PASS write: the file is still the head's bytes
PASS write: the file written reads back as the result: 308917 bytes sha256 ac1472e11fbff368f7c0e4e9f407af7d51d27638c9eae567bac9e4e795b24f3a
rc=0
```

**The two line numbers of item 5:** the paragraph line is 140 (the fourth fence goes at its end, after one space). The comment line under it is 141 (the fifth fence goes before its closing ` -->`).

**The checks at the new head**
- Script D:/wt-data/docsonly-1218/w/w-14-checks2.mjs, log w-14-checks2.log, rc=0. It re-reads the fences by a different extraction (a regex over the ruling's text). Its output:
```
PASS numstat names KNOWN-LIMITATIONS.md alone: 14 2 KNOWN-LIMITATIONS.md
PASS fences read again: 6
PASS item 99 stands once and its comment line follows it at once
PASS item 99 has one empty line before it
PASS item 100 stands once and its comment line follows it at once
PASS item 100 has one empty line before it
PASS item 101 stands once and its comment line follows it at once
PASS item 101 has one empty line before it
PASS sixth fence stands as a whole line 3 time(s), expected 3
PASS the file ends with the comment line and one newline
PASS fourth fence ends line 140, one space after the old ending
PASS fifth fence stands once before the closing ' -->' of line 141
PASS no carriage return
PASS (i) numbers in the tip's order then 91 to 101: 85 items, expected 85
PASS (ii) heading at line 261; before it 20 ascend: true; after it 65 ascend: true
PASS git diff --check exit 0, output length 0
ALL CHECKS PASSED
rc=0
```
- Cites: `node D:/wt/docsonly/scripts/plan/verify-cites.mjs`, timeout 600000, log w-15-cites2.log. The last lines are "verify:cites PASS — every rooted (in-tree) path:line reference across 3902 file(s) resolves. (267 loose reference(s) advised above.)" and rc=0.

**Numstats, as git gave them**
- d6391b00 to HEAD (w-17-numstat-commit.txt):
```
14	2	KNOWN-LIMITATIONS.md
```
- 7f366ca6 to HEAD (w-18-numstat-range.txt):
```
90	27	KNOWN-LIMITATIONS.md
133	108	QUICKSTART.md
58	47	README.md
```
- Range script w-20-range.mjs, log w-20-range.log, rc=0:
```
PASS whole range KNOWN-LIMITATIONS.md +90/-27 against at most +100/-30
PASS README.md whole range +58/-47 against d6391b00's +58/-47 over the same base
PASS QUICKSTART.md whole range +133/-108 against d6391b00's +133/-108 over the same base
PASS whole range names three files: KNOWN-LIMITATIONS.md,QUICKSTART.md,README.md
```
(The d6391b00 figures for the comparison came from `git diff --numstat 7f366ca6 d6391b00`, saved as w-19-numstat-first.txt.)

**Commit and publish**
- The commit is a6f8a7adbe85b07281ec5cf146ae7c13322f8533, signed off with `-s`, from w-16-commit-message.txt. Only KNOWN-LIMITATIONS.md was staged, by path.
- The push was a fast-forward, in its own call, with no force. No pull request was opened and no gh call was made.
- ls-remote:
```
a6f8a7adbe85b07281ec5cf146ae7c13322f8533	refs/heads/cut/docs-only-piece-after-the-sitting-on-release-v0-2
```
- `git status --porcelain` printed nothing.

**Files read**
- The rulings ADV-2026-12-18-30 and ADV-2026-12-18-28, whole.
- Amendment 4 of the form, and the earlier rulings and amendments of the first rounds.
- KNOWN-LIMITATIONS.md at the head, lines 138 to 144 and the last four lines.
- I did not read the architect's draft.

**Needed and not given:** none.

**Departures**
- My first `git commit -F` used a relative path with `-C` and failed with "could not read log file" and rc=128. Nothing was committed. I reran it with the absolute path, and the commit above is that rerun.
- The `check` log is the same text as the second block above because I print every check line.

REPORT PATH: state/consults/gates/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-build-worker-report-3.md

No call was refused.
