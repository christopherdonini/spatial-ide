E-1 ROW: PUBLISHED 64dff9da71fd2b6ddb4fa5e79932c3894626b541; base 196e0d3b93def13bb259e8732e5a191f1957f765; +24/-0 over 1 files; block 24 lines 4740 bytes sha256 732a8f5445769af4507fe232f6a4df3eb275746e9218ebed61adbf23798bdff4; cut check exit 0; sentence check exit 0 (4 sentences, all equal); cites exit 0; quotes exit 0 (PASS line seen; its rc was not printed separately in the output I read)

Append script log (w-02-append.log):
```
base lines 2296 bytes 418650 sha256 85890dc3f37c4cabe24cd2e2f4bf61b60e842601764e76bca6830f6841895fd6
head lines 2320 bytes 423390 sha256 764a54eedda69c989be16fde30194780a2383fd4177e229c24dac8f4cb19310b
block lines 24 bytes 4740 sha256 732a8f5445769af4507fe232f6a4df3eb275746e9218ebed61adbf23798bdff4
rc=0
```
Sentence check (w-07-sent.log), exit 0:
```
SENTENCE: Showing <N> features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom.
  SYMBOL: residencyStatusText candidate-over-budget base (viewportTotal null) + STALLED_SUFFIX
  equal
SENTENCE: Showing all features in view. <N> features loaded, including any outside the view.
  SYMBOL: residencyStatusText candidate-within-budget "Showing all features in view" template
  equal
SENTENCE: Filling has finished for this view — the render budget is full; pan or zoom to see other areas.
  SYMBOL: SETTLED_PARTIAL_SUFFIX (as the suffix of the over-budget sentence)
  equal
SENTENCE: Filling has finished for this view — some areas were not loaded; pan or zoom to load them.
  SYMBOL: SETTLED_PARTIAL_WITHIN_BUDGET_TEXT
  equal
count 4 differ 0
rc=0
```
Cut check (w-06-cut.log):
```
rest equals base: true block equals fence: true head len 423390 base+fence 423390
rc=0
```
Numstat (working tree, then base to HEAD): `24	0	frontends/shell/MANUAL-WALKTHROUGH.md` both times.
Cites: rc=0, last line `verify:cites PASS — every rooted (in-tree) path:line reference across 5704 file(s) resolves. (308 loose reference(s) advised above.)`
Quotes: last line `verify:quotes PASS — 400 checked, 368 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 984 ruling cites resolved, 0 ruling-cite errors.`
Porcelain after publish: empty.
ls-remote:
```
64dff9da71fd2b6ddb4fa5e79932c3894626b541	refs/heads/cut/e1-walkthrough-row-a-pan-after-a-paused-view-draws-the-new-area
```
df (MB free, D then C): before step 2 187388/98641 (initial 187514/98643); after quotes/commit 187296/98634.
Files read: the form; frontends/shell/MANUAL-WALKTHROUGH.md (by script); frontends/shell/src/residency/residencyStatus.ts (grep and lines 440-520, plus the sentence script); the check logs in w. Scripts and logs are in D:/wt-data/e1row-1217/w (w-01 to w-10).
Paths needed and not given: none.
Departures: the quotes check and the commit ran in one background call, so the commit step followed the quotes run without an rc gate. The quotes result was PASS, so the order did not change the outcome. A throwaway "echo waiting" background call was also started (no effect). The sentence script treats the "ending ..." quote (case 2) as a suffix of SETTLED_PARTIAL_SUFFIX, which it matched equal. The commit trailer carries the Co-Authored-By line and the session line.

REPORT PATH: state/consults/gates/2026-12-17-e1-walkthrough-row-a-pan-after-a-paused-view-draws-the-new-area-worker-report.md

No call was refused.
