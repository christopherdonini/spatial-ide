VERDICT: PASS WITH NOTES. Branch cut/strings-block-v-the-twenty-marks-twin-on-release-v0-2 @ cd75d7b7d0172e70c92dd3b7f5ed68537a57930e. The twenty strings and nine test lines lose only the mark, and the words test differs from main's only in the three declared ways. No Correctness or Evidence finding. Own byte check OK (0 mismatches); words test 72/0 yes; declared differences only yes; slot list equal yes; dated lines 8; C1 opening line equal; head opening line equal; the skip hid nothing else; trees as observed yes; rules kept; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none.

BASE confirmed. `git -C D:/wt/blockv-twin merge-base bb02c0390837c99e6bdeff5b9cbea300456832f0 cd75d7b7d0172e70c92dd3b7f5ed68537a57930e` exited 0 and printed:
```
bb02c0390837c99e6bdeff5b9cbea300456832f0
```
`git log --format='%H %P' BASE..cd75d7b7…` exited 0 and printed:
```
cd75d7b7d0172e70c92dd3b7f5ed68537a57930e 36c21a8499ace085c3ca45ef80f2bd6e449a282a
36c21a8499ace085c3ca45ef80f2bd6e449a282a bb02c0390837c99e6bdeff5b9cbea300456832f0
```
`git diff BASE...cd75d7b7… --numstat` exited 0 and printed (saved as r-05-numstat.txt):
```
1	1	frontends/shell/MANUAL-WALKTHROUGH.md
1	1	frontends/shell/src/App.selection.test.tsx
8	8	frontends/shell/src/feature/FeatureTab.test.tsx
13	13	frontends/shell/src/feature/FeatureTab.tsx
2	2	frontends/shell/src/feature/ToolSwitch.tsx
6	6	frontends/shell/src/layout/StudioLayout.tsx
72	0	frontends/shell/src/layout/StudioLayout.words.test.tsx
```
`git show --stat` of each commit exited 0 (r-06, r-07). I leave out their header lines here because they carry an email address and sign-off lines. The file lines, C1 then C2:
```
 frontends/shell/MANUAL-WALKTHROUGH.md              |  2 +-
 frontends/shell/src/App.selection.test.tsx         |  2 +-
 frontends/shell/src/feature/FeatureTab.test.tsx    | 16 ++---
 frontends/shell/src/feature/FeatureTab.tsx         | 26 ++++----
 frontends/shell/src/feature/ToolSwitch.tsx         |  4 +-
 frontends/shell/src/layout/StudioLayout.tsx        | 12 ++--
 .../shell/src/layout/StudioLayout.words.test.tsx   | 72 ++++++++++++++++++++++
 7 files changed, 103 insertions(+), 31 deletions(-)
```
```
 frontends/shell/src/layout/StudioLayout.words.test.tsx | 16 ++++++++--------
 1 file changed, 8 insertions(+), 8 deletions(-)
```

---

## Check 1: my own byte check, written from the form as amended

**Script history (disclosed).** I wrote r-20-bytecheck.mjs from section 5's steps 1 to 8 with Amendment 1. Reviewing it before any run, I found one bug: the row number expected in the dated-line check was off by one for M-182 to M-187. I also decided that two cross-checks that are not steps of the form, A and B, should print notes and not fail. r-20 was never run, and I did not overwrite it. r-21-fix.mjs made the corrected copy r-22-bytecheck.mjs (r-21-fix.log: `r-22 written`, rc=0). r-22 was then run once and passed. Nothing was edited after a run.

