# The strings piece G-N2: the span check again at the form's commit 221b01ed by the custodian's script

*The custodian's span check for G-N2 run again at the form's commit (ADV-2026-12-06-40 item 3; the form's order), read only, at main 221b01ed2200b22b08ebf55b2147702050f9febd (the commit that put `governance/forms/frontends/G-N2-N2-TO-N6-AND-THE-EXTENT-ROW-PREREGISTRATION.md` on main). The same script as the first check (`state/consults/2026-12-15-the-strings-piece-g-n2-the-span-check-at-4a517459-by-the-custodians-script.md`; 9145 bytes, sha256 7ae56d064756a48aa14cf4dff41800687301438034a2705b9447f7d7a41c21af, not filed), on the same input, the architect's first draft as saved. Its output, below the rule, unchanged (7021 bytes, sha256 c2209e457917be5e40792d7619abc4b746fc5b0d12cb7638ec4d3da2504fa9cf).*

---

# Span check, G-N2 (N2 to N6 and the Extent row at A3). main 221b01ed2200b22b08ebf55b2147702050f9febd; release/v0.2 53067778973c9ea0cf23896239be59f558d0e6ec; generated 2026-12-15T05:46:19.100Z
Fragments: the draft's section 0, its span fragments of each Old and the first words of each New. Product places exclude state/, governance/, site/, spikes/. Line numbers are leads.

## The draft's quoted Old lines at main, each as a whole line of its file
- N2, the ask, Old at line 40: 2 line(s), equal at the stated lines; code points above U+007F: none
- N3, the tool hints, Old at line 22: 2 line(s), equal at the stated lines; code points above U+007F: none
- N3, the tool hints, The template at line 85: 1 line(s), equal at the stated lines; code points above U+007F: none
- N4, Old at line 37: 1 line(s), equal at the stated lines; code points above U+007F: none
- N5, Old at line 85: 1 line(s), equal at the stated lines; code points above U+007F: none
- N6, Old at line 303: 1 line(s), equal at the stated lines; code points above U+007F: none
- The Extent row at A3, Old at line 53: 2 line(s), equal at the stated lines; code points above U+007F: U+2014
Old lines not equal: 0

## Each New in the sat script, state/drafts/sitting-script-2026-11-24.md at main
- N2: in the draft yes; in the script at lines 157 (the draft says 157) with the mark before it; 312 bytes; code points above U+007F: none; apostrophes 0, double quotes 0
- N3 Navigate: in the draft yes; in the script at lines 170 (the draft says 170) with no mark before it; 61 bytes; code points above U+007F: none; apostrophes 0, double quotes 0
- N3 Select: in the draft yes; in the script at lines 170 (the draft says 170) with no mark before it; 55 bytes; code points above U+007F: none; apostrophes 0, double quotes 0
- N4: in the draft yes; in the script at lines 174 (the draft says 174) with the mark before it; 45 bytes; code points above U+007F: none; apostrophes 0, double quotes 0
- N5: in the draft yes; in the script at lines 180 (the draft says 180) with no mark before it; 115 bytes; code points above U+007F: none; apostrophes 0, double quotes 0
- N6: in the draft yes; in the script at lines 185 (the draft says 185) with the mark before it; 86 bytes; code points above U+007F: none; apostrophes 0, double quotes 0
- Extent: in the draft yes; in the script at lines 244 (the draft says 244) with no mark before it; 264 bytes; code points above U+007F: U+2014; apostrophes 0, double quotes 0
- the 10-23 script's Select candidate, "a click on a feature changes the selection, by the mode.": at lines 362 (the draft says 362)

## The human's lines in the filed sources at main
- block (ii) N2: line 8, "N2: yes"
- block (ii) N3: line 9, "N3: yes"
- block (ii) N4: line 10, "N4: yes"
- block (ii) N5: line 11, "N5: yes"
- block (ii) N6: line 12, "N6: yes"
- block (iii) A3: line 7, "A3: yes"

## main (221b01ed)
- N2 F1 (Old), "An export of the open dataset is still running.": 1 product line(s): frontends/shell/src/feature/OpenDuringExportAsk.tsx (lines 40)
- N2 F2 (Old), "export is asked to stop and the new dataset is opened; the open dataset is closed once the export has ended.": 1 product line(s): frontends/shell/src/feature/OpenDuringExportAsk.tsx (lines 41)
- N2 (New), "An export of the open dataset was running when this open was asked for.": 0 product line(s)
- N3 F1 (Old), "click: "a click inspects the feature."": 1 product line(s): frontends/shell/src/feature/ToolSwitch.tsx (lines 22)
- N3 F2 (Old), "click: "a click changes the selection, by the mode."": 1 product line(s): frontends/shell/src/feature/ToolSwitch.tsx (lines 23)
- N3 Navigate (New), "a click on a feature inspects it, unless a feature is pinned.": 0 product line(s)
- N3 Select (New), "a click on a feature applies the mode to the selection.": 0 product line(s)
- N4 (Old), "No command has that name. Type ? for the list.": 1 product line(s): frontends/shell/src/command/CommandBar.tsx (lines 37)
- N4 (New), "No command matches that. Type ? for the list.": 0 product line(s)
- N5 (Old), "earlier changes are still waiting to be sent.": 2 product line(s): frontends/shell/src/workspace/stepRecorder.test.ts (lines 62); frontends/shell/src/workspace/stepRecorder.ts (lines 85)
- N5 (New), "earlier changes are still waiting to be sent or answered.": 0 product line(s)
- N6 (Old), "a Point with a NaN coordinate (WKB's empty Point) was met": 1 product line(s): engine/src/wkb.rs (lines 303)
- N6 (New), "a Point with a NaN coordinate was met (WKB writes an empty Point with NaN coordinates)": 0 product line(s)
- Extent (Old), "the canvas fits to features as they stream in": 1 product line(s): frontends/shell/src/admission/DescribeSummary.tsx (lines 53)
- Extent (New), "the map fits itself to the first features that arrive after an open": 0 product line(s)

## release/v0.2 (53067778)
- N2 F1 (Old), "An export of the open dataset is still running.": 1 product line(s): frontends/shell/src/feature/OpenDuringExportAsk.tsx (lines 40)
- N2 F2 (Old), "export is asked to stop and the new dataset is opened; the open dataset is closed once the export has ended.": 1 product line(s): frontends/shell/src/feature/OpenDuringExportAsk.tsx (lines 41)
- N2 (New), "An export of the open dataset was running when this open was asked for.": 0 product line(s)
- N3 F1 (Old), "click: "a click inspects the feature."": 1 product line(s): frontends/shell/src/feature/ToolSwitch.tsx (lines 22)
- N3 F2 (Old), "click: "a click changes the selection, by the mode."": 1 product line(s): frontends/shell/src/feature/ToolSwitch.tsx (lines 23)
- N3 Navigate (New), "a click on a feature inspects it, unless a feature is pinned.": 0 product line(s)
- N3 Select (New), "a click on a feature applies the mode to the selection.": 0 product line(s)
- N4 (Old), "No command has that name. Type ? for the list.": 1 product line(s): frontends/shell/src/command/CommandBar.tsx (lines 37)
- N4 (New), "No command matches that. Type ? for the list.": 0 product line(s)
- N5 (Old), "earlier changes are still waiting to be sent.": 2 product line(s): frontends/shell/src/workspace/stepRecorder.test.ts (lines 62); frontends/shell/src/workspace/stepRecorder.ts (lines 85)
- N5 (New), "earlier changes are still waiting to be sent or answered.": 0 product line(s)
- N6 (Old), "a Point with a NaN coordinate (WKB's empty Point) was met": 1 product line(s): engine/src/wkb.rs (lines 303)
- N6 (New), "a Point with a NaN coordinate was met (WKB writes an empty Point with NaN coordinates)": 0 product line(s)
- Extent (Old), "the canvas fits to features as they stream in": 1 product line(s): frontends/shell/src/admission/DescribeSummary.tsx (lines 52)
- Extent (New), "the map fits itself to the first features that arrive after an open": 0 product line(s)

## Open PRs: in the PR's own files (gh pr diff --name-only), hit lines whose text differs between the head and its base

### PR 413 into release/v0.2 (44bbdd5c; 5 product files): 0

### PR 420 into main (e0a0a98a; 1 product files): 0
