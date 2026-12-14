# The strings piece G-Y4: the span check again at the form's commit 79b17242, by the custodian's script

*The custodian's span check for G-Y4 run again at the form's commit (the form's Order, step 2, and its section 0.3; ADV-2026-12-06-40 item 3), read only, at main 79b17242b2cfaab4f07cd07d8b7e96b7851a6ef1 (the commit of `governance/forms/frontends/G-Y4-CURRENT-VIEW-REASON-PREREGISTRATION.md`), before the build. The same script as the check at c1c0ddcf (`state/consults/2026-12-14-the-strings-piece-g-y4-the-span-check-at-c1c0ddcf-by-the-custodians-script.md`), unchanged (4304 bytes, sha256 4d206c6e966cadba5a7bb5f02b78d36fdcc25b53e9bc2f6669c3ab4e8b3e990c, not filed), its output below byte for byte (3283 bytes, sha256 365684cb5bdf0597f3e7f734ea08dd7396f2109666f4546b74f79149d0cd942c). It finds what the check at c1c0ddcf found: the Old in the four product files the form's section 2 names, on main and on release/v0.2; the New in no product file; one open pull request with hit lines, PR 413, whose base is release/v0.2, not main, and whose six lines are the difference between row G1 on that branch and on main. No place holds the Old that the form does not name, and no open branch into main changes the string, so the form's invalidator 3 is not raised. The build worker was sent after this run, before this filing (the hold note, 2026-12-14T23:01:25Z).*

---

# Span check, G-Y4 (Y4, the reason Current view cannot be chosen yet). main 79b17242b2cfaab4f07cd07d8b7e96b7851a6ef1; release/v0.2 072ca75f1bab3803836bd70606e070e129f25762; generated 2026-12-14T23:00:22.214Z
Fragments: the draft's section 0 (F1 and F2 of the Old; the New's first sentence; the sentence both share). Product places exclude state/, governance/, site/, spikes/. Line numbers are leads.

## The human's Y4 line in the filed source at main: 1 line(s)
- 143 bytes; code points above U+007F, in order: U+2019, U+2019; ASCII apostrophes: 0

## main (79b17242)

### F1 (Old), "the map has not drawn this file's data": 4 product lines
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 333
- frontends/shell/src/App.selection.test.tsx (1): lines 784
- frontends/shell/src/publish/PublishPanel.test.ts (1): lines 428
- frontends/shell/src/publish/PublishPanel.tsx (1): lines 93

### F2 (Old), "Not available yet": 4 product lines
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 333
- frontends/shell/src/App.selection.test.tsx (1): lines 784
- frontends/shell/src/publish/PublishPanel.test.ts (1): lines 428
- frontends/shell/src/publish/PublishPanel.tsx (1): lines 93

### New, "The map hasn’t drawn this file’s data yet": 0 product lines

### both, "Pan or zoom the map, or choose Whole dataset.": 4 product lines
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 333
- frontends/shell/src/App.selection.test.tsx (1): lines 784
- frontends/shell/src/publish/PublishPanel.test.ts (1): lines 428
- frontends/shell/src/publish/PublishPanel.tsx (1): lines 93

## release/v0.2 (072ca75f)

### F1 (Old), "the map has not drawn this file's data": 4 product lines
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 333
- frontends/shell/src/App.selection.test.tsx (1): lines 772
- frontends/shell/src/publish/PublishPanel.test.ts (1): lines 429
- frontends/shell/src/publish/PublishPanel.tsx (1): lines 71

### F2 (Old), "Not available yet": 4 product lines
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 333
- frontends/shell/src/App.selection.test.tsx (1): lines 772
- frontends/shell/src/publish/PublishPanel.test.ts (1): lines 429
- frontends/shell/src/publish/PublishPanel.tsx (1): lines 71

### New, "The map hasn’t drawn this file’s data yet": 0 product lines

### both, "Pan or zoom the map, or choose Whole dataset.": 4 product lines
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 333
- frontends/shell/src/App.selection.test.tsx (1): lines 772
- frontends/shell/src/publish/PublishPanel.test.ts (1): lines 429
- frontends/shell/src/publish/PublishPanel.tsx (1): lines 71

## Open PRs: in the PR's own files (gh pr diff --name-only), hit lines whose text differs between the head and main

### PR 413 (44bbdd5c; 5 product files): 6
- F1 (Old) "the map has not drawn this file's data" -1 frontends/shell/MANUAL-WALKTHROUGH.md
- F1 (Old) "the map has not drawn this file's data" +1 frontends/shell/MANUAL-WALKTHROUGH.md
- F2 (Old) "Not available yet" -1 frontends/shell/MANUAL-WALKTHROUGH.md
- F2 (Old) "Not available yet" +1 frontends/shell/MANUAL-WALKTHROUGH.md
- both "Pan or zoom the map, or choose Whole dataset." -1 frontends/shell/MANUAL-WALKTHROUGH.md
- both "Pan or zoom the map, or choose Whole dataset." +1 frontends/shell/MANUAL-WALKTHROUGH.md