**The run.** `node D:/wt-data/blockv-twin-gate-1218/r/r-22-bytecheck.mjs > D:/wt-data/blockv-twin-gate-1218/r/r-23-bytecheck.log 2>&1` exited 0. A porcelain check after it printed 0 lines. The log, whole:
```
step 1 base bb02c0390837c99e6bdeff5b9cbea300456832f0 (merge-base with origin/release/v0.2: bb02c0390837c99e6bdeff5b9cbea300456832f0) head cd75d7b7d0172e70c92dd3b7f5ed68537a57930e
step 1 head^ 36c21a8499ace085c3ca45ef80f2bd6e449a282a C1^ bb02c0390837c99e6bdeff5b9cbea300456832f0
ref pr395 header + lines 1; pr399 walkthrough -/+ 1/1; pr399 words + lines 71 noeol 0
step 3 files in diff 7
step 3 frontends/shell/src/feature/FeatureTab.tsx hunks 11 minus 13 plus 13 uneven hunks 0
step 3 frontends/shell/src/feature/ToolSwitch.tsx hunks 2 minus 2 plus 2 uneven hunks 0
step 3 frontends/shell/src/layout/StudioLayout.tsx hunks 6 minus 6 plus 6 uneven hunks 0
step 3 frontends/shell/src/feature/FeatureTab.test.tsx hunks 7 minus 8 plus 8 uneven hunks 0
step 3 frontends/shell/src/App.selection.test.tsx hunks 1 minus 1 plus 1 uneven hunks 0
step 3 frontends/shell/src/layout/StudioLayout.words.test.tsx (new file; hunk test not applied, see step 7): hunks 1 minus 0 plus 72
step 3 frontends/shell/MANUAL-WALKTHROUGH.md hunks 1 minus 1 plus 1 uneven hunks 0
step 3 header: + equals pr395 + true; - bytes 107 + bytes 235
step 3 U10: + equals pr399 + true; - equals pr399 - true; - bytes 623 + bytes 493
step 3 pairs 31 = Olds 29 + U10 1 + header 1
step 2 Olds per file {"frontends/shell/src/feature/FeatureTab.tsx":12,"frontends/shell/src/feature/ToolSwitch.tsx":2,"frontends/shell/src/layout/StudioLayout.tsx":6,"frontends/shell/src/feature/FeatureTab.test.tsx":8,"frontends/shell/src/App.selection.test.tsx":1}
check A source New lines equal to a + line of pr395/pr399: 19 of 20; others: ["row 185 hidden condition only: frontends/shell/src/layout/StudioLayout.tsx"]
check A (a note, not a form step) as expected true
check B test New lines found whole in main's file at ZS: 9 of 9
check C draft fenced Old strings 20 (expect 20), each in exactly one Old of its file
step 4 frontends/shell/MANUAL-WALKTHROUGH.md 1/1 declared 1/1
step 4 frontends/shell/src/App.selection.test.tsx 1/1 declared 1/1
step 4 frontends/shell/src/feature/FeatureTab.test.tsx 8/8 declared 8/8
step 4 frontends/shell/src/feature/FeatureTab.tsx 13/13 declared 13/13
step 4 frontends/shell/src/feature/ToolSwitch.tsx 2/2 declared 2/2
step 4 frontends/shell/src/layout/StudioLayout.tsx 6/6 declared 6/6
step 4 frontends/shell/src/layout/StudioLayout.words.test.tsx 72/0 declared 72/0
step 4 files 7 total changed lines 134 (ceiling 140)
step 4 base..C1 {"frontends/shell/MANUAL-WALKTHROUGH.md":[1,1],"frontends/shell/src/App.selection.test.tsx":[1,1],"frontends/shell/src/feature/FeatureTab.test.tsx":[8,8],"frontends/shell/src/feature/FeatureTab.tsx":[13,13],"frontends/shell/src/feature/ToolSwitch.tsx":[2,2],"frontends/shell/src/layout/StudioLayout.tsx":[6,6],"frontends/shell/src/layout/StudioLayout.words.test.tsx":[72,0]}
step 4 C1..head {"frontends/shell/src/layout/StudioLayout.words.test.tsx":[8,8]}
step 5 frontends/shell/src/feature/FeatureTab.tsx lines with mark 15 then 3; occurrences 15 then 3
step 5 frontends/shell/src/feature/ToolSwitch.tsx lines with mark 2 then 0; occurrences 2 then 0
step 5 frontends/shell/src/layout/StudioLayout.tsx lines with mark 6 then 0; occurrences 6 then 0
step 5 frontends/shell/src/feature/FeatureTab.test.tsx lines with mark 13 then 5; occurrences 16 then 8
step 5 frontends/shell/src/App.selection.test.tsx lines with mark 7 then 6; occurrences 7 then 6
step 5 frontends/shell/MANUAL-WALKTHROUGH.md lines with mark 22 then 22; occurrences 29 then 29
step 6 rows 168/169 source lines base 2 head 2 same true
step 6 expectations FeatureTab.test base 2 head 2 same true; App.selection (RB11) base 1 head 1 same true
step 7 fences: form Amendment 1 2, -05 1, -06 1
step 7 form fence 1 equals -06 fence true; form fence 2 equals -05 fence true
step 7 head words test bytes 5391 lines 72 final LF true CR 0; C1 lines 72; main(ZS) lines 73; pr399 lines 71
step 7 against main at ZS: {"pre":true,"mid":true,"postExceptRender":true,"render":true,"renderHasOthers":false,"theirsHasOthers":true,"slotsEqual":false,"datedEqual":false}
step 7 against pr399 file: {"pre":true,"mid":true,"postExceptRender":true,"render":true,"renderHasOthers":false,"theirsHasOthers":true,"slotsEqual":false,"datedEqual":false}
step 7 line counts head: pre 19 slots 18 mid 2 dated 8 post 25
step 7 line counts main: pre 19 slots 19 mid 2 dated 8 post 25
step 7 line counts pr399: pre 19 slots 17 mid 2 dated 8 post 25
step 7 slot 1 twin "topBar.tools": null, branch "topBar.tools": null, equal
step 7 slot 2 twin "region.layers": null, branch "region.layers": null, equal
step 7 slot 3 twin "region.map": null, branch "region.map": null, equal
step 7 slot 4 twin "section.source": null, branch "section.source": null, equal
step 7 slot 5 twin "section.filter": null, branch "section.filter": null, equal
step 7 slot 6 twin "section.export": null, branch "section.export": null, equal
step 7 slot 7 twin "inspector.style": null, branch "inspector.style": null, equal
step 7 slot 8 twin "inspector.feature": null, branch "inspector.feature": null, equal
step 7 slot 9 twin "activity.console": null, branch "activity.console": null, equal
step 7 slot 10 twin "activity.notices": null, branch "activity.notices": null, equal
step 7 slot 11 twin "activity.table": null, branch "activity.table": null, equal
step 7 slot 12 twin "attention.sessionEnded": null, branch "attention.sessionEnded": null, equal
step 7 slot 13 twin "attention.canvasRefusal": null, branch "attention.canvasRefusal": null, equal
step 7 slot 14 twin "attention.viewportRefusal": null, branch "attention.viewportRefusal": null, equal
step 7 slot 15 twin "status.residency": null, branch "status.residency": null, equal
step 7 slot 16 twin "status.scanLiveness": null, branch "status.scanLiveness": null, equal
step 7 slot 17 twin "status.scanIncomplete": null, branch "status.scanIncomplete": null, equal
step 7 slot 18 twin "status.sourceWatch": null, branch "status.sourceWatch": null, equal
step 7 slots out of main's list: activity.problems, activity.jobs, attention.top, status.scale; in: attention.sessionEnded, attention.canvasRefusal, attention.viewportRefusal; common entries in main's order: true
step 7 dated lines head 8 C1 8 main 8
step 7 C1 holds the words test true; C1 opening line equals -06 fence true
step 7 head opening line: date found 2026-12-18; equals -05 template with that date and C1 true
step 7 C1 committer date 2026-12-18T03:08:55+01:00
step 7 dated 2 red first: names row and C1 in full true; text before the observation equals main's true; equals C1's true; C1 line ends Predicted true
step 7 dated 3 M-182: names row and C1 in full true; text before the observation equals main's true; equals C1's true; C1 line ends Predicted true
step 7 dated 4 M-183: names row and C1 in full true; text before the observation equals main's true; equals C1's true; C1 line ends Predicted true
step 7 dated 5 M-184: names row and C1 in full true; text before the observation equals main's true; equals C1's true; C1 line ends Predicted true
step 7 dated 6 M-185: names row and C1 in full true; text before the observation equals main's true; equals C1's true; C1 line ends Predicted true
step 7 dated 7 M-186: names row and C1 in full true; text before the observation equals main's true; equals C1's true; C1 line ends Predicted true
step 7 dated 8 M-187: names row and C1 in full true; text before the observation equals main's true; equals C1's true; C1 line ends Predicted true
step 7 C1 to head: lines that differ [40,41,42,43,44,45,46,47]
step 8 frontends/shell/src/feature/FeatureTab.tsx base 9695 61bb54e8978aa2c496743ae19fac57bde02a856d1cbc9d7242954e00940fb544 | C1 9619 17c74a727795dc577ffc351928dc600e4998c349cf5a25a0b1da8b78e5649819 | head 9619 17c74a727795dc577ffc351928dc600e4998c349cf5a25a0b1da8b78e5649819
step 8 frontends/shell/src/feature/ToolSwitch.tsx base 3860 aea76fe6ccc5ac5f89e398f1b57d8062e42b7bb88ed3c8b4e72e6b36e6589de8 | C1 3826 61170881f36b7f754f88138cfc661e0a14b8a6baefe0224b7677273ddd617ac5 | head 3826 61170881f36b7f754f88138cfc661e0a14b8a6baefe0224b7677273ddd617ac5
step 8 frontends/shell/src/layout/StudioLayout.tsx base 21363 8f3c9069fd9db11d7200a7e6f4c7f552ebf8f45f3a5293f1e0cfce8b150717ae | C1 21261 bf16d36d6c4e1f6a9971c70c502dfc92a01abf3be9e7a70a12004c77cf2f9bf6 | head 21261 bf16d36d6c4e1f6a9971c70c502dfc92a01abf3be9e7a70a12004c77cf2f9bf6
step 8 frontends/shell/src/feature/FeatureTab.test.tsx base 17349 7290947858a8b76c3324e98fc700725fb1cf0ee0681607763c55e205abe26536 | C1 17213 55293f05e4cdf10e85488054c33e6715f244deb60ba8de362d946249d355a79d | head 17213 55293f05e4cdf10e85488054c33e6715f244deb60ba8de362d946249d355a79d
step 8 frontends/shell/src/App.selection.test.tsx base 79641 f6ed68c0cf4a016d1003723e07b6b868b20cfa5a3b617c9aede483bef56f9451 | C1 79624 8f2c87ab70b26a3315f9367f4190cb6f2765e1d04c1b610816407eb3cd587e5f | head 79624 8f2c87ab70b26a3315f9367f4190cb6f2765e1d04c1b610816407eb3cd587e5f
step 8 frontends/shell/src/layout/StudioLayout.words.test.tsx base absent | C1 4339 f458675e90460866005c7796d46865b1da2bf15f2b9a8ae97ff13edd370f3c77 | head 5391 b624f7142504b63df6cbcdcbfae243c0220062112413f32cf9fbf75a9287b647
step 8 frontends/shell/MANUAL-WALKTHROUGH.md base 426017 bfea68c095df2e32c7a187173d5f309a78b92ae361577d3231b0d25c46f56a04 | C1 425887 53d4d8ac0252fbcaa02a0e3bb01c847331199a0cb9185cd029ebea6442a99879 | head 425887 53d4d8ac0252fbcaa02a0e3bb01c847331199a0cb9185cd029ebea6442a99879
step 8 frontends/shell/src/layout/StudioLayout.test.tsx base 15719 f71b35ca3a56e6ac6470b7907f19744a9501a840124351a0b2c17b17c44528a7 | C1 15719 f71b35ca3a56e6ac6470b7907f19744a9501a840124351a0b2c17b17c44528a7 | head 15719 f71b35ca3a56e6ac6470b7907f19744a9501a840124351a0b2c17b17c44528a7
R-BYTECHECK OK
rc=0
```

