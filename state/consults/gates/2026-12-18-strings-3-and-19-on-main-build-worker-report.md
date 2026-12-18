STRINGS 3 AND 19 ON MAIN: PUBLISHED c4c2b9e132054d80cc94ca0b1eecb037833f645b; base 66fdad7cbc59f4aac582b7764e14bda57cde5614; +8/-7 over 1 files; pre-checks exit 0; change exit 0; byte check OK; vitest exit 0; M-S3 failed as predicted; M-S19 failed as predicted; M-BC3 failed as predicted; M-BC19 failed as predicted; verify exit 0; cites exit 0; quotes exit 0

W = D:/wt-data/s319main-1218/w. Commit C = c4c2b9e132054d80cc94ca0b1eecb037833f645b, one file (frontends/shell/src/project/reopenNotices.ts).

Steps 2, 3 and 4 logs, whole (w-01-check.log, w-02-change.log, w-03-bytecheck.log):
```
ok   old3 is one line
ok   old19 is one line
ok   old3 stands exactly once as a whole line (1); 205 bytes sha256 f3a0189cf5ed024cb593087cd7dd9e50228755e5412f1ea7aef4dfc508a90865
ok   old19 stands exactly once as a whole line (1); 194 bytes sha256 c602922fea230dd33bf44350b46d8ffd78043f77cfc8a9c36962a6857a12fd8c
ok   item 3 Old (6 lines) stands once, lines in sequence (1); Old 606 bytes sha256 5d90df627fa65f61b0c5404db33d47a3befa5b918408faf460fa23b7461a09ed
ok   item 3 sequence found at line 40
item 3 New (7 lines) 680 bytes sha256 50a3629ef2bd1c1ceb9fc7b087ae0fbb3a3affcc6a76b003db42a1f9e6b5e167
ok   item 4 Old (1 lines) stands once, lines in sequence (1); Old 166 bytes sha256 027a6992ccbda8d1e77444a08f6b4e7f97c109498ffdcfd05ff3d78efd2e5994
ok   item 4 sequence found at line 123
item 4 New (1 lines) 858 bytes sha256 44f2cf6e8443def2cb12605e1e4d8f7dafdc2cb81a763c343a872c2e2023c379
ok   item 5 Old (1 lines) stands once, lines in sequence (1); Old 142 bytes sha256 70b4609fa5c00eca81c3f5f6e847f89c6a938c67102360721daef77204517c8f
ok   item 5 sequence found at line 10
item 5 New (1 lines) 167 bytes sha256 aee5cf527b961228bccc44333523a9292125f66be66d99d5427e85aae1f75267
file lines 137 bytes 12190 sha256 d69fd56f827bd1bfc42369bd1e8c30efee23c34658a667683642ed442f7d876b
CHECKS OK
rc=0
```
```
base  lines 136 bytes 12190 sha256 d69fd56f827bd1bfc42369bd1e8c30efee23c34658a667683642ed442f7d876b
after lines 137 bytes 12983 sha256 75eca02bce507249e304d24747a88d73f386f861bd9c656e8ea937421cbd43ed
CHANGE OK
rc=0
```
```
RELINKED_FILE New: 169 bytes sha256 7d6514b23c990e920b92f216068538a395fa89b4768f58f5c1d856ba09eaedb5; code points above U+007E: []
RELINKED_FILE: matches the advisor's size and sha256
WORKSPACE_TEXT New: 181 bytes sha256 fdad4682a7bc61420b3f37f3b7bab86e77fa266e6b387f94c980d5268892fdf6; code points above U+007E: []
WORKSPACE_TEXT: matches the advisor's size and sha256
approval line names both
RELINKED_FILE: literal equals its New byte for byte
WORKSPACE_TEXT: literal equals its New byte for byte
step 5: 8 lines added, 7 removed against the base
BYTE CHECK OK
rc=0
```
The byte check was re-run at the resume (w-08-bytecheck.log) and on the clean tree after the checks (w-17-bytecheck.log): BYTE CHECK OK, rc=0 each.

