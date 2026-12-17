C-3 WORDS: PUBLISHED 8f6afa4e13813f276b796539f0b6e6914ff5ba45; parent 7b763cfd88be997cf8720d5a9c244c259ac0076f; +3/-3 over 3 files; mutation check exit 0; cites exit 0; test claims exit 0

Start check: fetch rc=0; HEAD and origin/cut/... both 7b763cfd88be997cf8720d5a9c244c259ac0076f; porcelain empty.

Script log (w2-04-apply.log; script is w2-03-apply.mjs; each Old/New compared by eye with the report line; D2 and D4 match, D3 matches):
```
== D2 frontends/shell/src/canvas/tileIngest.test.ts
OLD[  // The mark was removed by the C-3 fix piece (its form, section 4.2); the lines above stay as history.]
NEW[  // The mark was removed by the C-3 fix piece (its form, section 4.2); the lines above and the next two (the seam piece's RECORDED MUTATION and its OBSERVED AT 5c01a53a) stay as history.]
sha before 4cf2b6c54c9b687e7a0388f324f755c6de67ecfa759c44a5794396c957feb396
sha after  6250384edbabd8fb0ccfca7f5780b514b25298b019c3a65a24e3e9abfca3df22
== D3 frontends/shell/src/canvas/tileIngest.ts
OLD[and its tile is then marked partial.]
NEW[and the batch's tile is then marked partial.]
sha before 808bde15e11aedb88451400a4688f0cd9e1946a17040a2cbce4a84d9391a1e95
sha after  9b87bcdcffc4fb4891918292730c4a0dbc632e962d722178c631d3c1b6c5912c
== D4 frontends/shell/src/residency/candidateArmSession.realIngest.test.tsx
OLD[Only the kernel's boundary is mocked, with the mock set of]
NEW[Only the kernel's boundary, the session log and the residency instrument are mocked, with the mock set of]
sha before 75a5659936cc5a4519e721e5b1a6d87c5da2b37fc6efc9d9d80ca87323067bfb
sha after  1ab65243f615246dba627e3cf997cd284e509facb13263f3d117df08a20d6b81
rc=0
```
Numstat (7b763cfd..HEAD):
```
1	1	frontends/shell/src/canvas/tileIngest.test.ts
1	1	frontends/shell/src/canvas/tileIngest.ts
1	1	frontends/shell/src/residency/candidateArmSession.realIngest.test.tsx
```
Full diff: not pasted whole. I viewed it with lines cut at 300 characters (the cut was only in my view; the script wrote the full lines). It showed one changed line per file, equal to the Old->New pairs above and nothing else. The whole diff is available by `git -C D:/wt/c3fix diff 7b763cfd88be997cf8720d5a9c244c259ac0076f HEAD`.

Checks (logs w2-06, w2-07, w2-08):
```
verify:mutation PASS — all 6 new test(s) have a recorded mutation naming them.
rc=0
```
```
verify:cites PASS — every rooted (in-tree) path:line reference across 5677 file(s) resolves. (308 loose reference(s) advised above.)
rc=0
```
```
verify:test-claims PASS — all 1297 claimed test(s) across 369 file(s) exist or are planned, superseded or withdrawn (15 planned, 64 superseded, 17 withdrawn, advisory).
rc=0
```
Porcelain after publish: empty.
ls-remote: 8f6afa4e13813f276b796539f0b6e6914ff5ba45	refs/heads/cut/c3-fix-the-budget-check-counts-what-a-batch-would-add
df -m: before the script D: 187640 MB free, C: 98017 MB; after the checks D: 187640, C: 98023. Both above the floors.
Commit: message file w2-05-msg.txt, git commit -s; trailers Co-Authored-By and Claude-Session as given.
Files read: the architect's report from origin/main, saved as w2-02-arch.md; the three source files, read by the script.
Paths needed and not given: none.
Departures: none. The diff was displayed cut at 300 characters per line, as said above.

REPORT PATH: state/consults/gates/2026-12-17-c3-fix-the-budget-check-counts-what-a-batch-would-add-words-worker-report.md

No call was refused.
