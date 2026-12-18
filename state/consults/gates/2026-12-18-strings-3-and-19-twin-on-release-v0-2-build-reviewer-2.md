VERDICT: PASS WITH NOTES — cut/strings-3-and-19-twin-on-release-v0-2 @ 5ce33eaf56ef5c3fe9c4d5dcd9d062ad21075730 — strings 3 and 19 twin at 5ce33eaf; own byte check OK; worker's check agrees; the new pre-check checks less than the form asks no; mutations 4 of 4 as predicted; ceiling fits (15 lines); clauses hold 6 of 6; case (ii) read; comments true; places that stay out; checks all exit 0; rules untouched, kept; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none

This is the second attempt of the reviewer's build gate, on ADV-2026-12-18-20, at the same head. The records are still read at e462bb0e9f8fa67a82e915132a006c4d75c1b648. The corrected byte check, r-31, ran once on the head, exited 0 and printed BYTE CHECK OK. That closes the first attempt's Evidence finding E1. Two Documentation findings, D1 and D2, are left; neither blocks, and the custodian closes both before the merge request. My folder is D:/wt-data/s319twin-gate-1218/r.

## How r-31 was made

- **r-09's sha256 before the change:** `sha256sum r-09-bytecheck.mjs > r-32-r09-sha-before.txt`, exit 0:
```
e3257f68c4adaadcb5a2275a982a3bd2918b4b636331e482fabd2e4d79ab2120 *D:/wt-data/s319twin-gate-1218/r/r-09-bytecheck.mjs
```
  Before the change, `ls r-31-bytecheck.mjs` exited 2: the file did not exist.
- **The maker script:** I wrote D:/wt-data/s319twin-gate-1218/r/r-33-make-r31.mjs by a quoted here-document. It counts `;?$` in r-09, stops unless the count is exactly one, replaces it with `[;.]?$`, and writes r-31 with the flag `wx`. Its run was `node r-33-make-r31.mjs > r-33-make-r31.log 2>&1`, exit 0:
```
occurrences of the old text in r-09: 1
r-31 written: true
rc=0
```

## (a) The two scripts' difference, whole

`diff r-09-bytecheck.mjs r-31-bytecheck.mjs > r-34-diff-r09-r31.txt`. Exit 1, which means the files differ:
```
68c68
<   const re = new RegExp("^   - " + label + ": (\\d+) bytes, sha256 ([0-9a-f]{64});?$", "m");
---
>   const re = new RegExp("^   - " + label + ": (\\d+) bytes, sha256 ([0-9a-f]{64})[;.]?$", "m");
diffrc=1
```
The difference is that one line in `fig` and nothing else.

r-09 is unchanged. `cmp` of r-09's sha256 line taken before the change against the one taken after exited 0:
```
sha cmp rc=0
e3257f68c4adaadcb5a2275a982a3bd2918b4b636331e482fabd2e4d79ab2120 *D:/wt-data/s319twin-gate-1218/r/r-09-bytecheck.mjs
```

## (c) The head and the tree are those of the first attempt

The head and the working tree are the same as in the first attempt: the head is 5ce33eaf, the status is clean, and the file's sha256 is the one the first run printed. Read commands, saved to r-35-tree.log, exit 0:
```
5ce33eaf56ef5c3fe9c4d5dcd9d062ad21075730
rev-parse rc=0
status rc=0 porcelain-bytes=0
tree file sha256 1873882e6e6fcb666641b7a7b693e10e42d52a43e5f4baa50ed70dd6d995d7cb
tree file equals the first attempt's: true
rc=0
```
The `true` on the last check line is printed from a shell comparison with the value the first run printed.

## (b) The new run's output, whole