Record of the stop: w-06-build.log whole, then m-03-hold.txt whole.
```
rc=97
```
```
MACHINE_WAITING shared: turn of SpatialIDE held by pid 34752 since 2026-12-18T02:12:04.183Z; earlier request of SpatialIDE waiting, pid 43708
MACHINE_WAITING shared: turn of SpatialIDE held by pid 61844 since 2026-12-18T02:12:16.493Z
MACHINE_WAITING shared: turn of SpatialIDE held by pid 61844 since 2026-12-18T02:12:16.493Z
MACHINE_WAITING shared: turn of SpatialIDE held by pid 61844 since 2026-12-18T02:12:16.493Z
MACHINE_ERROR WAIT_TIMEOUT turn of SpatialIDE held by pid 61844 since 2026-12-18T02:12:16.493Z
MACHINE_NOT_HELD project=SpatialIDE shell=bash.exe:34056: no live hold of this shell, nothing done
```

Holds (each ran with -MaxWaitMinutes 30 from the resume on). Each hold log ends with MACHINE_RELEASED:
- m-01-hold.txt, bundle-viewer `npm ci`, rc=0.
- m-02-hold.txt, shell `npm ci`, rc=0.
- m-03-hold.txt, the first build, not granted (above).
- m-04-hold.txt, build, w-07-build.log: "✓ built in 5.60s", rc=0.
- m-05-hold.txt, vitest.
- m-06 to m-09-hold.txt, the four mutations.
- m-10-hold.txt, verify.

Tests (w-09-vitest.log, rc=0):
```
 Test Files  4 passed (4)
      Tests  35 passed (35)
```
Verify (w-16-verify.log, rc=0):
```
 Test Files  142 passed (142)
      Tests  1776 passed | 1 expected fail (1777)
```

Mutations, all at C. The file's sha256 was 75eca02bce507249e304d24747a88d73f386f861bd9c656e8ea937421cbd43ed before and after each, and each log says "(equals the first)". Logs: w-12-mS3.log, w-13-mS19.log, w-14-mBC3.log, w-15-mBC19.log. Each vitest run's output is in w-M-S3-vitest-out.log or w-M-S19-vitest-out.log.

M-S3:
```
  return RELINKED_FILE.replace("{parts}", () => partsOf(check));
  return CHANGED_FILE.replace("{parts}", () => partsOf(check));
     × the changed-file notice names each component 13ms
      Tests  1 failed | 3 passed (4)
AssertionError: the re-linked notice is not the first one: expected 'The project opened with the current d…' not to be 'The project opened with the current d…' // Object.is equality
 ❯ src/project/reopenNotices.test.ts:57:88
EXIT CODE 1
RESTORED sha256 75eca02bce507249e304d24747a88d73f386f861bd9c656e8ea937421cbd43ed (equals the first)
```
M-S19 (only its named test failed; openProject.test.ts and App.reopen.test.tsx stayed green, 28 of 29 passed):
```
  return WORKSPACE_TEXT.replace("{members}", () => members.join(", "));
  return WORKSPACE_TEXT.replace("{members}", () => members.join(" and "));
     × the slots are filled as given: a file name, a member list 11ms
      Tests  1 failed | 28 passed (29)
AssertionError: expected 'Saved text in filter and style contai…' to contain 'filter, style'
 ❯ src/project/reopenNotices.test.ts:64:54
EXIT CODE 1
RESTORED sha256 75eca02bce507249e304d24747a88d73f386f861bd9c656e8ea937421cbd43ed (equals the first)
```
M-BC3 (the full stop after "save it" removed; lines as the script printed them):
```
const RELINKED_FILE = "The project opened with the file you chose, and it records that file's place when you save it. That file differs from what the project recorded when it was saved.{parts}";
const RELINKED_FILE = "The project opened with the file you chose, and it records that file's place when you save it That file differs from what the project recorded when it was saved.{parts}";
FAIL RELINKED_FILE: literal differs from its New
WORKSPACE_TEXT: literal equals its New byte for byte
FAIL step 5: added line not allowed: constant RELINKED_FILE: const RELINKED_FILE = "The project opened with the file you chose, an
BYTE CHECK FAIL: 2 failure(s)
EXIT CODE 1
RESTORED sha256 75eca02bce507249e304d24747a88d73f386f861bd9c656e8ea937421cbd43ed (equals the first)
```
M-BC19 (the full stop after "direction of text" removed):
```
const WORKSPACE_TEXT = "Saved text in {members} contains invisible characters or characters that change the direction of text. The text was not changed, so what you see may not show everything it contains.";
const WORKSPACE_TEXT = "Saved text in {members} contains invisible characters or characters that change the direction of text The text was not changed, so what you see may not show everything it contains.";
RELINKED_FILE: literal equals its New byte for byte
FAIL WORKSPACE_TEXT: literal differs from its New
FAIL step 5: added line not allowed: constant WORKSPACE_TEXT: const WORKSPACE_TEXT = "Saved text in {members} contains invisible ch
BYTE CHECK FAIL: 2 failure(s)
EXIT CODE 1
RESTORED sha256 75eca02bce507249e304d24747a88d73f386f861bd9c656e8ea937421cbd43ed (equals the first)
```
Each failure names only its own constant. No other constant is named in either run's failures.

