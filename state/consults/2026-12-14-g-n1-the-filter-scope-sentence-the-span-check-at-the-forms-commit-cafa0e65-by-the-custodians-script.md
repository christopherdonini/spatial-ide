# G-N1, the filter-scope sentence: the span check at the form's commit cafa0e65 by the custodian's script

*The custodian's span check that the form's §0.3 and §9 order at the form's commit, before the build (ADV-2026-12-06-40 item 3), read only, run at main cafa0e6525934cc57292869b7413174341d2d694, the commit that holds `governance/forms/frontends/G-N1-FILTER-SCOPE-SENTENCE-PREREGISTRATION.md`. A script written fresh for this check (3887 bytes, sha256 07912808259251fd04661a6f82b97a2899e7431012b5526e4511f7a6ea0bcc5a, not filed): git grep on the trees of main and release/v0.2 for N1's Old in its two copies, the constant's name, and the Old spans of KNOWN-LIMITATIONS item 8 and walkthrough G8 and G16, the records (state, governance, site and spikes) left out; and, for each open pull request, the hit lines' text in its own files at its head against main. The custodian's reading, a paraphrase: every product place on main that holds N1's Old or the old spans is named in the form's section 2, as changed or as staying: the two literals, item 8 and its comment, G8 and G16, the recorded observations in publish.rs's mutation comment and in export-view.mjs's header, formatPublishRefusal.test.ts's other refusal, and the places that name the constant only. release/v0.2 holds the Old, for the twin. No pull request is open. Invalidator 4 is not met. The output follows byte for byte (4407 bytes, sha256 883fe9052af4ee90e356f0918ab738ea4c044343099b1c1b13e4d83a08260dda). Line numbers are leads.*

---

# Span check, G-N1 at its form's commit. main cafa0e6525934cc57292869b7413174341d2d694; release/v0.2 4c7f9dd553866f8291b9780634bd23f614168ed1; generated 2026-12-14T12:06:47.270Z
Fragments: N1's Old in its two copies, the constant's name, and the Old spans of KNOWN-LIMITATIONS item 8, walkthrough G8 and G16. Product places exclude state/, governance/, site/, spikes/. Line numbers are leads.

## main (cafa0e65)

### N1, "[P6 placeholder] this bundle format": 5 product lines
- frontends/shell/e2e/export-view.mjs (2): lines 25, 27
- frontends/shell/src-tauri/src/publish.rs (2): lines 62, 2384
- frontends/shell/src/publish/types.ts (1): lines 102

### N1, "cannot record a row predicate": 7 product lines
- KNOWN-LIMITATIONS.md (1): lines 116
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 340
- frontends/shell/e2e/export-view.mjs (2): lines 25, 27
- frontends/shell/src-tauri/src/publish.rs (1): lines 62
- frontends/shell/src/publish/formatPublishRefusal.test.ts (1): lines 76
- frontends/shell/src/publish/types.ts (1): lines 102

### N1, "publishes the viewport extent, not your filter": 4 product lines
- frontends/shell/e2e/export-view.mjs (2): lines 25, 27
- frontends/shell/src-tauri/src/publish.rs (1): lines 63
- frontends/shell/src/publish/types.ts (1): lines 103

### N1 (name), "FILTER_SCOPE_SENTENCE": 30 product lines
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

### item 8, "Rows you filtered out of the map are in the bundle.": 1 product lines
- KNOWN-LIMITATIONS.md (1): lines 116

### G8, "a placeholder sentence beginning": 1 product lines
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 340

### G16, "the two filter sentences, one under Current view": 1 product lines
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 347

## release/v0.2 (4c7f9dd5)

### N1, "[P6 placeholder] this bundle format": 6 product lines
- frontends/shell/e2e/export-view.mjs (2): lines 25, 27
- frontends/shell/src-tauri/src/publish.rs (3): lines 79, 2195, 2214
- frontends/shell/src/publish/types.ts (1): lines 133

### N1, "cannot record a row predicate": 7 product lines
- KNOWN-LIMITATIONS.md (1): lines 115
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 340
- frontends/shell/e2e/export-view.mjs (2): lines 25, 27
- frontends/shell/src-tauri/src/publish.rs (1): lines 79
- frontends/shell/src/publish/formatPublishRefusal.test.ts (1): lines 76
- frontends/shell/src/publish/types.ts (1): lines 133

### N1, "publishes the viewport extent, not your filter": 4 product lines
- frontends/shell/e2e/export-view.mjs (2): lines 25, 27
- frontends/shell/src-tauri/src/publish.rs (1): lines 80
- frontends/shell/src/publish/types.ts (1): lines 134

### N1 (name), "FILTER_SCOPE_SENTENCE": 28 product lines
- KNOWN-LIMITATIONS.md (1): lines 117
- docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md (1): lines 94
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 340
- frontends/shell/e2e/export-view.mjs (4): lines 11, 54, 56, 57
- frontends/shell/src-tauri/src/publish.rs (5): lines 78, 136, 290, 1061, 2235
- frontends/shell/src/publish/PublishPanel.test.ts (10): lines 32, 223, 224, 226, 230, 231, 239, 438, 445, 448
- frontends/shell/src/publish/PublishPanel.tsx (2): lines 25, 693
- frontends/shell/src/publish/client.ts (1): lines 79
- frontends/shell/src/publish/types.ts (3): lines 35, 126, 132

### item 8, "Rows you filtered out of the map are in the bundle.": 1 product lines
- KNOWN-LIMITATIONS.md (1): lines 115

### G8, "a placeholder sentence beginning": 1 product lines
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 340

### G16, "the two filter sentences, one under Current view": 0 product lines

## Open PRs: in the PR's own files (gh pr diff --name-only), hit lines whose text differs between the head and main

No open pull request.