**What it finds, in so many words:**
- **The hunk test, for every file but the words test.** It finds every hunk even and every line paired, in all six files: FeatureTab.tsx 11 hunks 13/13, ToolSwitch.tsx 2 hunks 2/2, StudioLayout.tsx 6 hunks 6/6, FeatureTab.test.tsx 7 hunks 8/8, App.selection.test.tsx 1 hunk 1/1, MANUAL-WALKTHROUGH.md 1 hunk 1/1.
  - The 29 Olds (12 + 2 + 6 source lines, 8 + 1 test lines) each occur once at base and hold the mark once. Each '+' line is its Old with the 17 bytes taken out, occurs once at head, and the Old is gone.
  - The two exceptions match main: the header '+' line equals pr395's header '+' line, and the U10 '+' line equals pr399's '+' line. The U10 '-' line also equals pr399's '-' line.
- **The words test, its counts:** 72 added and 0 removed, against Amendment 1's 72. It is 72 lines, LF only, with a final newline, and absent at base.
- **The words test, its text against main.** Against main's file at ZS (73 lines) and against PR 399's file (the 71 '+' lines of pr399-net.diff), the text is identical outside three places:
  - the NO_SLOTS entries (difference (i));
  - the render line, which equals main's with ` attentionOthers={0}` removed (difference (ii));
  - the eight dated lines (difference (iii)).

  The 19-line header and import block, the 2 lines between the slots and the dated lines, and the 25-line test body all match byte for byte. There is no other difference.
