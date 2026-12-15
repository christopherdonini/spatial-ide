# G-N2's twin: the span check for release/v0.2 at the form's commit

*Filed by the custodian (the twin's form, the Order's step 2: the form on main, then the span check for release/v0.2 at the form's commit with the open pull requests into that branch, then the build worker). The custodian's script (3638 bytes, sha256 7be35b230e307d790132eabfd26684447946bcb0cad4fa41e56269ef90046056), run at main 91994f2a8f91c5e2e5b56edae66e7d8c28b40785 with release/v0.2 at 76893056; its output follows byte for byte (2342 bytes, sha256 1ae6f9066eb82c78f3b07f442739c50ba4da57b821fd28f7170788798f81cf62). Each Old stands in the form's files on the branch (ToolSwitch.test.tsx holds the two N3 literals the form's section 4.1 changes) and each New stands nowhere; no pull request into release/v0.2 is open. One hit is not the twin's: `frontends/shell/src/layout/StudioLayout.tsx` on the branch holds the fragment "[P6 placeholder] ${entry.label}" in the top bar's region toggle, a string of its own and not N3's hint template; main's took its mark off in another piece (54e788e2, p6-marks-studio-layout), not in G-N2. Line numbers are leads only.*

---

# Span check, G-N2's twin (N3 to N6 and the Extent row on release/v0.2, without N2). release/v0.2 768930568a9418002d0bcd0ffae04ab1e39e4e1b; main 91994f2a8f91c5e2e5b56edae66e7d8c28b40785 (the form's commit 91994f2a8f91c5e2e5b56edae66e7d8c28b40785); generated 2026-12-15T12:44:31.209Z
Fragments: from the form's section 0.1, one per Old and per New. Product places exclude state/, governance/, site/, spikes/. Line numbers are leads only.

## release/v0.2 (76893056)

### N3 Navigate (Old), "a click inspects the feature.": 2 product line(s)
- frontends/shell/src/feature/ToolSwitch.test.tsx (1): lines 70
- frontends/shell/src/feature/ToolSwitch.tsx (1): lines 22

### N3 Select (Old), "a click changes the selection, by the mode.": 2 product line(s)
- frontends/shell/src/feature/ToolSwitch.test.tsx (1): lines 71
- frontends/shell/src/feature/ToolSwitch.tsx (1): lines 23

### N3 hint template (Old), "[P6 placeholder] ${entry.label}": 2 product line(s)
- frontends/shell/src/feature/ToolSwitch.tsx (1): lines 85
- frontends/shell/src/layout/StudioLayout.tsx (1): lines 365

### N3 Navigate (New), "a click on a feature inspects it, unless a feature is pinned.": 0 product line(s)

### N3 Select (New), "a click on a feature applies the mode to the selection.": 0 product line(s)

### N4 (Old), "No command has that name. Type ? for the list.": 1 product line(s)
- frontends/shell/src/command/CommandBar.tsx (1): lines 37

### N4 (New), "No command matches that. Type ? for the list.": 0 product line(s)

### N5 (Old), "earlier changes are still waiting to be sent.`": 1 product line(s)
- frontends/shell/src/workspace/stepRecorder.ts (1): lines 85

### N5 (New), "earlier changes are still waiting to be sent or answered.": 0 product line(s)

### N6 (Old), "a Point with a NaN coordinate (WKB's empty Point) was met": 1 product line(s)
- engine/src/wkb.rs (1): lines 303

### N6 (New), "a Point with a NaN coordinate was met (WKB writes an empty Point with NaN coordinates)": 0 product line(s)

### Extent (Old), "the canvas fits to features as they stream in": 1 product line(s)
- frontends/shell/src/admission/DescribeSummary.tsx (1): lines 52

### Extent (New), "the map fits itself to the first features that arrive after an open": 0 product line(s)

## Open pull requests whose base is release/v0.2 (gh pr list --base release/v0.2): 0
