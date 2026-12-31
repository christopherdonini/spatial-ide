VERDICT: PASS WITH NOTES — the third look batch of the light lane at f6c2166d8, reviewer: items IN 3 of 3, OUT none; series equal to the delivery yes; the filled button taken for a state no; swatches as at the base yes; off, pending and On as today yes; elements changed that no item names 0; pairs under a floor 0; captures read 1050; boxes that moved 0; lines 160 in 1 file; posture (a) changes nothing (b) changes nothing (c) changes nothing.
Reviewed: cut/style-export-activity-source-and-filter-colours @ f6c2166d88805e4eb9a7db3db0097d9bc4d47c3b, base e3e5b763a. Head and clean tree read at the start and at the end.

**Correctness: none. Evidence: none.**

**Documentation (fix in the pull request's body before the merge; no re-gate). Neither is the human's wording.**
- D1. The body says the panels "get the colours of the reference"; eight boxes also get a rounder corner. Add after the first sentence: "Eight boxes that hold text, none of them a control, also get a corner one or two pixels rounder." Checked: `.style-document` and `.console-request-text` 4 to 5 px; `.publish-outcome-summary`, `.publish-summary`, `.publish-cancelled`, `.late-cancel-statement`, `.open-during-export-ask` and a classified `.console-entry` 4 to 6 px; none is a button, field or switch.
- D2. The first of the human's three rules is answered "for each item", but only for exports. Add: "The table's count line and scope, the filter's applied line and the sentence on the cards keep their colours." Checked: no rule of the batch reaches them, and they look the same in the pictures; the applied line and the cards' sentence are equal to the pixel in the filter views I differenced.
- The "not read yet" cells take the answers below.

## Item 1, Style and Export: IN
1. Kind 7, none of the ten. Entry 9: hides, shows, reorders, covers nothing; no size, no clickable area. pressed, selected, checked, active, aria-selected: no rule gives one a colour. enabled/disabled/aria-disabled: `.publish-open:where(:enabled:not([aria-disabled]))` is the one state rule, and it is the filled look ruled by ADV-2026-12-27-59.
2. Only colour, background, border colour, outline colour and radius; no script. `look.css` loads before `styles.css`; `html .x` (0,1,1) beats `.x` and loses to two-class state rules. `:where()` adds nothing, so the shared held wash still applies. `html .publish-scope legend` beats its base rule in colour only. No z-index, position or opacity: no new stacking context. Unnamed elements changed: none.
3. No word changed.
4. Export text 9.10 at rest, 11.16 hovered, 9.67 held. Focus ring on the fill 3.02 / 3.70 / 3.20, on the panel 3.09. Fill on panel 9.32. Class words 9.90 (3.05 before); headings 10.07; sentences on the card 13.50 (12.26 before); details keys 7.81 and 7.14; style document and question 16.01; late path 9.21; the question's button edges 3.35. Comments true, clause by clause.
5. IN. Items 2 and 3 use its variables; if it went out they would need them.

**The filled button.** It cannot be taken for a control that is on or pressed. It is pale blue with dark words, larger, alone at the foot of its section, and its words are an action. The On switch is deep blue with white words, a visible edge and the word On; the two fills differ by 2.99. Hovered, it is lighter; held (A1-button-down), it is close to rest; focused (A1-button-focus), it has a thin closed grey ring inside the fill, whole at the bottom edge too: subtle, over its floor.
**Disabled, before and during:** "Export interactive map…" without a summary, "Preparing…" and "Exporting…" are not filled. The A1-notready and A1-notready-hover close cuts equal the base byte for byte. The disabled words are still seen.
**Legend:** no rule reaches `.style-legend-swatch`; the fill is inline; rim and size are the base's. The A2-style-legend and I1-legend-long-top close cuts equal the base byte for byte in all four windows, the two-pixel swatches among them.
**Which records are exported:** the scope, filter, selection and columns sentences are untouched, and equal to the pixel in B1-whole 1280 dark; the summary's sentences are stronger. Only the heading "Row scope" goes from 14.77 to 10.07; it is no sentence.

## Item 2, Activity: IN
1. Kind 7, none of the ten; entry 9 as above. No state rule but `.table-grid-cell:focus-visible`, which only recolours the outline already there.
2. The row line is an inset shadow and changes no box; `line-height: 24px` is untouched; the head's z-index is the base's. `.console-entry` excludes the unclassified alert by `:not`. Unnamed elements changed: none.
3. No word changed.
4. Head words 11.35. Cell frame against row 9.32, line 6.39, head 7.17, head rule 5.10. Row line 1.46: decoration, no floor. Quiet lines 7.81; Jobs label 10.92, second line 8.47, Cancel edge 3.35; citations 8.20. Comments true.
5. IN. Uses item 1's card, radius and title variables.

**Head:** opaque #253342; in I3c-cell-well-down a row passes under it and nothing shows through. In I3-both-axes and A3-cell-under-head the frame is closed on four sides.

## Item 3, Source and Filter: IN
1. Kind 7, none of the ten; entry 9 as above. The one selector that names a state, `.clause-card:not(.clause-card-off)`, keeps the off card out, as -59 asks.
2. Reaches the filter panel's edges, the on card's edge, source keys, file-name notes in Layers and in the table's head, and the filter's own spinner; not the status bar's. Unnamed elements changed: none.
3. No word changed.
4. Source keys 7.81; names 10.07; note in the table's head 5.57 (10.74 before), in Layers 6.91 (9.84 before); spinner tip 9.32, track 3.09 (1.61 before). Comments true.
5. IN. Uses item 1's title and item 2's edge variables.

**Off, pending, On, saved-not-applied:** I drew the differing pixels of ten filter views at 1280 dark. In nine, only the panel's two edges and the on card's edge differ, plus a few single corner pixels of Remove in A4-focus-switch (rasteriser). B1-whole adds item 1's colours. The off card, its words, On, Remove, Apply, the applied line and the refusals show no other difference. The pending control (A4-pending) is among them.
**On against off:** the edge difference goes from 1.27 to 1.33. ADV-2026-12-27-55 item 2 is wary of a new difference between states; -59 is later and names this one. No finding.
**Feature tab:** no `.feature-*` rule; A5-feature-inspected is equal.

## All three
**Refusals and warnings:** no ground or edge of one changes; the refusal's red is the same count of the same colour in all four I2-console-refusal pairs. Beside new neighbours: a refusal in a Console entry stands out by its red edge (2.58, as today); the export notice's ground is 1.10 from the new card and is told by hue and place, its words 14.82; the unclassified alert is 1.09 from a card and keeps edge, wash and bold words, 14.72. In the dark theme the attention ground and the first Problems row have equal luminance (1.00) and differ in hue; in the light theme 12.51.
**Radius on a control:** none; the eight selectors are in D1. `.console-request-text` scrolls: its corner loses a sliver of scrollbar track, no control.
**Boxes open after the first preview:** explained for 56 of 64: matched by the same record on both sides, the 48 citations and Copy buttons and the 8 group heads differ by 0. The 8 table rows at one pixel differ by 0 at equal offset; what set the offset is not established, but the base alone gave both values, so it is not this batch.
**(a) Scale bar, I3c-cell-well-down 1280 light:** no rule can change it: none sets a size, padding, border width or track. The base's own A3-cell-well-down 1280 light already reads 200 m, with the same map pixels as the head's A3. It is the run's state.
**(b) Four Console entries:** this batch cannot move them: no metric changes, and a radius moves nothing. By record in the I2 views the difference is 0. Why they stood elsewhere I did not establish.

**No capture; answered from the rules.**
- Pending card, on: only its edge is new; its controls keep half opacity. Off: wholly as today (words 2.54, as today).
- Busy line: words unchanged; spinner as above.
- Identity choice with a renamed column: the note is 6.91; radio and label unchanged.
- Repeated condition: `.condition-occurrences` keeps its attention ground.
- Scan in Jobs: words 10.92 and 8.47, Cancel edge 3.35.
- Late Cancel: statement 13.50, path 9.21, corner 6 px.
- Feature notice: no rule reaches it.
- Unclassified alert: excluded; as today.

**`e2e/colour.mjs`, the re-run:** PB-E1 to PB-E5 passed, exit 0. It shows that four zone swatches and NULL equal the map's colours, and that an export of a coloured map passes the privacy check and its viewer draws the legend's colours. It does not show "Other", the squeezed swatches or any panel's look. Its log does not name the commit; its build worktree stands at this head now. The first, refused run stays recorded.
**-54:** the walkthrough is not in the diff; U9 untouched.

## The captures
I read them myself for each item, at both window sizes and in both themes: 1050 files, 752 distinct, 298 sharing bytes with one read. I read them on sheets at native scale, as areas, each distinct area once, base beside head where both exist: Inspector, Activity, Layers, top bar, status bar, map. A script showed that 459 cuts are exact parts of their full picture; the other 40 (driver cuts) I read as cuts.
- Item 1: shows what it says. Item 2: the same; in B5-console-expanded the code ground is darker and Copy is clear. Item 3: the same. Nothing that no item names; nothing that could be made out before is lost.
- Of 261 full pairs, top bar, map and status bar are pixel-equal in all but three: I3c above, and A1r-running dark at both sizes, where the status bar's words are the same and only their rendering differs.
- Boxes: 7210 in 237 views, 0 of another size. The tester lists four at another place, those of (b), matched by list place; I count none moved, from the rules and the match by record. This rests on the tester's page; its raw box files were not in the folder.
- Public repository: no path under a profile, no account or person's name seen. The grantor line shows "os-user operator" and "os-user zzlook", words the runs set. Paths seen start D:\wt-data, D:\wt and C:\dev\spatial-ide, cut short.

## The batch
- Every line belongs to an item: 69, 64, 27 added, 0 removed; each commit equals its patch. One file, within the bounds.
- 474, 469, 477 and 493: none touches `look.css`. 469 and 477 add `.hover-readout-several`, `.pick-list*` and `.click-answer*` to `styles.css`; no selector here reaches or beats them.
- The human's three rules, each kept in all three items. Records: no sentence or count on them is weaker, as the body says; D2 completes it. Scrolling: no handler in the diff. Map: no size in the diff, map pixels equal but for I3c's run state.
- Posture. docs/09: changes nothing. How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. What the page may call: changes nothing; no script, no import, no `url()`.
- verify-cites exit 0; verify-quotes exit 0.
- Commits: sign-off line in 4 of 4; AI-agent line in 3 of 3 item commits; the first commit is empty.
- CI at this head: "Product CI — shell", "DCO sign-off", "Exposure scan" and "Ported notices" each ended in success.

## Not checked
I ran no build, test, app or hold. The uncaptured states are read from the rules, not seen. Ratios come from the declared colours, with opacity composited, not from sampled text. I did not see the tester's raw box files. The difference views of the filter are at 1280 dark only; the other windows I read by eye.

REPORT PATH: state/consults/gates/2026-12-28-light-lane-the-third-look-batch-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