- **The slot list.** It equals the branch's own `StudioLayout.test.tsx` NO_SLOTS entry by entry: 18 of 18, in that file's order. Against main's list, out are `activity.problems`, `activity.jobs`, `attention.top` and `status.scale`; in are `attention.sessionEnded`, `attention.canvasRefusal` and `attention.viewportRefusal`. That is exactly Amendment 1 item 2.
- **The dated lines.** There are eight at head (lines 40 to 47) and eight at C1. C2 changes only those eight lines (C1..head numstat 8/8, one file).
- **The opening lines.** C1 holds the words test. C1's opening line equals the fence of ADV-2026-12-18-06, and that fence equals Amendment 1's first fence. The head's opening line equals the line of ADV-2026-12-18-05 item 3 with 2026-12-18 and C1's full id filled in; that fence equals Amendment 1's second fence.
- **Marks per file (step 5), base then head:**
  - FeatureTab.tsx 15 then 3; ToolSwitch.tsx 2 then 0; StudioLayout.tsx 6 then 0; FeatureTab.test.tsx 13 then 5; App.selection.test.tsx 7 then 6 (lines that hold the mark, as declared).
  - MANUAL-WALKTHROUGH.md is unchanged: 22 then 22 lines, 29 then 29 occurrences.
- **Rows 168 and 169 (step 6).** Both source lines (`lastClickLine`, the `feature` case) and their three expectations (two in FeatureTab.test.tsx, RB11 in App.selection.test.tsx) are the same at base and head, keep the mark, and are in no '-' line of the diff.

