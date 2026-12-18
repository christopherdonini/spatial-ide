STRINGS 3 AND 19 TWIN: PUBLISHED 5ce33eaf56ef5c3fe9c4d5dcd9d062ad21075730; base 270ab47fa7e4cfcdcb601b8c129267860263a945; +11/-4 over 1 files; pre-checks exit 0 (w-03; the first script w-02 exited 1); change exit 0; byte check tree OK head OK; vitest exit 0; M-S3 failed as predicted; M-S19 failed as predicted; M-BC3 failed as predicted; M-BC19 failed as predicted; verify exit 0; cites exit 0; quotes exit 0

B = 270ab47fa7e4cfcdcb601b8c129267860263a945 (origin/release/v0.2, so no diff check owed). O = 8f5337249366eaead40a99029a919235ba663bf7 (ZS is an ancestor, exit 0). Base = B. Branch cut/strings-3-and-19-twin-on-release-v0-2 in D:/wt/s319twin. ls-remote shows 5ce33eaf56ef5c3fe9c4d5dcd9d062ad21075730. `git status --porcelain` is empty. No pull request opened.

All logs and scripts are in D:/wt-data/s319twin-build-1218/w.

**Pre-check scripts**
- w-02-precheck.mjs, log w-02-precheck.log, rc=1, left as they were. Its FAIL lines were:
```
FAIL: item 3 line already stands in file: /**
FAIL: item 3 line already stands in file:  */
```
- w-03-precheck.mjs, new log w-03-precheck.log, rc=0, ends PRECHECK OK. The old script's literal check could never hold, because `/**` and ` */` stand elsewhere in the file. The new one checks lines 2 to 6 of the fence and the seven lines as a run.
- The diff is in w-03-diff.txt; its exit code is the one printed there, diffrc=1, meaning the files differ. Whole:
```
27,28c27,37
< for (const l of s.doc7) if (L.countLine(lines, l) !== 0) L.fail("item 3 line already stands in file: " + l.slice(0, 40));
< console.log("item 3: no line stands in the file (checked each)");
---
> else {
>   const text5 = s.doc7.slice(1, 6);
>   const standing = text5.filter((l) => L.countLine(lines, l) !== 0);
>   let runAt = -1;
>   for (let i = 0; i + 7 <= lines.length; i++) {
>     if (s.doc7.every((l, k) => lines[i + k] === l)) { runAt = i; break; }
>   }
>   console.log(`item 3: text lines (2 to 6) standing in the file: ${standing.length}; the seven lines as one consecutive run: ${runAt >= 0 ? "found at index " + runAt : "not found"}`);
>   if (standing.length !== 0 || runAt >= 0) L.fail("item 3 text lines or run stand in the file");
>   else console.log("item 3: none of the five text lines stands in the file, and the seven lines are not a consecutive run in it");
> }
30,31c39,41
< console.log("line above RELINKED_FILE begins: " + lines[ri - 1].slice(0, 30));
< if (!lines[ri - 1].startsWith("const CHANGED_FILE = ")) L.fail("line above RELINKED_FILE");
---
> const above = ri > 0 ? lines[ri - 1] : "";
> console.log("line above RELINKED_FILE begins: " + above.slice(0, 30));
> if (!above.startsWith("const CHANGED_FILE = ")) L.fail("line above RELINKED_FILE");
```
- Departure: the second hunk (the `above` guard against ri = 0) is a change beyond the two the ruling named. It does not alter any outcome. w-lib.mjs was not changed.

**New pre-check log, whole lines apart from the cut-short text lines**
```
Old S3: stands 1 time(s) as a whole line in the file at base
Old S19: stands 1 time(s) as a whole line in the file at base
item 3: text lines (2 to 6) standing in the file: 0; the seven lines as one consecutive run: not found
item 3: none of the five text lines stands in the file, and the seven lines are not a consecutive run in it
line above RELINKED_FILE begins: const CHANGED_FILE = "The proj
item5 Old: stands 1 time(s) as a whole line in the file at base
W-TEXT doc lines in file: 1
at P: 1, at M: 1
W-TEXT doc at base equals that line at P
at M, lines beginning const RELINKED_FILE = : 1
at M, lines beginning const WORKSPACE_TEXT = : 1
PRECHECK OK
rc=0
```
The log w-03-precheck.log also gives each Old and New's byte size and sha256.

**Change (w-04-change.mjs, w-04-change.log)**
- The built S3 and S19 lines equal main's lines at M. No Old stands afterwards. Each New line stands once, the seven doc lines are one run, and exactly 4 other lines changed.
- Base: 9792 bytes, sha256 dd41219552c85ade3bcfd48eb4b02242a9609e19da8a105450e98dae3ad45a9f. After: 11370 bytes, sha256 1873882e6e6fcb666641b7a7b693e10e42d52a43e5f4baa50ed70dd6d995d7cb.
- The script's "after" line prints "127 lines". That label is a bug of mine, because it reuses the base's count. The file has 133 newlines. The log ends CHANGE OK, rc=0.