Checks at C:
- numstat against the base:
```
8	7	frontends/shell/src/project/reopenNotices.ts
```
This is 15 changed lines in 1 file, within §7's 40.
- `git status --porcelain` was empty after the commit and after the checks.
- verify-cites (w-18-cites.log): rc=0, "verify:cites PASS — every rooted (in-tree) path:line reference across 5774 file(s) resolves. (308 loose reference(s) advised above.)"
- verify-quotes (w-19-quotes.log): rc=0, "verify:quotes PASS — 425 checked, 393 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 988 ruling cites resolved, 0 ruling-cite errors."

Publish and remote:
```
c4c2b9e132054d80cc94ca0b1eecb037833f645b	refs/heads/cut/strings-3-and-19-on-main
```
No pull request was opened.

df: D: 134849 MB free and C: 100117 MB free before the change; D: 134186 MB and C: 100084 MB at the end. Both are above the floors.

Files read: the form at 2d8377379e6750a8bfab1583cf1186f9a6eabec0 (saved as w-00-form.md); reopenNotices.ts's first 80 lines; the two approved drafts and the approval file, by script, with their heading lines inspected. The mutation scripts' own output logs. I opened no other file.

Paths needed and not given: none.

Departures:
- The commit message file (w-10-msg.txt) was written by a shell heredoc, not the file-writing tool. Its text is plain.
- I added `Claude-Session: https://claude.ai/code/session_01JeU7h98xrTorztiep3Zgmg` after the Co-Authored-By line. The commit carries the `-s` sign-off line git adds.
- Two scripts of mine are not named in the brief: w-lib.mjs, which the check, change and byte-check scripts share, and w-11-mut.mjs, which runs the four mutations. Both stay in w and are not committed.
- The §0.1 fences hold the Olds; the Old at §2.2 item 3 was found at file line 40, item 4 at line 123 and item 5 at line 10.
- verify-cites and verify-quotes each moved to the background at 180 s. I waited for their notices and read my own logs.
- While verify-quotes ran I sent small background `echo` calls to receive notices. They carried no check.
- The first build hold was not granted within 4 minutes (exit 97, the record above). It was rerun after the coordinator's resume with a 30-minute wait.

REPORT PATH: state/consults/gates/2026-12-18-strings-3-and-19-on-main-build-worker-report.md

No call was refused.