`node D:/wt-data/s319twin-gate-1218/r/r-31-bytecheck.mjs > D:/wt-data/s319twin-gate-1218/r/r-31-bytecheck.log 2>&1`. Exit 0. It was run once:
```
base 270ab47fa7e4cfcdcb601b8c129267860263a945
head 5ce33eaf56ef5c3fe9c4d5dcd9d062ad21075730
ok: S3: draft decodes strictly as UTF-8
ok: S3: draft holds no CR byte
ok: S3: heading line occurs exactly once (1)
ok: S3: line after heading is empty
ok: S3: next line begins with exactly three spaces then a non-space
ok: S3: line after the New is empty
S3 New: 169 bytes, sha256 7d6514b23c990e920b92f216068538a395fa89b4768f58f5c1d856ba09eaedb5
S3 code points above U+007E: none
ok: S3: no code point above U+007E
ok: S19: draft decodes strictly as UTF-8
ok: S19: draft holds no CR byte
ok: S19: heading line occurs exactly once (1)
ok: S19: line after heading is empty
ok: S19: next line begins with exactly three spaces then a non-space
ok: S19: line after the New is empty
S19 New: 181 bytes, sha256 fdad4682a7bc61420b3f37f3b7bab86e77fa266e6b387f94c980d5268892fdf6
S19 code points above U+007E: none
ok: S19: no code point above U+007E
ok: figure line for string 3 found once in the ruling
ok: figure line for string 19 found once in the ruling
string 3 ruling figure: 169 bytes, sha256 7d6514b23c990e920b92f216068538a395fa89b4768f58f5c1d856ba09eaedb5
ok: string 3: New size equals the ruling's figure
ok: string 3: New sha256 equals the ruling's figure
string 19 ruling figure: 181 bytes, sha256 fdad4682a7bc61420b3f37f3b7bab86e77fa266e6b387f94c980d5268892fdf6
ok: string 19: New size equals the ruling's figure
ok: string 19: New sha256 equals the ruling's figure
ok: main: one line holds const RELINKED_FILE = (1)
ok: main: RELINKED_FILE is one double-quoted literal and ;
ok: main: one line holds const WORKSPACE_TEXT = (1)
ok: main: WORKSPACE_TEXT is one double-quoted literal and ;
ok: main RELINKED_FILE literal equals New 3 byte for byte
ok: main WORKSPACE_TEXT literal equals New 19 byte for byte
ok: New 3: holds no double quote
ok: New 3: holds no backslash
ok: New 3: holds {parts} exactly once
ok: New 19: holds no double quote
ok: New 19: holds no backslash
ok: New 19: holds {members} exactly once
ok: New 3 ends with {parts}
approval body lines: 1
ok: approval body line names ADV-2026-12-14-02 and ADV-2026-12-14-07
ok: working tree file equals the HEAD blob
ok: working tree file holds no CR byte
ok: tree: one line holds const RELINKED_FILE = (1)
ok: tree: RELINKED_FILE is one double-quoted literal and ;
ok: tree: one line holds const WORKSPACE_TEXT = (1)
ok: tree: WORKSPACE_TEXT is one double-quoted literal and ;
ok: RELINKED_FILE literal equals New 3
ok: WORKSPACE_TEXT literal equals New 19
ok: RELINKED_FILE line: once in the tree (1) and once at f579d246 (1)
ok: RELINKED_FILE line: equals the line at f579d246
ok: WORKSPACE_TEXT line: once in the tree (1) and once at f579d246 (1)
ok: WORKSPACE_TEXT line: equals the line at f579d246
ok: W-TEXT doc line: once in the tree (1) and once at f579d246 (1)
ok: W-TEXT doc line: equals the line at f579d246
ok: form item 3 has one fence of 7 lines
ok: form item 5 has two fences (Old, New) of 1 line each
ok: the 7 doc lines stand as one run directly above RELINKED_FILE
ok: the 7-line run occurs once (1)
ok: doc text line 2 occurs once (1)
ok: doc text line 3 occurs once (1)
ok: doc text line 4 occurs once (1)
ok: doc text line 5 occurs once (1)
ok: doc text line 6 occurs once (1)
ok: header New line occurs once (1)
ok: header Old line occurs nowhere (0)
line diff base->tree: +11 -4
ok: removed lines are exactly the four of section 2.2 (header, RELINKED_FILE, WORKSPACE_TEXT, W-TEXT doc)
ok: added lines are exactly the eleven of section 2.2
numstat: 11	4	frontends/shell/src/project/reopenNotices.ts
ok: numstat is 11 in and 4 out over the one file
ok: base RELINKED_FILE line is the form's Old 3
ok: base WORKSPACE_TEXT line is the form's Old 19
other constant lines: base 24, tree 24
ok: every other constant's line equals the base's, in order
file S3 draft @ZS: 3654 bytes, sha256 5be954ff0cb46c45e488a1d8bf4173b94e7840079e1c1070910df6d2b0b16a43
file S19 draft @ZS: 3618 bytes, sha256 de0ca97420d08fef6970370e0266eb33a7b43aa74c710ec84d661451c5988930
file ADV-2026-12-18-02 @c4b8c0d2: 2893 bytes, sha256 ee14159820f64f213904c63dceeb659cb374f8052f34aef6c262e262dcde4918
file reopenNotices.ts @f579d246: 12983 bytes, sha256 75eca02bce507249e304d24747a88d73f386f861bd9c656e8ea937421cbd43ed
file approval @ZS: 1827 bytes, sha256 ffafd87e3d8812f479f7ca007e0607c55a4ce4974e33e2d425ff075911c8f798
file reopenNotices.ts working tree: 11370 bytes, sha256 1873882e6e6fcb666641b7a7b693e10e42d52a43e5f4baa50ed70dd6d995d7cb
file reopenNotices.ts @HEAD: 11370 bytes, sha256 1873882e6e6fcb666641b7a7b693e10e42d52a43e5f4baa50ed70dd6d995d7cb
file twin form @ZS: 31439 bytes, sha256 09bbfb2297f1f67cab75914bc4703d32f84799caa7b1ae5681bcdb14a6537e17
file reopenNotices.ts @base: 9792 bytes, sha256 dd41219552c85ade3bcfd48eb4b02242a9609e19da8a105450e98dae3ad45a9f
BYTE CHECK OK
rc=0
```
Step 1's figures against ADV-2026-12-18-02 item 2, as the script compared them:
- New 3: 169 bytes, sha256 7d6514b2…, equal on size and hash.
- New 19: 181 bytes, sha256 fdad4682…, equal on size and hash.

