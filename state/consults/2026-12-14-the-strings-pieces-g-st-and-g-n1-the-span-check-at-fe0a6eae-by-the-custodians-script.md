# The strings pieces G-ST and G-N1: the span check at fe0a6eae by the custodian's script

*The custodian's span check for the strings pieces G-ST and G-N1 (ADV-2026-12-06-40 item 3), read only, run at main fe0a6eaed773ffef6e9518b56fce515548b580b2 before the G-N1 refresh was dispatched, by the same script as the second form filed at `state/consults/2026-12-06-the-strings-pieces-g-st-and-g-n1-the-span-check-by-the-custodians-script.md`, unchanged: git grep on the trees of main and release/v0.2 for the eleven fragments, the records (state, governance, site and spikes) left out; and, for each open pull request, the hit lines' text in its own files at its head against main. The output follows byte for byte (7324 bytes, sha256 470e2e99b905d4cf32e40d36bac489b17cddcfd9ebf35ebca533cf7a81dcdf48). Line numbers are leads; the draft names each place. The architect read it from its run folder on D:, not from this copy.*

---

# Span check (second form), G-ST and G-N1. main fe0a6eaed773ffef6e9518b56fce515548b580b2; release/v0.2 4c7f9dd553866f8291b9780634bd23f614168ed1; generated 2026-12-14T10:39:00.701Z
Product places exclude state/, governance/, site/, spikes/. "P6 placeholder" alone is not searched: other placeholders carry it.

## main (fe0a6eae)

### G-ST C-1, "features in view": 33 product lines
- KNOWN-LIMITATIONS.md (1): lines 107
- QUICKSTART.md (2): lines 63, 65
- docs/adr/ADR-033-connection-lease-classes-for-admission-work.md (1): lines 35
- frontends/shell/MANUAL-WALKTHROUGH.md (6): lines 766, 837, 842, 903, 911, 912
- frontends/shell/e2e/layout.mjs (1): lines 424
- frontends/shell/e2e/open-fills-fit-view.mjs (2): lines 68, 70
- frontends/shell/e2e/regression.mjs (2): lines 2007, 2011
- frontends/shell/e2e/source-changed.mjs (2): lines 119, 1118
- frontends/shell/src/App.lateResult.test.tsx (1): lines 1379
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (2): lines 278, 515
- frontends/shell/src/residency/candidateArmSession.test.ts (3): lines 630, 3110, 4025
- frontends/shell/src/residency/candidateArmSession.ts (5): lines 364, 548, 670, 683, 807
- frontends/shell/src/residency/residencyStatus.test.ts (3): lines 19, 21, 155
- frontends/shell/src/residency/residencyStatus.ts (2): lines 357, 487

### G-ST C-2, "the farthest areas of this view are not drawn": 1 product lines
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 903

### G-ST C-2, "Zoom in to see more detail": 12 product lines
- KNOWN-LIMITATIONS.md (1): lines 109
- QUICKSTART.md (1): lines 64
- frontends/shell/MANUAL-WALKTHROUGH.md (3): lines 765, 842, 903
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 58
- frontends/shell/src/residency/residencyStatus.test.ts (5): lines 34, 79, 86, 135, 171
- frontends/shell/src/residency/residencyStatus.ts (1): lines 492

### G-ST W1, "The data for the map failed to load": 0 product lines

### G-ST W1, "Open the file again to retry": 0 product lines

### G-ST W2, "The data for this view failed to load": 0 product lines

### G-ST W2, "Pan or zoom to retry": 0 product lines

### G-N1 N1, "[P6 placeholder] this bundle format": 5 product lines
- frontends/shell/e2e/export-view.mjs (2): lines 25, 27
- frontends/shell/src-tauri/src/publish.rs (2): lines 62, 2384
- frontends/shell/src/publish/types.ts (1): lines 102

### G-N1 N1, "cannot record a row predicate": 7 product lines
- KNOWN-LIMITATIONS.md (1): lines 116
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 340
- frontends/shell/e2e/export-view.mjs (2): lines 25, 27
- frontends/shell/src-tauri/src/publish.rs (1): lines 62
- frontends/shell/src/publish/formatPublishRefusal.test.ts (1): lines 76
- frontends/shell/src/publish/types.ts (1): lines 102

### G-N1 N1, "publishes the viewport extent, not your filter": 4 product lines
- frontends/shell/e2e/export-view.mjs (2): lines 25, 27
- frontends/shell/src-tauri/src/publish.rs (1): lines 63
- frontends/shell/src/publish/types.ts (1): lines 103