**Byte check (w-05-bytecheck.mjs; logs w-05-bytecheck-tree.log and w-11-bytecheck-head.log)**
- Every line is printed as "ok" only from the comparison it names.
- New 3 is 169 bytes, sha256 7d6514b23c990e920b92f216068538a395fa89b4768f58f5c1d856ba09eaedb5. New 19 is 181 bytes, sha256 fdad4682a7bc61420b3f37f3b7bab86e77fa266e6b387f94c980d5268892fdf6. Both equal the figures read from the ruling at c4b8c0d23bc4fdee52d3e23e2cec80aa84f9bda4.
- Both logs end:
```
file (head): 11370 bytes, sha256 1873882e6e6fcb666641b7a7b693e10e42d52a43e5f4baa50ed70dd6d995d7cb
BYTE CHECK OK
rc=0
```
- The tree log reads "file (tree)" and `head 270ab47f...`, the base. The head log reads `head 5ce33eaf...`.
- In head mode I read the file from HEAD and diff base to HEAD. That is my reading of "against HEAD".

**Preparation and tests**
- Holds m-01 to m-07 were all granted; none was refused or timed out.
- npm ci in bundle-viewer: w-06, rc=0. npm ci in shell: w-07, rc=0. npm run build: w-08, rc=0.
- vitest (w-09-vitest.log), rc=0:
```
 Test Files  3 passed (3)
      Tests  20 passed (20)
```

**Commit**
- 5ce33eaf56ef5c3fe9c4d5dcd9d062ad21075730, the one file staged by path. The subject is the brief's; the trailers are Co-Authored-By and Claude-Session. The sign-off line was added by `-s`, not typed.
- Message file: w-10-commitmsg.txt.

**Mutations, at 5ce33eaf56ef5c3fe9c4d5dcd9d062ad21075730**
(w-12-mut.mjs; logs w-13, w-14, w-15-mut-M-BC3.log and w-15-mut-M-BC19.log; run outputs w-12-<id>-run.out)
- Every run first confirmed its target text stands exactly once. Each ended with `RESTORED` and a sha256 equal to the first, 1873882e6e6fcb666641b7a7b693e10e42d52a43e5f4baa50ed70dd6d995d7cb.
- The M-BC runs were run outside a hold, because they are light node runs and the brief asked a hold only for M-S3 and M-S19.
- M-S3 (hold m-05), test run exit 1:
```
    × the changed-file notice names each component 8ms
     Tests  1 failed | 2 passed (3)
 FAIL  src/project/reopenNotices.test.ts > the reopen's notices (Amendment 54 T-6) > the changed-file notice names each component
AssertionError: the re-linked notice is not the first one: expected 'The project opened with the current d…' not to be 'The project opened with the current d…' // Object.is equality
```
  The line changed was `  return RELINKED_FILE.replace("{parts}", () => partsOf(check));`, which became the same with `CHANGED_FILE`.
- M-S19 (hold m-06), test run exit 1:
```
    × the slots are filled as given: a file name, a member list 13ms
     Tests  1 failed | 19 passed (20)
 FAIL  src/project/reopenNotices.test.ts > the reopen's notices (Amendment 54 T-6) > the slots are filled as given: a file name, a member list
AssertionError: expected 'Saved text in filter and style contai…' to contain 'filter, style'
```
  T-9 and T-13 stayed green. The line changed was `members.join(", ")` to `members.join(" and ")`.
- M-BC3 (the full stop after "save it" removed), byte check exit 1:
```
BYTE CHECK FAIL: RELINKED_FILE: literal equals its New
BYTE CHECK FAIL: RELINKED_FILE: line occurs once and equals M's
BYTE CHECK FAIL: every added line is one of §2.2's -- RELINKED_FILE
BYTE CHECK FAIL: the added lines are exactly §2.2's eleven
BYTE CHECK FAIL: 4 check(s)
```
- M-BC19 (the full stop after "direction of text" removed), byte check exit 1:
```
BYTE CHECK FAIL: WORKSPACE_TEXT: literal equals its New
BYTE CHECK FAIL: WORKSPACE_TEXT: line occurs once and equals M's
BYTE CHECK FAIL: every added line is one of §2.2's -- WORKSPACE_TEXT
BYTE CHECK FAIL: the added lines are exactly §2.2's eleven
BYTE CHECK FAIL: 4 check(s)
```
  Each of the two BC runs named only its own constant. The two lines that do not name a constant are the ones that name no constant by design: "the added lines are exactly §2.2's eleven" and the total-count line.

**Checks at C**
- `npm run verify` (hold m-07, w-16-verify.log): rc=0. Its last lines are `ℹ pass 7`, `ℹ fail 0`, then rc=0.
- numstat from base to HEAD (w-17-numstat.txt): `11	4	frontends/shell/src/project/reopenNotices.ts`, exit 0. That is within the 30 lines of §7.
- `git status --porcelain`: empty.
- verify-cites (w-18-cites.log): `verify:cites PASS`, rc=0.
- verify-quotes (w-19-quotes.log): `verify:quotes PASS`, rc=0. It ran 180 seconds and moved to the background; I read only my own log after its notice.

Floors: C: above the floor and D: above the floor, checked before step 3, before step 5 (after the second npm ci) and at the end.

Files read: the twin form and main's form (both at ZS), the approval file's lines in the byte check, the two drafts' fences, the ruling's figure lines at c4b8c0d23bc4, and reopenNotices.ts at the base, P and M. Paths needed and not given: none.

Other departures: w-04's mislabelled "127 lines" (above); w-05's check of the approval looks for a non-heading line naming both ADV-2026-12-14-02 and ADV-2026-12-14-07, which is my reading of "the approval file's body line".

REPORT PATH: state/consults/gates/2026-12-18-strings-3-and-19-twin-on-release-v0-2-build-worker-report.md

No call was refused.