## Check 2: the worker's check and its change

`diff w-11-bytecheck2.mjs w-32-bytecheck3.mjs` exited 1 (r-18-scripts.diff). Whole:
```
52c52
<   const flush = () => { if (file && (minus.length || plus.length)) { if (minus.length !== plus.length) no("hunk sizes in " + file + " " + minus.length + "/" + plus.length); for (let i = 0; i < Math.min(minus.length, plus.length); i++) pairs.push({ file, minus: minus[i], plus: plus[i] }); } minus = []; plus = []; };
---
>   const flush = () => { if (file && (minus.length || plus.length)) { if (minus.length !== plus.length && !file.endsWith("StudioLayout.words.test.tsx")) no("hunk sizes in " + file + " " + minus.length + "/" + plus.length); for (let i = 0; i < Math.min(minus.length, plus.length); i++) pairs.push({ file, minus: minus[i], plus: plus[i] }); } minus = []; plus = []; };
```
I read the three logs whole and compared them (r-24-worker-logs.txt; the diffs exited 1):
```
== w-29 vs w-31
1c1
< step 1 base bb02c0390837c99e6bdeff5b9cbea300456832f0 head 36c21a8499ace085c3ca45ef80f2bd6e449a282a (working tree)
---
> step 1 base bb02c0390837c99e6bdeff5b9cbea300456832f0 head cd75d7b7d0172e70c92dd3b7f5ed68537a57930e
rc=1
== w-31 vs w-33
2d1
< MISMATCH: hunk sizes in frontends/shell/src/layout/StudioLayout.words.test.tsx 0/72
96,97c95,96
< BYTECHECK FAIL (1)
< rc=1
---
> BYTECHECK OK
> rc=0
rc=1
```
**The skip hid nothing else.**
- The one changed condition only stops the "hunk sizes" message for the words file. The pairing loop is the same in both scripts, and for that file it pairs `Math.min(0, 72)` = 0 lines in either version.
- The words test is new at BASE, so every hunk of it is 0/N. My check finds one hunk, 0/72.
- The three logs are identical apart from the head label, that one MISMATCH line and the verdict.
- The words file is covered elsewhere: by step 4 (72/0) and by step 7, which my check ran independently and which passed.

The process failure stands as ADV-2026-12-18-10 item 2 records it. w-29 was the pre-commit run on the C2 tree; it shows FAIL and was written at 02:29:19Z, and C2 was committed at 02:29:28Z.

## Check 3: the trees of the observations

