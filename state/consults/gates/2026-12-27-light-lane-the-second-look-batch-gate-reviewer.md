VERDICT: PASS WITH NOTES — the second look batch of the light lane at d45f286ef, reviewer: items IN 3 of 3, OUT none; series equal to the delivery yes; Export's four sides seen yes; unavailable option told as clearly yes; elements changed that no item names 1; pairs under a floor 0; captures read 252; boxes that moved 0; lines 105 in 1 files; posture (a) nothing (b) nothing (c) nothing.
Reviewed: cut/the-window-frame-and-the-command-list @ d45f286ef41fb55a2b5e46da55bec4404b51c8ba, base c02e30fd5.

**Correctness:** none. **Evidence:** none.

**Documentation, to fix before the merge (no re-gate):**

D1. PR body, the paragraph that begins "Item 3 and every option alike". Its sentence leaves out that the series colours only options that are neither selected nor unavailable, and that the shortcut and the type are fainter there than before (12.15 to 7.73). "At full strength in every option" therefore reads wrongly. It also misses two changed elements: `.file-name-note` inside a field option, and `.command-field-more`. This is not the human's wording. Replace that paragraph's first sentence with:

"The shortcut, the type of a field, the note on a field's name and the mark of an unavailable command lose their own dimming in every option, the selected and the unavailable one too (ADV-2026-12-27-55), and so does the line that counts the fields not shown. In an option that is neither selected nor unavailable, the command word and the field's name take the accent colour, and the shortcut and the type take the muted text colour, which is fainter than they were before; the line that counts the fields takes the muted colour too. A selected and an unavailable option take neither colour."

Clause check:
- All four parts and the counting line have opacity 0.8 in styles.css, and item 3 sets 1.
- Both colour rules carry `:not([aria-selected="true"], [aria-disabled="true"])`.
- `.command-field-more` stands outside that condition, with the muted colour.

**For the advisor, not blocking.** ADV-55 item 2 says that holding the two options back from the change would make a new difference between states. It says so of the opacity, and the opacity is not held back. The two new colours are held back. The commit message says so; the PR body did not. I read this as inside the lane:
- No colour that tells a state is edited.
- A tint on the selected row is what the study forbids.
- The hold-back adds to the separation and removes none.

If the advisor reads ADV-55 as covering colour too, only the two `html :where(.command-option:not(...))` rules are concerned.

## Item 1, Export's focus frame (8f6c2845d): IN

1. **Kind 7, none of the ten.** Entry 9: nothing is hidden, shown, reordered or covered. No size, map area or clickable area changes. The state is `:focus-visible` only. Pressed, selected, checked, active, disabled, aria-disabled and aria-selected are not reached.
2. **Behaviour and cascade.** Zero-weight `:where()` rules; styles.css sets none of these properties on `.publish-disclosure`. `z-index: 0` opens a stacking context on the focused button only, at the level it already had. The frame has `pointer-events: none`. No radius.
3. **Words:** none changed.
4. **Values.** Accent on panel 9.32. The bottom row against the divider under it 6.39. Ink directly on accent would be 1.58, which is why the letters get a dark edge.
5. **IN.** Items 2 and 3 do not lean on it.

**ADV-56, is the comment true in every clause? Yes.**
- "One pixel, or none, may remain": none at 1280 by Tab; about one pixel at the lowest scroll. At 1366 by Tab nearly two remain, which "may" allows.
- One accent row lies inside the button and one below it.
- Both are behind the label, because `z-index: -1` is inside the button's own context.
- The p reaches the inside row.
- The shadow is horizontal only, so the row below is not shaded.
- The batch 1 finding on this comment closes with the merge.

