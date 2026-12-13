# G-ST: the span check at the form's commit, by the custodian's script

*The custodian's span check for G-ST at the form's commit 15a6785c (ADV-2026-12-12-13 item 12; the form's §0.5), read only, run before 2026-12-12T10:42:24Z (date -u, the hold note). It is the script of the 2026-12-06 record (`state/consults/2026-12-06-the-strings-pieces-g-st-and-g-n1-the-span-check-by-the-custodians-script.md`), run again unchanged; its output follows the rule byte for byte (11672 bytes, sha256 744fa1693e4ca29b2fd4177f477d077d8228421dcfec6910c1d7e5ae6097fede).*

*What the custodian read at main 15a6785c, against the form's §2 and §4.1: every G-ST hit on main is a place the form names.*
- *residencyStatus.ts: lines 353, 357 and 358 are residencyStatusText's block comment (§2.3); lines 452 and 459 are the W1 and W2 constants, and lines 487 and 492 the C-1 and C-2 strings (§0.1, §2.3).*
- *candidateArmSession.ts: line 542 is in the doc of standingWithinBudgetComplete (§2.3). Line 358 is in the hasPlanned doc, line 664 in should-fix 1, line 677 in the same doc's P6a Defect A paragraph with the class name, and line 801 in the Item B inline comment in emitResidencyStatus (§2.4).*
- *The tests (§4.1): residencyStatus.test.ts lines 19, 21, 34, 79, 86, 135, 155, 171, 586 and 587; candidateArmSession.refusal.test.ts lines 52, 53, 58, 278 and 515; candidateArmSession.test.ts line 4025; App.streamFailure.test.tsx line 160. candidateArmSession.test.ts lines 630 and 3110 are class and history comments, and App.lateResult.test.tsx line 1377 is the OBSERVED comment (§2.4).*
- *The suites: layout.mjs line 424, regression.mjs lines 2008 and 2011, and open-fills-fit-view.mjs lines 68 and 70 (§2.7). source-changed.mjs lines 119 and 1118 are observed-run comments (§2.4).*
- *The documents: KNOWN-LIMITATIONS.md lines 107 and 108 are item 7 (§2.5). MANUAL-WALKTHROUGH.md lines 765, 766, 837, 842, 903, 911 and 912 are rows K2, K3, L1, L6, M7, M15 and M16 (§2.6). QUICKSTART.md lines 63 to 65 are its §3, and line 35 of ADR-033 is in that ADR; §2.8 leaves both unchanged.*
- *The open pull requests 368, 370, 373 and 405 have no G-ST hit in their own files; their hits are G-N1's. The hits on release/v0.2 belong to the twin (§0.5).*

*So the form's invalidator 3 does not fire, and no amendment is needed before the build.*

---

# Span check (second form), G-ST and G-N1. main 15a6785c4dc874041032198f017e05b7906422ed; release/v0.2 68e6997b8624cb3645a283df4820e643539afbec; generated 2026-12-12T10:40:28.123Z
Product places exclude state/, governance/, site/, spikes/. "P6 placeholder" alone is not searched: other placeholders carry it.

## main (15a6785c)

### G-ST C-1, "features in view": 33 product lines
- KNOWN-LIMITATIONS.md (1): lines 107
- QUICKSTART.md (2): lines 63, 65
- docs/adr/ADR-033-connection-lease-classes-for-admission-work.md (1): lines 35
- frontends/shell/MANUAL-WALKTHROUGH.md (6): lines 766, 837, 842, 903, 911, 912
- frontends/shell/e2e/layout.mjs (1): lines 424
- frontends/shell/e2e/open-fills-fit-view.mjs (2): lines 68, 70
- frontends/shell/e2e/regression.mjs (2): lines 2008, 2011
- frontends/shell/e2e/source-changed.mjs (2): lines 119, 1118
- frontends/shell/src/App.lateResult.test.tsx (1): lines 1377
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (2): lines 278, 515
- frontends/shell/src/residency/candidateArmSession.test.ts (3): lines 630, 3110, 4025
- frontends/shell/src/residency/candidateArmSession.ts (5): lines 358, 542, 664, 677, 801
- frontends/shell/src/residency/residencyStatus.test.ts (3): lines 19, 21, 155
- frontends/shell/src/residency/residencyStatus.ts (2): lines 353, 487

### G-ST C-2, "the farthest areas of this view are not drawn": 11 product lines
- frontends/shell/MANUAL-WALKTHROUGH.md (3): lines 765, 842, 903
- frontends/shell/src/residency/candidateArmSession.refusal.test.ts (1): lines 58
- frontends/shell/src/residency/residencyStatus.test.ts (5): lines 34, 79, 86, 135, 171
- frontends/shell/src/residency/residencyStatus.ts (2): lines 357, 492

### G-ST C-2, "Zoom in to see more detail": 13 product lines
- KNOWN-LIMITATIONS.md (1): lines 108
- QUICKSTART.md (1): lines 64
- frontends/shell/MANUAL-WALKTHROUGH.md (3): lines 765, 842, 903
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

### G-N1 N1, "[P6 placeholder] this bundle format": 5 product lines
- frontends/shell/e2e/export-view.mjs (2): lines 25, 27
- frontends/shell/src-tauri/src/publish.rs (2): lines 62, 2384
- frontends/shell/src/publish/types.ts (1): lines 102

### G-N1 N1, "cannot record a row predicate": 7 product lines
- KNOWN-LIMITATIONS.md (1): lines 115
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
- KNOWN-LIMITATIONS.md (1): lines 117
- docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md (1): lines 94
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 340
- frontends/shell/e2e/export-view.mjs (4): lines 11, 53, 55, 56
- frontends/shell/e2e/publish.mjs (1): lines 55
- frontends/shell/src-tauri/src/publish.rs (6): lines 61, 119, 126, 214, 816, 2405
- frontends/shell/src/publish/PublishPanel.test.ts (10): lines 42, 207, 208, 210, 214, 215, 223, 433, 440, 443
- frontends/shell/src/publish/PublishPanel.tsx (2): lines 26, 643
- frontends/shell/src/publish/client.ts (1): lines 86
- frontends/shell/src/publish/types.ts (3): lines 23, 96, 101

## release/v0.2 (68e6997b)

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

### PR 368 (56897cb4; 107 product files): 8
- G-N1 N1 "cannot record a row predicate" -1 KNOWN-LIMITATIONS.md
- G-N1 N1 "cannot record a row predicate" -1 frontends/shell/MANUAL-WALKTHROUGH.md
- G-N1 N1 "cannot record a row predicate" +1 KNOWN-LIMITATIONS.md
- G-N1 N1 "cannot record a row predicate" +1 frontends/shell/MANUAL-WALKTHROUGH.md
- G-N1 N1 "FILTER_SCOPE_SENTENCE" -1 KNOWN-LIMITATIONS.md
- G-N1 N1 "FILTER_SCOPE_SENTENCE" -1 frontends/shell/MANUAL-WALKTHROUGH.md
- G-N1 N1 "FILTER_SCOPE_SENTENCE" +1 KNOWN-LIMITATIONS.md
- G-N1 N1 "FILTER_SCOPE_SENTENCE" +1 frontends/shell/MANUAL-WALKTHROUGH.md

### PR 370 (b6681e74; 52 product files): 0

### PR 373 (478d2222; 61 product files): 8
- G-N1 N1 "cannot record a row predicate" -1 KNOWN-LIMITATIONS.md
- G-N1 N1 "cannot record a row predicate" -1 frontends/shell/MANUAL-WALKTHROUGH.md
- G-N1 N1 "cannot record a row predicate" +1 KNOWN-LIMITATIONS.md
- G-N1 N1 "cannot record a row predicate" +1 frontends/shell/MANUAL-WALKTHROUGH.md
- G-N1 N1 "FILTER_SCOPE_SENTENCE" -1 KNOWN-LIMITATIONS.md
- G-N1 N1 "FILTER_SCOPE_SENTENCE" -1 frontends/shell/MANUAL-WALKTHROUGH.md
- G-N1 N1 "FILTER_SCOPE_SENTENCE" +1 KNOWN-LIMITATIONS.md
- G-N1 N1 "FILTER_SCOPE_SENTENCE" +1 frontends/shell/MANUAL-WALKTHROUGH.md

### PR 405 (55a0bb76; 58 product files): 8
- G-N1 N1 "cannot record a row predicate" -1 KNOWN-LIMITATIONS.md
- G-N1 N1 "cannot record a row predicate" -1 frontends/shell/MANUAL-WALKTHROUGH.md
- G-N1 N1 "cannot record a row predicate" +1 KNOWN-LIMITATIONS.md
- G-N1 N1 "cannot record a row predicate" +1 frontends/shell/MANUAL-WALKTHROUGH.md
- G-N1 N1 "FILTER_SCOPE_SENTENCE" -1 KNOWN-LIMITATIONS.md
- G-N1 N1 "FILTER_SCOPE_SENTENCE" -1 frontends/shell/MANUAL-WALKTHROUGH.md
- G-N1 N1 "FILTER_SCOPE_SENTENCE" +1 KNOWN-LIMITATIONS.md
- G-N1 N1 "FILTER_SCOPE_SENTENCE" +1 frontends/shell/MANUAL-WALKTHROUGH.md