`git reflog --date=iso -12` exited 0 (r-25-reflog.txt):
```
cd75d7b7d HEAD@{2026-12-18 03:29:28 +0100}: commit: docs: block (v) twin on release/v0.2: red first and the six mutations of the words test recorded as observed at the first commit
36c21a849 HEAD@{2026-12-18 03:29:16 +0100}: reset: moving to HEAD
36c21a849 HEAD@{2026-12-18 03:08:55 +0100}: commit: fix: block (v) on release/v0.2, the twin of pull requests 395 and 399: the twenty strings lose their draft mark (ADV-2026-12-17-32 item 12, ADV-2026-12-18-03)
bb02c0390 HEAD@{2026-12-18 03:29:16 +0100}: reset: moving to HEAD
bb02c0390 HEAD@{2026-12-18 02:03:24 +0100}: 
```
That transcription is wrong on its fourth line: the tool printed `bb02c0390 HEAD@{2026-12-18 02:03:34 +0100}: reset: moving to HEAD`. The second command's output below gives the same entry with 02:03:34.

`git reflog --format=...` exited 0 and printed:
```
cd75d7b7d0172e70c92dd3b7f5ed68537a57930e HEAD@{2026-12-18 03:29:28 +0100} commit: docs: block (v) twin on release/v0.2: red first and the six mutations of the words test recorded as observed at the first commit 2026-12-18 03:29:28 +0100
36c21a8499ace085c3ca45ef80f2bd6e449a282a HEAD@{2026-12-18 03:29:16 +0100} reset: moving to HEAD 2026-12-18 03:08:55 +0100
36c21a8499ace085c3ca45ef80f2bd6e449a282a HEAD@{2026-12-18 03:08:55 +0100} commit: fix: block (v) on release/v0.2, the twin of pull requests 395 and 399: the twenty strings lose their draft mark (ADV-2026-12-17-32 item 12, ADV-2026-12-18-03)
bb02c0390837c99e6bdeff5b9cbea300456832f0 HEAD@{2026-12-18 02:03:34 +0100} reset: moving to HEAD 2026-12-17 22:35:45 +0100
bb02c0390837c99e6bdeff5b9cbea300456832f0 HEAD@{2026-12-18 02:03:24 +0100}  2026-12-17 22:35:45 +0100
```
`node r-27-obs-check.mjs > r-28-obs-check.log` exited 0. Its mtimes, UTC, the lines that matter:
```
mtime 2026-12-18T02:09:25.458Z w-16-obs-red.log
mtime 2026-12-18T02:29:01.671Z w-26-obs-m187.log
mtime 2026-12-18T02:29:16.351Z w-28-second.log
mtime 2026-12-18T02:29:19.176Z w-29-bytecheck-3-prec.log
mtime 2026-12-18T02:29:28.276Z w-30-msg2.txt
```
**Trees as observed: yes.**
- **First reset (02:03:34 +0100).** It came 10 s after the worktree was created at BASE, before the change script ran (w-02 is at 01:04Z). HEAD stayed at bb02. It changed no commit's tree.
- **Second reset (03:29:16 +0100 = 02:29:16Z).** It came after the last observation (w-26, 02:29:01Z) and 12 s before C2. HEAD stayed at C1 before and after.
  - Either form of `reset: moving to HEAD` (mixed or hard) leaves HEAD's commit and tree as they are.
  - w-29 at 02:29:19Z already shows the C2 content of the words test (sha256 b624f714…), and C2 holds it.
- **No commit dropped.** The reflog holds two commits, C1 and C2, and both are on the branch tip's first-parent chain.
- **Every observation ran on C1's tree.** Each mutated file's pre-mutation sha256 in the logs is C1's blob: StudioLayout.tsx bf16d36d…, FeatureTab.tsx 17c74a72…, ToolSwitch.tsx 61170881…. Each was restored EQUAL.
- **The test files run match C1's layout.** vitest's line:column references fit C1's files: words test lines 61 to 66 (main's file has them one line lower), FeatureTab.test.tsx line 134, App.selection.test.tsx line 622. All observations fall between C1 (02:08:55Z) and the second reset.
- **C2 has C1's code.** Its tree differs from C1's only in lines 40 to 47 of the words test, all comments.

## Check 4: the recorded observations against the logs