### G-N1 N1, "FILTER_SCOPE_SENTENCE": 30 product lines
- KNOWN-LIMITATIONS.md (1): lines 118
- docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md (1): lines 94
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 340
- frontends/shell/e2e/export-view.mjs (4): lines 11, 53, 55, 56
- frontends/shell/e2e/publish.mjs (1): lines 55
- frontends/shell/src-tauri/src/publish.rs (6): lines 61, 119, 126, 214, 816, 2405
- frontends/shell/src/publish/PublishPanel.test.ts (10): lines 42, 207, 208, 210, 214, 215, 223, 433, 440, 443
- frontends/shell/src/publish/PublishPanel.tsx (2): lines 26, 643
- frontends/shell/src/publish/client.ts (1): lines 86
- frontends/shell/src/publish/types.ts (3): lines 23, 96, 101

## release/v0.2 (4c7f9dd5)

### G-ST C-1, "features in view": 35 product lines
- KNOWN-LIMITATIONS.md (3): lines 106, 539, 540
- QUICKSTART.md (2): lines 63, 65
- docs/adr/ADR-033-connection-lease-classes-for-admission-work.md (1): lines 35
- frontends/shell/MANUAL-WALKTHROUGH.md (6): lines 750, 821, 826, 887, 895, 896
- frontends/shell/e2e/layout.mjs (1): lines 424
- frontends/shell/e2e/open-fills-fit-view.mjs (2): lines 68, 70
- frontends/shell/e2e/regression.mjs (2): lines 2007, 2011
- frontends/shell/e2e/source-changed.mjs (2): lines 119, 1118
- frontends/shell/src/App.lateResult.test.tsx (1): lines 1290
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (2): lines 278, 515
- frontends/shell/src/residency/candidateArmSession.test.ts (3): lines 630, 3110, 4025
- frontends/shell/src/residency/candidateArmSession.ts (5): lines 350, 528, 650, 663, 787
- frontends/shell/src/residency/residencyStatus.test.ts (3): lines 19, 21, 155
- frontends/shell/src/residency/residencyStatus.ts (2): lines 357, 487

### G-ST C-2, "the farthest areas of this view are not drawn": 1 product lines
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 887

### G-ST C-2, "Zoom in to see more detail": 12 product lines
- KNOWN-LIMITATIONS.md (1): lines 108
- QUICKSTART.md (1): lines 64
- frontends/shell/MANUAL-WALKTHROUGH.md (3): lines 749, 826, 887
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 58
- frontends/shell/src/residency/residencyStatus.test.ts (5): lines 34, 79, 86, 135, 171
- frontends/shell/src/residency/residencyStatus.ts (1): lines 492

### G-ST W1, "The data for the map failed to load": 0 product lines

### G-ST W1, "Open the file again to retry": 0 product lines

### G-ST W2, "The data for this view failed to load": 0 product lines

### G-ST W2, "Pan or zoom to retry": 0 product lines

### G-N1 N1, "[P6 placeholder] this bundle format": 6 product lines
- frontends/shell/e2e/export-view.mjs (2): lines 25, 27
- frontends/shell/src-tauri/src/publish.rs (3): lines 79, 2195, 2214
- frontends/shell/src/publish/types.ts (1): lines 133

### G-N1 N1, "cannot record a row predicate": 7 product lines
- KNOWN-LIMITATIONS.md (1): lines 115
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 340
- frontends/shell/e2e/export-view.mjs (2): lines 25, 27
- frontends/shell/src-tauri/src/publish.rs (1): lines 79
- frontends/shell/src/publish/formatPublishRefusal.test.ts (1): lines 76
- frontends/shell/src/publish/types.ts (1): lines 133

### G-N1 N1, "publishes the viewport extent, not your filter": 4 product lines
- frontends/shell/e2e/export-view.mjs (2): lines 25, 27
- frontends/shell/src-tauri/src/publish.rs (1): lines 80
- frontends/shell/src/publish/types.ts (1): lines 134

### G-N1 N1, "FILTER_SCOPE_SENTENCE": 28 product lines
- KNOWN-LIMITATIONS.md (1): lines 117
- docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md (1): lines 94
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 340
- frontends/shell/e2e/export-view.mjs (4): lines 11, 54, 56, 57
- frontends/shell/src-tauri/src/publish.rs (5): lines 78, 136, 290, 1061, 2235
- frontends/shell/src/publish/PublishPanel.test.ts (10): lines 32, 223, 224, 226, 230, 231, 239, 438, 445, 448
- frontends/shell/src/publish/PublishPanel.tsx (2): lines 25, 693
- frontends/shell/src/publish/client.ts (1): lines 79
- frontends/shell/src/publish/types.ts (3): lines 35, 126, 132

## Open PRs: in the PR's own files (gh pr diff --name-only), hit lines whose text differs between the head and main

### PR 373 (e4078462; 9 product files): 0
