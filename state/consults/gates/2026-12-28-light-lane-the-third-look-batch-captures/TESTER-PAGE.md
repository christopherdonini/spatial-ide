# Look batch 3, preview 2: captures

Base d45f286ef. Head 8ac48901a = base + the three b3-v2 patches, only frontends/shell/src/look.css. No cargo build at either side. `npm run build` at the head: rc 0.
Base folders: b3-base-2/same-script/ (export, rest and xr parts, taken with the head's scripts), b3-base-2/ (lines marked BOTH), b3-base/ (preview 1: names part), b2-final/ (driver states). PAIRS.tsv gives the base beside each picture.
Sizes 1280 (x800) and 1366 (x768), themes light and dark; -close and -pair are cuts of the same screenshot.

## Do not file
- b3-base/ and b3-head-1/ (preview 1): the A1r-done pictures show the operating system user name (Grantor). Their other done pictures were not checked.
- In this preview the app was started with USERNAME set to `operator` or `zzlook`; Grantor shows "os-user" and that word.
- Preview 1's A1-details pictures show Details CLOSED, both sides. Preview 2's show it open.

## A: views of preview 1, at the head
Export (A1-*, A1r-*): all taken. A1-button-*-pair shows the button with the On switch.
Style (A2-style-legend), Activity (A3-*), Filter (A4-*), names file (A5-source, -table-head, -layers, -feature-inspected): all taken.
B1-B6 of preview 1: B1-whole, -applied-long, -cleared; B2-long-head; B3r-nothing-written, B3-export-focus-tab; B3r-layers-question (1280 dark only; preview 1 had 1366 light); B4-colour-by, -fields; B5-notices-open-*, B5-console-expanded; B6 driver states S1-S6 (6 of 6, b3-head-2-drv-*). Preview 1's B5-console-open-* and B5r-jobs-export are served by I2-* and I6-jobs-export.
Picture notes: A3-console-refusal shows the Console opened at its top, no refusal in view. A4-pending is a predicate typed and not applied, not a pending change. A3-jobs-after shows Jobs with no row.

## B: what was missing
1. Legend, BOTH: TAKEN. I1-legend-long-{top,bottom}; head also I1-legend-short-*.
2. Console opened, BOTH: TAKEN. I2-console-cited and -owner (entry whole in the view: 106 and 74 px in 256). I2-console-refusal: Copy, code and message in view; the entry is 575 px high and is not whole. No unclassified entry exists.
3. Table, BOTH: TAKEN. I3c-cell-well-down-1280-light (both sides: data-cell 14:1, row index 16, scrollTop 300, scrollLeft 0, cell box 439,695.38,160,24, focus visible). Head, 4 combos: I3-both-axes (scrollTop 600, scrollLeft 300, focus visible), I3-cell-under-head.
4. Filter, BOTH: IN PART. Taken both sides: I4-saved-not-applied, I4-card-refused. LEFT, pending cards: at the base aria-disabled never read true after the click (2 tries x 4 combos); the head was not tried. LEFT, busy line and spinner: not seen within 8 s (2 tries x 4 at the base); head not tried.
5. Choice of identity with a renamed column: LEFT. No file the script has reaches it (the names files have an `id` column; the file with no `id` has no renamed column), and no cargo build was allowed.
6. Activity and Export: IN PART. Taken at the head: I6-problems-row ("Shown above in the attention strip."), I6-jobs-export (4 combos), I6-writing, Details open with fields, Whole dataset (B1-whole), completed result with counts (B6-done-first). LEFT: a repeated condition (two map drags gave the same single row with no repeat shown; pictures in unusable/); Jobs with a scan (no row after a scan); a late Cancel (one try: the export ended cancelled, no late-cancel statement); a notice in the Feature tab (none shown; pictures in unusable/).

## Measured, head against base
Views compared by name: 237; boxes 7210; moved 4; resized 0. Driver box files against b2-final: 276 keys, moved or resized 0, map size unequal 0.
The 4 moved: A3-console-refusal, one owner entry per combination, by place in the list, y +1725.5. Cause not established; in I2 the owner entries matched by record differ by 0.
Head views with no base: B3r-layers-question, I1-legend-short-*, I3-both-axes, I3-cell-under-head, I6-*.

### Computed values that differ (base > head), as in preview 1 except the two lines below
- .publish-panel, .style-panel top edge: (128,128,128,0.3) > (51,58,68)
- .publish-outcome-summary ground (128,128,128,0.15) > (27,38,51); .publish-summary and .publish-cancelled ground (128,128,128,0.08) > (27,38,51)
- .publish-class-words text (179,71,0) > (245,189,117)
- .publish-open, enabled only: text (237,241,246 / 255,255,255) > (11,32,59); ground (25,30,37) > (148,197,255), hover and focus-hover (189,215,255); edge > transparent; focus ring (148,197,255) > (96,107,121)
- .clause-card edge (128,128,128,0.4) > (59,73,91); .table-grid edge (128,128,128,0.3) > (59,73,91); .table-grid-head ground (18,18,18) > (37,51,66)
- .console-entry edge (128,128,128,0.25) > (59,73,91); ground transparent > (27,38,51)
- #section-source dt, .problems-empty, .jobs-empty text (237,241,246) > (168,178,192); .file-name-note text > (158,205,255)
- NOT changed at this head (changed in preview 1): .console-entry-citation and .console-entry-owner: text (237,241,246), opacity 0.75 at both sides.
- NOT changed at this head (changed in preview 1): .style-legend-swatch edge: 1px (128,128,128,0.6) at both sides.
Switched-off and pending controls (.clause-switch, .clause-remove, switched-off .publish-open, Cancel): as at the base. 432 control boxes compared by view; only enabled .publish-open differs.

## Legend swatches (the same at base and head: 20 long-label swatches compared, 0 differ)
Painted pixels across the middle, ground (26,30,37) left out.
| labels | value | box w x h | fill | painted |
|---|---|---|---|---|
| long | row-..00 | 2 x 16.39 | 166,206,227 | 145,159,168 x2 |
| long | row-..01 | 2 x 16.39 | 31,120,180 | 97,125,150 x2 |
| long | row-..02 | 2 x 16.39 | 178,223,138 | 151,166,131 x2 |
| long and short | No value | 16.39 x 16.39 | 158,158,158 | 158,158,158 x14; rim 140,140,140 x2 |
| long and short | Other | 16.39 x 16.39 | 97,97,97 | 97,97,97 x14; rim 116,116,116 x2 |
| short | agricultural | 16.39 x 16.39 | 166,206,227 | 171,206,228 x14; rim 145,159,168 x2 |
| short | civic | 16.39 x 16.39 | 31,120,180 | 50,121,183 x14; rim 97,125,150 x2 |
Border at every one: 1px (128,128,128,0.6). A long-label swatch is painted as its two rims only.

e2e/colour.mjs, once, at the head: PB-E1, E3, E4, E5 PASS; PB-E1: the dominant map colour under each filter equals its swatch (four zones and No value). PB-E2 FAIL: the export was refused, `publish.redaction_finding` class `username`; the run had USERNAME=operator set by this agent's command line, which is the word the scan then found in manifest.json. Not rerun.

## The 64 boxes of preview 1
Matched at this head by record; base and head scroll offsets equal (Console scrollTop 0/0 and 28418/28418; table 300/300, left 0/0).
- 8 table rows, y -1: same record (data-cell and row index); left at equal offsets: 0. The script did nothing differently between the sides, in preview 1 or here. The base code itself gave row y 400.38 in preview 1's run and 399.38 in this run, so it does not follow the commit. What set it: NOT ESTABLISHED.
- 48 citations and Copy, y +31: by record, all matched, difference 0. Script the same on both sides. Preview 1 compared by place in the list; 31 px is the pitch of one group-header row, and preview 1's head list has a header between its first and second citation where the base list has none: ANOTHER ARRANGEMENT of records in that run (read from positions; preview 1 kept no text).
- 8 group headers, y -4745: by record, all matched, difference 0. By place in preview 1, header [1] was at 6177.98 (base) and 1432.86 (head): ANOTHER RECORD, the same cause.