**ADV-52 and -53, all four sides by Tab alone? Yes, at both sizes and in both themes.** Light and dark are pixel-identical here.
- *1280x800 on its own:* the button ends at the Inspector's edge, so the row below it is clipped. Top 2 full rows, left 2 columns, right 2 columns. The last row inside the button is accent on 53 of its 58 pixels and joins both sides. The five others are the tip of the p. At the base this side had no row at all.
- *1366x768:* the same, plus a full 58-pixel accent row below.
- The bottom side at 1280 is one pixel thick. It is seen, and thinner than the other three.

## Item 2, the frame (e9250599c): IN

1. **Kind 7, none of the ten.** Entry 9: only grounds, border colours, text colour, a one-pixel gradient, an inset shadow and outline colours. No width, style, size, cursor or `touch-action`. `.region-map` changes only its focus outline colour. Hover and focus of the splitters change by name and stay distinct. Pressed, selected, checked, active, disabled, aria-disabled and aria-selected have no rule here; I saw each that the pictures hold on its new ground (pressed tools and panel buttons, chosen tabs, On and off cards, chosen radio, disabled selection buttons) and each is still told.
2. **Behaviour and cascade.** `html .x` beats the single-class rules of styles.css, and the hover and focus rules beat theirs. No transform, filter, opacity, isolation, contain, will-change or z-index on a region, the top bar or the map, so no stacking change. No radius.
   - *Changed by inheritance, covered by the item's words "ground" and "text":* source-watch and liveness text and the scale bar are now muted. The translucent notices and cards sit on the new panel. The table head is now darker than its panel. Button faces now equal the panel, so edge and label carry them.
   - The scope sentence and the counts keep their own colours.
3. **Words:** none changed.
4. **Values.** Text: ink on top bar 15.24, on panel 14.77; muted on status bar 8.14; lowest ordinary panel text 6.13; disabled button 4.69. Edges: control edge on panel 3.09, on top bar 3.19. Focus: panel 9.32, top bar 9.62, status bar 9.72, map 10.27. Class words 3.36 to 3.05, the ruled exception. The comments are true.
5. **IN.** Item 3 uses tokens that stood before this batch and does not lean on item 2.

**The splitters.** Each keeps 6 px (measured in every V and N view) and its cursor (rule untouched).
- *Rest:* a one-pixel line on the two upright ones, 1.61. The Activity one has no band of its own; the border of Activity stands beside it. That is the ruled "quieter", with no floor.
- *Hover:* a filled band, 3.41 on the page and 3.09 on the panel.
- *Focus:* a 2 px accent stripe between 2 px dark flanks, 10.27 on both sides. The three states read apart at once.
- *Beside the light strip:* the flank keeps the accent off the strip. Strip to flank 15.09, flank to accent 10.27. No picture shows this pairing; the answer is from the rule.

*For the writer, not a defect:* the refusal box's red border on the panel goes from 2.84 to 2.58. It was under 3 before, and the words carry the refusal.

## Item 3, the command list and its notes (d45f286ef): IN

1. **Kind 7, none of the ten.** Entry 9: the list stood over the map before; position, top, z-index 900, padding and maximum heights are untouched, and its ground is opaque. aria-selected and aria-disabled: both state rules in styles.css are unedited. Pressed, checked, active, disabled, hover and focus have no rule here.
2. **Behaviour and cascade.** (0,1,2) beats the 0.8 opacities; the row's own 0.6 is not reached. The rounded note is a status line with no control, so no clickable corner is lost. The scrolling list and the refusal stay square. The shadow adds no area to click.
3. **Words:** none changed.
4. **Values.** On the list: ink 14.62, accent 9.23, muted 7.73. Note text 14.79. Control edge on list 3.06, on note 3.10. The comments are true.
5. **IN**, with D1 as the correction of the body.

