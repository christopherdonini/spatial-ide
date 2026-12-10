# The strings pieces G-ST and G-N1: the span check by the custodian's script

*The custodian's span check for the strings pieces G-ST and G-N1 (ADV-2026-12-06-40), read only, run before 2026-12-06T11:48:47Z (date -u, the hold note). By git grep on the trees of main and release/v0.2 for eleven fragments of the Old texts in the evidence-reader's report (`state/consults/2026-12-06-the-strings-pieces-g-st-and-g-n1-the-old-texts-as-the-drafts-list-them-evidence-reader.md`), the records (state, governance, site and spikes) left out; and, for each open pull request, the hit lines' text in the pull request's own files at its head against main. A first form of the script was set aside: it read three-dot diffs, and several open branches have more than one merge base; and its fragment P6 placeholder alone matched other placeholders. The output follows byte for byte (10201 bytes, sha256 2df261dee7a2f8c91b1843bebc571f9c45747739b674864598fbfcb5c111f751). Line numbers are leads for the drafts; the drafts name each place.*

---

# Span check (second form), G-ST and G-N1. main 232edca284edb5fbee231b45c9009c79ebd0a34a; release/v0.2 2e3cb4a09bee46c37d49ee7076c319d4ed9e994f; generated 2026-12-06T11:48:16.914Z
Product places exclude state/, governance/, site/, spikes/. "P6 placeholder" alone is not searched: other placeholders carry it.

## main (232edca2)

### G-ST C-1, "features in view": 33 product lines
- KNOWN-LIMITATIONS.md (1): lines 106
- QUICKSTART.md (2): lines 63, 65
- docs/adr/ADR-033-connection-lease-classes-for-admission-work.md (1): lines 35
- frontends/shell/MANUAL-WALKTHROUGH.md (6): lines 750, 821, 826, 887, 895, 896
- frontends/shell/e2e/layout.mjs (1): lines 424
- frontends/shell/e2e/open-fills-fit-view.mjs (2): lines 68, 70
- frontends/shell/e2e/regression.mjs (2): lines 2008, 2011
- frontends/shell/e2e/source-changed.mjs (2): lines 119, 1118
- frontends/shell/src/App.lateResult.test.tsx (1): lines 1290
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (2): lines 278, 515
- frontends/shell/src/residency/candidateArmSession.test.ts (3): lines 630, 3110, 4025
- frontends/shell/src/residency/candidateArmSession.ts (5): lines 354, 538, 660, 673, 797
- frontends/shell/src/residency/residencyStatus.test.ts (3): lines 19, 21, 155
- frontends/shell/src/residency/residencyStatus.ts (2): lines 353, 487

### G-ST C-2, "the farthest areas of this view are not drawn": 11 product lines
- frontends/shell/MANUAL-WALKTHROUGH.md (3): lines 749, 826, 887
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 58
- frontends/shell/src/residency/residencyStatus.test.ts (5): lines 34, 79, 86, 135, 171
- frontends/shell/src/residency/residencyStatus.ts (2): lines 357, 492

### G-ST C-2, "Zoom in to see more detail": 13 product lines
- KNOWN-LIMITATIONS.md (1): lines 107
- QUICKSTART.md (1): lines 64
- frontends/shell/MANUAL-WALKTHROUGH.md (3): lines 749, 826, 887
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 58
- frontends/shell/src/residency/residencyStatus.test.ts (5): lines 34, 79, 86, 135, 171
- frontends/shell/src/residency/residencyStatus.ts (2): lines 358, 492

### G-ST W1, "The data for the map failed to load": 4 product lines
- frontends/shell/src/App.streamFailure.test.tsx (1): lines 160
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 52
- frontends/shell/src/residency/residencyStatus.test.ts (1): lines 586
- frontends/shell/src/residency/residencyStatus.ts (1): lines 452

### G-ST W1, "Open the file again to retry": 4 product lines
- frontends/shell/src/App.streamFailure.test.tsx (1): lines 160
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 52
- frontends/shell/src/residency/residencyStatus.test.ts (1): lines 586
- frontends/shell/src/residency/residencyStatus.ts (1): lines 452

### G-ST W2, "The data for this view failed to load": 3 product lines
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 53
- frontends/shell/src/residency/residencyStatus.test.ts (1): lines 587
- frontends/shell/src/residency/residencyStatus.ts (1): lines 459

### G-ST W2, "Pan or zoom to retry": 3 product lines
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 53
- frontends/shell/src/residency/residencyStatus.test.ts (1): lines 587
- frontends/shell/src/residency/residencyStatus.ts (1): lines 459

### G-N1 N1, "[P6 placeholder] this bundle format": 6 product lines
- frontends/shell/e2e/export-view.mjs (2): lines 25, 27
- frontends/shell/src-tauri/src/publish.rs (3): lines 79, 2207, 2226
- frontends/shell/src/publish/types.ts (1): lines 133

### G-N1 N1, "cannot record a row predicate": 7 product lines
- KNOWN-LIMITATIONS.md (1): lines 114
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
- KNOWN-LIMITATIONS.md (1): lines 116
- docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md (1): lines 94
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 340
- frontends/shell/e2e/export-view.mjs (4): lines 11, 54, 56, 57
- frontends/shell/src-tauri/src/publish.rs (5): lines 78, 136, 290, 1061, 2247
- frontends/shell/src/publish/PublishPanel.test.ts (10): lines 32, 223, 224, 226, 230, 231, 239, 438, 445, 448
- frontends/shell/src/publish/PublishPanel.tsx (2): lines 25, 693
- frontends/shell/src/publish/client.ts (1): lines 79
- frontends/shell/src/publish/types.ts (3): lines 35, 126, 132