r-28-obs-check.log, whole lines:
```
dated red first log w-16-obs-red.log: recorded result found as a whole line 1 time(s); vitest exit code 1 true; restored EQUAL true
dated M-182 log w-19-obs-m182.log: recorded result found as a whole line 1 time(s); vitest exit code 1 true; restored EQUAL true
dated M-183 log w-20-obs-m183.log: recorded result found as a whole line 1 time(s); vitest exit code 1 true; restored EQUAL true
dated M-184 log w-23-obs-m184.log: recorded result found as a whole line 1 time(s); vitest exit code 1 true; restored EQUAL true
dated M-185 log w-24-obs-m185.log: recorded result found as a whole line 1 time(s); vitest exit code 1 true; restored EQUAL true
dated M-186 log w-25-obs-m186.log: recorded result found as a whole line 1 time(s); vitest exit code 1 true; restored EQUAL true
dated M-187 log w-26-obs-m187.log: recorded result found as a whole line 1 time(s); vitest exit code 1 true; restored EQUAL true
R-OBS OK
rc=0
```
- **The seven dated results stand.** For each one, the text after `OBSERVED at <C1>: ` is a whole line of the log the worker's reports name for it.
- **M-170 and M-179 have no dated line at head.** The Out-of-scope line keeps the RECORDED MUTATION comments out, so they are recorded in worker report 2, under "Observations at C1", with C1 named in full in its State section.
- **M-179's record states a survivor, as the form predicts.** w-18-obs-m179.log, whole lines:
```
 Test Files  124 passed (124)
      Tests  1576 passed (1576)
FIRSTASSERT: none
vitest exit code 0
```
- **M-170 failed the two predicted tests** (FeatureTab.test.tsx line 134 and RB13 at App.selection.test.tsx line 622). w-17, whole line:
```
AssertionError: expected '[P6 placeholder] Last click: no featu…' to be 'Last click: no feature there.' // Object.is equality
```
  The form's quoted prediction cuts the string at `no fea…`; vitest printed `no featu…`. See note N-1.

## Check 5: the form's other lines

- **Scope and ceiling.** 7 files, the Scope's 7; 134 changed lines against the ceiling of 140, which is Amendment 1 item 4's 134. No eighth file.
- **The two-commit route.** C1 holds the change and the words test, its parent is BASE (= origin/release/v0.2 in this clone; no fetch run). C2 holds only the 8 dated lines and names C1 in full. The history is linear: no merge, nothing from main.
- **Out-of-scope against the diff.**
  - Main, KNOWN-LIMITATIONS, the e2e suites and README, ToolSwitch.test.tsx, the sitting folder and `state/` are not in the diff.
  - Every '-' line in FeatureTab.test.tsx and App.selection.test.tsx is an expectation, not a comment (r-08 diff). The RECORDED MUTATION comments with the mark are unchanged.
  - The walkthrough changes only the U10 line, and its result logs are untouched.
  - No other marked string changed: step 5's counts are exactly as declared.
- **U10's New is true on the branch** (r-32, r-33): the `publish-purpose` paragraph in PublishPanel.tsx, `watcherStatusText` in layout/statusItems.ts, and the seven `layout.*` statements in surfaceRegistry.ts all keep the mark.
- **Rows 168, 169 and 181.** The walkthrough has no rows with those numbers. `grep -cE` over MANUAL-WALKTHROUGH.md exited 1 and printed:
```
0
```
  They are rows of the strings listing. Rows 168 and 169 are unchanged with the mark, with their three expectations (step 6). ToolSwitch.tsx changes only its two aria-label lines (step 3: 2 hunks, both Olds), so row 181 is not touched. The draft names row 181 only by inference: the `TOOLS[].click` texts.

## Check 6: the three rules (the form's section 6)

- **Rule 1 is touched in words only and kept.** In `FeatureTab`, `p.feature-scope` becomes `${zoom.label} acts on: ${zoom.scopeWords}`: it still names Zoom to selection's records beside its button. `SELECTED_LABEL` and the count lines keep their place and their slots and lose only the mark.
- **Rule 2 is not touched and is kept.** In `StudioLayout`, only the fifth argument (`label`) of the three `splitter(...)` calls changes. No handler, scroll or control code is in the diff.
- **Rule 3 is not touched and is kept.** The six StudioLayout.tsx lines are string literals only. `effectiveSizes`, `cssVariables`, the camera, fit and tool code are not in the diff. The shorter texts are constant, the same before and after any tool opens.

## Check 7: posture

I read docs/09 whole, and the Status and Context of ADR-019 and ADR-020. The diff's paths are the 7 above. None is under `src-tauri/`, `capabilities/`, `protocol/`, `kernel/` or `engine/`, and none is a Cargo or Rust file.