**ADV-55, told as clearly as today? Yes, plain and highlighted.**
- *Plain:* the unavailable row reads at once as an all-grey row among rows with a blue word and a bright label (`V-list-nofile`, `V-list-file-unavailable`, both sizes and themes). Label against label 2.61 to 2.41. The word falls from 2.61 to 1.52 in lightness but gains blue against grey. The shortcut against the mark falls from 2.42 to 1.27, and there the text itself differs. The mark "not available" is easier to read, 5.01 to 6.07.
- *Highlighted* (`V-selection-arrow` against `V-list-file-arrow`): fill against fill 1.76 to 1.62, text against text 2.61 to 2.47. The dimmed blue row is still plainly another blue. Its text is 3.53 (base 3.61) and is held to no floor (ADV-48 item 3).

**ADV-53:** the selected option's text is 5.37, unchanged, over its floor.

**The counting line that no view shows:** from the rules nothing suggests that it looks wrong. It is a plain line with its padding kept, 7.73 on the list, and no state rule reaches it. The field-name note is likewise in no picture; it is full ink, 14.62.

**ADV-54:** walkthrough row U9 is not touched; only `look.css` changes.

## The captures

- **How I read them.** I looked at every distinct picture of both head sets myself, on sheets at about native scale, one by one: 206 files with 142 distinct contents, and 46 files with 19. Files with equal pixels were established by hash, not opened twice.
- **The base.** I read it beside the head for all 32 views at 1366 in the light theme, and for the option lists, splitters, Export and close-ups. I did not open every base window at 1280 or in the dark theme.
- **Per item.** Item 1: each picture shows the closed frame. Item 2: panels, bars, dividers and the map's focus frame show as said. Item 3: list, note and refusal show as said.
- **Nothing that was there can no longer be made out.** The hint that runs under the Layers button is the same at the base.
- **Boxes, my own recount.** 146 pairs of views, 2,350 filled entries: 0 moved, 0 one-sided. In the state files the map, status bar and strip are equal in all 276 entries; those files hold boxes for the light theme only.
- **`C-light-focus-switch`, 3 pixels:** nothing in the series can reach it. Between the two versions only the two Export focus rules changed, and Export is not in that picture. One colour step on the switch's rounded corner is rasterising.
- `V-fields` stands at another map zoom in light than in dark. The base windows differ between the themes over the map as well, so it is not from the series.

## The batch

- **Lines:** every line belongs to an item. 102 added, 3 removed, 1 file, 3 items: inside the bounds. The first commit is empty. Each of the three diffs equals its delivered patch.
- **Pull requests 474, 469, 477, 493:** all open; none touches `look.css`. 469 and 477 add to styles.css the `.hover-readout-several` and `.pick-list` families, and 477 also `.click-answer-group` and `.click-answer-button`. No selector of this batch beats any of them. Text that 477 puts in the status bar would inherit the muted colour, 8.14.
- **The human's three rules** against the body: kept. Opening a tool moves no map, what is on the map and in what scope stays readable, and a refused filter keeps its draft and its reason.
- **Posture:** (a) docs/09: changes nothing. (b) admission to the data plane: changes nothing. (c) what the page may call: changes nothing. One style sheet, no `url()`, no request.
- **Checks I ran at the head:** `verify-cites` exit 0; `verify-quotes` exit 0; `git diff --check` exit 0.
- **Commits:** 4 of 4 carry one sign-off line and one AI-agent line.
- **CI at the head, all ended in success:** "Product CI — shell" and "Ported notices" (each for the push and the pull request), "Exposure scan", "DCO sign-off".

## What I did not check

- No build, test, app or hold.
- Windows contrast themes: shadows and gradient lines are dropped there, so Export's inside row, the splitter's rest line and the hover ring would not show as here. No other zoom or scale factor. No macOS or Linux.
- In no picture, answered from the rules: the Table tab, the coordinate form, the counting line, the field-name note in an option, a focused splitter beside the light strip.
- Batch 1's gate was not read again except where this batch changes it.
- The tree is unchanged and nothing of mine runs. My working files are in D:/wt-data/look2-gate-1227/g.

REPORT PATH: state/consults/gates/2026-12-27-light-lane-the-second-look-batch-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
