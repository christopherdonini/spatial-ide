# The strings piece G-Y4: the span check at c1c0ddcf by the custodian's script

*The custodian's span check for G-Y4 (ADV-2026-12-06-40 item 3; ADV-2026-12-12-08), read only, run at main c1c0ddcfa9b07a0024318ff3ff5d3c88619d7d0a, after the architect's draft (`state/drafts/2026-12-14-g-y4-the-current-view-reason-architect-draft.md`). A script written fresh for this check (4304 bytes, sha256 4d206c6e966cadba5a7bb5f02b78d36fdcc25b53e9bc2f6669c3ab4e8b3e990c, not filed): the human's Y4 line in the filed source at main, by code point; git grep on the trees of main and release/v0.2 for the draft's fragments F1 and F2 of the Old, the New's first sentence, and the sentence the Old and the New share, the records (state, governance, site and spikes) left out; and, for each open pull request, the hit lines' text in its own files at its head against main. PR 413's base is release/v0.2, not main: its six lines are the difference between row G1's line on release/v0.2 and on main, not a change of PR 413's (git merge-base and git show: the walkthrough line that holds F1 is the same text at PR 413's merge base 4c7f9dd5, at its head 44bbdd5c and at release/v0.2 072ca75f). The output follows byte for byte (3283 bytes, sha256 b101ca6d3949def3f5216c520683b7077a6de56ca03c2f963038aa6f261ee74a). Line numbers are leads; the form names each place.*

---

# Span check, G-Y4 (Y4, the reason Current view cannot be chosen yet). main c1c0ddcfa9b07a0024318ff3ff5d3c88619d7d0a; release/v0.2 072ca75f1bab3803836bd70606e070e129f25762; generated 2026-12-14T22:05:35.570Z
Fragments: the draft's section 0 (F1 and F2 of the Old; the New's first sentence; the sentence both share). Product places exclude state/, governance/, site/, spikes/. Line numbers are leads.

## The human's Y4 line in the filed source at main: 1 line(s)
- 143 bytes; code points above U+007F, in order: U+2019, U+2019; ASCII apostrophes: 0

## main (c1c0ddcf)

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