## (d) Which checks are carried from the first report and which were run again

1. **Own byte check:** run again, as r-31 above. Its result replaces the first attempt's FAIL as the proof of the bytes. The first report stays filed as it was.
2. **The worker's checks against mine:** carried unchanged. The worker's check now agrees with mine on every step, Amendment 1's string 19 figure included.
3. **The two pre-check scripts:** carried unchanged. The new pre-check does not check less than the form asks.
4. **The mutations' record:** carried unchanged. All four failed as predicted, and each file was restored to 1873882e….
5. **The ceiling:** carried unchanged: 11 in and 4 out, 15 lines in one file, against 30. r-31 printed the same numstat.
6. **The six clauses:** carried unchanged: all six hold, and case (ii) was read in the branch's code. The head is the same commit.
7. **The comments:** carried unchanged: they are true on the branch.
8. **The places that stay:** carried unchanged: they are out of the piece.
9. **The checks the form names:** carried unchanged: all exited 0. The pull request's `Product CI — shell` run is still owed.
10. **The three rules:** carried unchanged: untouched and kept.
11. **Posture:** carried unchanged: (a) changes nothing, (b) changes nothing, (c) changes nothing, (d) reaches none.

## Findings

- **Correctness:** none.
- **Evidence:** none. E1 of the first attempt is closed by r-31's run above.
- **Architecture:** none.

**D1 — Documentation (the record of the resumption). It does not block, and it must be fixed before the merge, in the pull request's body.** The new pre-check, w-03-precheck.mjs, makes a third change: the `above` guard for `ri <= 0`. ADV-2026-12-18-19 item 1 allows the two changes and no other (that is the ruling's wording, not the human's). The guard does not make the check weaker: where the old script stopped with a TypeError, the new one fails the check and names it. The worker disclosed the change. The pull request's body should name it beside the scripts' difference.

**D2 — Documentation (a record on main, outside the piece). It does not block, and it must be fixed before the merge, by the custodian's appended note in the records commit that files these reports.** The worker's second report, filed at `state/consults/gates/2026-12-18-strings-3-and-19-twin-on-release-v0-2-build-worker-report-2.md`, ends with a REPORT PATH line that names the first report's path, without `-2`.

There are no proposed corrections to comments or test text, and no amendment to the form. No byte of the human's was found different.

## Files read in this attempt

- D:/wt-data/s319twin-gate-1218/r/r-09-bytecheck.mjs: by the maker script and by diff and sha256.
- D:/wt-data/s319twin-gate-1218/r/r-31-bytecheck.mjs: by diff.
- frontends/shell/src/project/reopenNotices.ts in D:/wt/s319twin: by sha256, and by r-31, which reads the same git objects as r-09.

## Files written in this attempt

All are in D:/wt-data/s319twin-gate-1218/r: r-31-bytecheck.mjs, r-31-bytecheck.log, r-32-r09-sha-before.txt, r-33-make-r31.mjs, r-33-make-r31.log, r-34-diff-r09-r31.txt, r-34-r09-sha-after.txt and r-35-tree.log. Nothing outside that folder was changed.

REPORT PATH: state/consults/gates/2026-12-18-strings-3-and-19-twin-on-release-v0-2-build-reviewer-2.md

No call was refused.