Posture (a) changes nothing: docs/09's grants, threat items, loopback socket admission, predicate admission and telemetry are untouched; the diff holds display strings, aria-labels, test literals, one comment line and one walkthrough row.
Posture (b) changes nothing: no data-plane admission, origin, ticket or session code changes, so how a consumer is admitted under ADR-019 and ADR-020 is as it was.
Posture (c) changes nothing: no file under `frontends/shell/src-tauri/` (the app's commands, `capabilities/`) is in the diff, and no new invoke call is added in the page.
Posture (d) reaches none: no Rust source or Cargo file changes. Only the shell's web page bundle changes, and the app embeds it as assets.

---

## Findings

**Correctness:** none.

**Evidence:** none. My own byte check is the proof the piece rests on, by ADV-2026-12-18-10 item 2. It ran once and passed, and it does not depend on the worker's scripts or their OK.

**Architecture:** none.

**Documentation:** none that I ask to be fixed.

**Notes for the advisor (no correction proposed; none of them is a difference in the strings):**
- **N-1.** In the form's section 5, the M-170 prediction quotes vitest's cut string as `no fea…`. The observed line (w-17, above) reads `no featu…`. The failures are the two predicted tests, at the predicted expectations. Report 2 quotes the log correctly. The difference is the length of the cut in the form's predicted message.
- **N-2.** The form's section 5 step 3 ("Pair the lines of `git diff -U0 base HEAD`…") does not exclude the new file. Read literally over all files, it fails on the words test (0/72), which is what the worker's check did. As ADV-2026-12-18-10 item 3 reads it, my check applied the hunk test to the six edited files and held the words file to steps 4 and 7. Nothing in the tree depends on this.
- **N-3.** Worker report 3's first line states "byte check OK twice", which includes the w-33 run. ADV-2026-12-18-10 item 2 says that OK is not cited anywhere. I did not read the PR body (no `gh`). If the body cites w-33's OK, the ruling covers it.

**Proposed changes to comments or test text:** none.

## Files read

- **Form, draft, main's forms, at ZS, whole:** the form with its "As ruled by ADV-2026-12-18-03" section and Amendment 1; the architect's draft (equal by `cmp` to w-00-draft.md); P6-MARKS-FEATURE-TAB-AND-TOOL-SWITCH-PREREGISTRATION.md; P6-MARKS-STUDIO-LAYOUT-PREREGISTRATION.md.
- **Rulings, at ZS:**
  - whole: ADV-2026-12-18-03, -05, -06, -09 and -10;
  - in part: ADV-2026-12-17-32, items 1 and 9 located, item 12 and the closing work line read.
- **At ZS, whole:** main's StudioLayout.words.test.tsx; the three worker reports.
- **Branch, at head:**
  - whole: StudioLayout.words.test.tsx (also at C1);
  - the diff BASE...head for the six other files (r-08);
  - `NO_SLOTS` in StudioLayout.test.tsx, by grep and through my script;
  - in part, by grep: FeatureTab.tsx, FeatureTab.test.tsx and App.selection.test.tsx (mark lines), PublishPanel.tsx (`publish-purpose`), layout/statusItems.ts (`watcherStatusText`), surfaceRegistry.ts (`layout.*` statements, lines 290 to 340), MANUAL-WALKTHROUGH.md (row-number grep).
- **Constitution, at head:** docs/09_Security_and_Privacy.md whole; ADR-019 lines 1 to 41 (Status, Context); ADR-020 lines 1 to 54 (Status, Context).
- **Reference diffs:** pr395-net.diff and pr399-net.diff (parsed by script), SIZES.txt (hashes recomputed and equal), merge-first-parent.txt, both numstat files.
- **Worker folder:**
  - whole: w-11-bytecheck2.mjs (through the diff), w-32-bytecheck3.mjs, w-15-obs.mjs, w-29, w-31 and w-33 logs, w-16 to w-26 obs logs;
  - grep only: w-13 log;
  - mtimes of w-14 to w-33 and m-01 to m-15.
- **My scripts and logs:** D:/wt-data/blockv-twin-gate-1218/r/, files r-01 to r-33. r-20 was written and never run; r-22 is the check that ran; r-23 is its log.

REPORT PATH: state/consults/gates/2026-12-18-strings-block-v-the-twenty-marks-twin-on-release-v0-2-build-reviewer.md

No call was refused.
