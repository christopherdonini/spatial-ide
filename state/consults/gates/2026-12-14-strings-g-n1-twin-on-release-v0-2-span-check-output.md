# G-N1's twin on release/v0.2: the span check's output at the form's commit 820ac6ea

*Filed by the custodian, with no gate-log row. The output of the custodian's span check (a scratch script: git grep on release/v0.2 for G-N1's seven Old fragments in product places, and gh pr list for open pull requests whose base is release/v0.2), run once after the form's commit 820ac6ea28fc40ae005e3381eaf384773153dd27 was on main; it printed SPAN-OK. 2355 bytes, sha256 daf89309b5517c211ee8f6c872c81a63ac9263a030f2f5c721b58dfb70a6f5a3. Below the rule, those bytes unchanged. Line numbers in it are leads only.*

---

# Span check, G-N1's twin. release/v0.2 4c7f9dd553866f8291b9780634bd23f614168ed1; main 820ac6ea28fc40ae005e3381eaf384773153dd27 (the form's commit); generated 2026-12-14T17:19:22.355Z
Product places exclude state/, governance/, site/, spikes/. G-N1's seven Old fragments, read on release/v0.2 alone. Line numbers are leads only.

## release/v0.2 (4c7f9dd5)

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

### G-N1 N1 (name), "FILTER_SCOPE_SENTENCE": 28 product lines
- KNOWN-LIMITATIONS.md (1): lines 117
- docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md (1): lines 94
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 340
- frontends/shell/e2e/export-view.mjs (4): lines 11, 54, 56, 57
- frontends/shell/src-tauri/src/publish.rs (5): lines 78, 136, 290, 1061, 2235
- frontends/shell/src/publish/PublishPanel.test.ts (10): lines 32, 223, 224, 226, 230, 231, 239, 438, 445, 448
- frontends/shell/src/publish/PublishPanel.tsx (2): lines 25, 693
- frontends/shell/src/publish/client.ts (1): lines 79
- frontends/shell/src/publish/types.ts (3): lines 35, 126, 132

### G-N1 item 8, "Rows you filtered out of the map are in the bundle.": 1 product lines
- KNOWN-LIMITATIONS.md (1): lines 115

### G-N1 G8, "a placeholder sentence beginning": 1 product lines
- frontends/shell/MANUAL-WALKTHROUGH.md (1): lines 340

### G-N1 G16, "the two filter sentences, one under Current view": 0 product lines

## Open pull requests whose base is release/v0.2 (gh pr list --base release/v0.2): 0
None is open.