## release/v0.2 (2e3cb4a0)

### G-ST C-1, "features in view": 35 product lines
- KNOWN-LIMITATIONS.md (3): lines 106, 538, 539
- QUICKSTART.md (2): lines 63, 65
- docs/adr/ADR-033-connection-lease-classes-for-admission-work.md (1): lines 35
- frontends/shell/MANUAL-WALKTHROUGH.md (6): lines 750, 821, 826, 887, 895, 896
- frontends/shell/e2e/layout.mjs (1): lines 424
- frontends/shell/e2e/open-fills-fit-view.mjs (2): lines 68, 70
- frontends/shell/e2e/regression.mjs (2): lines 2008, 2011
- frontends/shell/e2e/source-changed.mjs (2): lines 119, 1118
- frontends/shell/src/App.lateResult.test.tsx (1): lines 1290
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (2): lines 278, 515
- frontends/shell/src/residency/candidateArmSession.test.ts (3): lines 630, 3110, 4025
- frontends/shell/src/residency/candidateArmSession.ts (5): lines 350, 528, 650, 663, 787
- frontends/shell/src/residency/residencyStatus.test.ts (3): lines 19, 21, 155
- frontends/shell/src/residency/residencyStatus.ts (2): lines 353, 487

### G-ST C-2, "the farthest areas of this view are not drawn": 11 product lines
- frontends/shell/MANUAL-WALKTHROUGH.md (3): lines 749, 826, 887
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 58
- frontends/shell/src/residency/residencyStatus.test.ts (5): lines 34, 79, 86, 135, 171
- frontends/shell/src/residency/residencyStatus.ts (2): lines 357, 492

### G-ST C-2, "Zoom in to see more detail": 13 product lines
- KNOWN-LIMITATIONS.md (1): lines 107
- QUICKSTART.md (1): lines 64
- frontends/shell/MANUAL-WALKTHROUGH.md (3): lines 749, 826, 887
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 58
- frontends/shell/src/residency/residencyStatus.test.ts (5): lines 34, 79, 86, 135, 171
- frontends/shell/src/residency/residencyStatus.ts (2): lines 358, 492

### G-ST W1, "The data for the map failed to load": 4 product lines
- frontends/shell/src/App.streamFailure.test.tsx (1): lines 160
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 52
- frontends/shell/src/residency/residencyStatus.test.ts (1): lines 586
- frontends/shell/src/residency/residencyStatus.ts (1): lines 452

### G-ST W1, "Open the file again to retry": 4 product lines
- frontends/shell/src/App.streamFailure.test.tsx (1): lines 160
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 52
- frontends/shell/src/residency/residencyStatus.test.ts (1): lines 586
- frontends/shell/src/residency/residencyStatus.ts (1): lines 452

### G-ST W2, "The data for this view failed to load": 3 product lines
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 53
- frontends/shell/src/residency/residencyStatus.test.ts (1): lines 587
- frontends/shell/src/residency/residencyStatus.ts (1): lines 459

### G-ST W2, "Pan or zoom to retry": 3 product lines
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 53
- frontends/shell/src/residency/residencyStatus.test.ts (1): lines 587
- frontends/shell/src/residency/residencyStatus.ts (1): lines 459

### G-N1 N1, "[P6 placeholder] this bundle format": 6 product lines
- frontends/shell/e2e/export-view.mjs (2): lines 25, 27
- frontends/shell/src-tauri/src/publish.rs (3): lines 79, 2195, 2214
- frontends/shell/src/publish/types.ts (1): lines 133

### G-N1 N1, "cannot record a row predicate": 7 product lines
- KNOWN-LIMITATIONS.md (1): lines 114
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
- KNOWN-LIMITATIONS.md (1): lines 116
- docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md (1): lines 94
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 340
- frontends/shell/e2e/export-view.mjs (4): lines 11, 54, 56, 57
- frontends/shell/src-tauri/src/publish.rs (5): lines 78, 136, 290, 1061, 2235
- frontends/shell/src/publish/PublishPanel.test.ts (10): lines 32, 223, 224, 226, 230, 231, 239, 438, 445, 448
- frontends/shell/src/publish/PublishPanel.tsx (2): lines 25, 693
- frontends/shell/src/publish/client.ts (1): lines 79
- frontends/shell/src/publish/types.ts (3): lines 35, 126, 132

## Open PRs: in the PR's own files (gh pr diff --name-only), hit lines whose text differs between the head and main

### PR 363 (4e422392; 10 product files): 0

### PR 364 (d1298e65; 7 product files): 0

### PR 365 (129fe697; 19 product files): 0

### PR 366 (79f4380b; 43 product files): 0

### PR 368 (56897cb4; 107 product files): 0

### PR 369 (f7770e1a; 158 product files): 0

### PR 370 (377173e7; 148 product files): 0

### PR 371 (73f95dd8; 161 product files): 0

### PR 372 (260d81f1; 58 product files): 0

### PR 373 (478d2222; 61 product files): 0
