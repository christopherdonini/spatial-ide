THE STUDY AGAINST THE REFERENCE at eed70f6ab: 28 differences, 12 look alone, 9 need a decision, 7 out of the pass; 12 pieces, 10 of them of the light lane; first piece clear of 469 and 477: The dark scheme and its values.

By reading only. (S) marks what I only suspect. Contrast ratios are computed by hand from the hex values, not measured. "The lead" is the platform study of 2026-12-18. Its section 1 (what the shell has) and section 2 (the reference's values) hold at this commit, except where listed here.

**Where the lead is wrong or out of date**
- **It says a CSS-only change cannot touch the map. It cannot remount it, but it can resize it.** The attention strip is an `auto` grid row above the map (`.app`, `grid-template-rows`). Any change of type, padding or button height inside the strip changes the map's height while a condition stands.
- **It misses a status bar pin.** In `e2e/selection.mjs`, E-STATUS-HEIGHT needs the ended-selection notice on a second line in an 880 px window (its G1). Narrower status text can put it on the first line, and the step then ends INCONCLUSIVE, never a pass.
- **It misses a tab-row limit.** `.table-tab` takes `--activity-h` less 2.5rem, so a tab row above 40 px overflows Activity. The reference's row is 41 px.
- **It counts the area behind the map as look alone.** I do not: the canvas is transparent there, so that colour shows through every translucent fill.
- **It finds no red in the reference.** There is one faint one, `.removePass` (`#d4b1ab`). There is still no refusal look.
- **Out of date:** `styles.css` has gained `.file-name-note` and `.describe-summary-file-names`.

## 1. What differs

| # | Region | Shell | Reference | Closing it |
|---|---|---|---|---|
| 1 | Colour scheme | follows the OS (`light dark`) | dark only | decision H1 |
| 2 | Surfaces, dividers | none; grey at 0.3 | five dark surfaces, one divider | look |
| 3 | Typeface | `system-ui` | Inter, embedded | decision (N1) |
| 4 | Text size | 16 px where unset, else 11 to 14 | 13 px base | decision A4 |
| 5 | Buttons, fields: colour, edge, hover, focus, disabled | webview defaults | one family | look |
| 6 | Buttons, fields: size | webview defaults | 30 to 33 px | decision A4 |
| 7 | Top bar: surface, pressed look | plain; weight and underline | bar surface; tinted pressed look | look |
| 8 | Heights: top bar, status bar, tab row, table row | 40, 48, about 35 (S), 24 | 52, 29, 41, about 28 | decision A4 |
| 9 | Top bar contents | title, bar, tools, toggles | rail, undo, save dot, Export | out |
| 10 | Command list | system colours | floating palette | look |
| 11 | Command contents | one line per entry | two-line hits, scopes, key hint | out |
| 12 | Layers contents | about 30 classes with no rule; Save project and the recovery offer have no inset | padded rows and forms | look |
| 13 | Spinner while a file opens | element present, draws nothing | none | decision A5 |
| 14 | Layers features | one row | eye, thumbnail, search, legend, right dock, pin | out |
| 15 | Tabs, headings | underline in text colour | muted, accent line | look |
| 16 | Inspector contents | plain lists and forms | cards, key and value rows, scope line | look |
| 17 | Behind the map | page colour | `#252b32` | decision H1 |
| 18 | Hover readout | black at 70 % | dark tip with edge | look |
| 19 | Over the map | readout only | zoom, north, scale, hint, map tabs, compare | out |
| 20 | Attention, refusals, status items | pink or dark red | none | decision H2 |
| 21 | Status bar surface | none | `#161a20` | look |
| 22 | Status contents | sentences | coordinates, CRS, buttons | out |
| 23 | Table chrome | grey grid, `Canvas` head | tinted head, row lines | look |
| 24 | Table features | scope only | checkboxes, text filter | out |
| 25 | Console, Problems, Jobs, Notices | grey cards | nearest: `.querytag`, `pre` | look |
| 26 | Dialogs, toasts | none | both | out |
| 27 | Icons | none | throughout | decision (N2) |
| 28 | Empty text, scrollbars, splitters | dimmed text, defaults, grey bars | muted text, tinted scrollbar, none | look |

## 2. The decisions that stand open

**The human's**
- **H1. Dark only, the area behind the map included? Recommended: yes.** The reference has no light look, and two looks would double every capture. Three things to tell the human:
  - a user whose Windows is light loses the light window;
  - the default outline of features is black, and shows less on a dark ground;
  - an exported map still follows the OS.
  Walkthrough row U9 asks for both themes and needs new words. **All pieces wait for it.**
- **H2. The colours of refusals, warnings and plain status.** The reference gives no refusal colour. The human has asked twice: the banner "gets better colours" (`O-07-WALKTHROUGH-2026-10-05.md`), and "maybe yellow might be a better color?" for the status item (walkthrough result K3). Recommended:

| Use | Ground | Text | Edge |
|---|---|---|---|
| Refusal | `#3b1f22` | `#f7dedb` | `#d9736b` |
| Warning (incomplete, limit reached) | `#33291a` | `#f5bd75` | none |
| "Showing all features in view" | none | muted | none |

  **Only piece 11 waits.**

**The advisor's**
- **A1. The lane bars any path of a piece in work, and `styles.css` is a path of both 469 and 477.** Recommended: pieces 1 and 2 go into a new file, `src/look.css`, loaded before `styles.css`; pieces 3 to 12 wait until both have merged. The split is sound in itself: values and element defaults first, so every class rule wins over them. ADV-2026-12-17-39 item 6 holds the build until shell pieces in work at the tag have merged. If 469 or 477 is one, pieces 1 and 2 need the advisor's word too.
- **A2. Two readings of the standing form's "never" 9.** **Pieces 2 to 10 wait for it.** Recommended:
  - "Clickable area" means the size of a control's box. Kind 7 allows spacing, so a control may move inside its panel.
  - A pressed, selected or checked look may take the reference's tint if every cue of today stays (weight, underline, inset line). The tint alone is 1.4 to 1 against the panel. Refusal, warning and status colours stay out of the lane.
- **A3. A contrast floor.** Neither the constitution nor the reference names one. Recommended: 4.5 to 1 for text, 3 to 1 for a field's edge and any mark of state. The reference's field edge `#39414e` is 1.6 to 1 on its panel; `#606b79` gives 3.1. **Piece 2 waits.**
- **A4. Sizes.** Recommended: the four heights of row 8 stay. Each is a declared constant or bound to one, a change moves the map or cuts long status sentences, and the pass is about look. Text and control sizes go in one piece with its own form. **Piece 12 waits.**
- **A5. The missing spinner.** Giving it its twin's look (`.scan-liveness-spinner`) shows something not shown today. Recommended: allow it, inside piece 8. **Only that line waits.**

**Needs nobody, if taken as recommended**
- **N1.** Keep `system-ui`. On Windows it is Segoe UI (S), the reference's own second choice. Bundling Inter meets plan section 2 rule 4 and a licence text.
- **N2.** No icons in this pass. They need TSX, and I found no source or licence stated beside the drawn paths.

## 3. The pieces, in order

**Common to every piece; part of each brief**
- No string, element, class name, `id`, `role` or `aria-` attribute changes. The only TSX is one import line in piece 1 and one class in piece 11.
- **The map's size.** In `.attention-strip`, `.canvas-refusal`, `.canvas-session-ended`, `.attention-others`, `.status-bar` and its items, no change to font size, family, weight, line height, padding, margin or border width. No change to `grid-template-*`, `--top-bar-h`, `--status-h`, `--attention-max-h` or `layoutConstants.ts`. Pins: SB1 and SB2 (`StudioLayout.test.tsx`), E-FIT and E-FLOOR (`e2e/layout.mjs`), E-STATUS-HEIGHT (`e2e/selection.mjs`).
- **Clickable areas.** Every button, field, tab, splitter, `summary` and label keeps its width and height (pieces 1 to 11). No unit test sees this: the tester measures boxes before and after.
- **Anchors kept byte for byte.** `.top-bar {` followed by `grid-area: top;`; `.command-note {` followed by `position: fixed;`; `height: var(--status-h)` in `.status-bar`. Comments in `e2e/command-bar.mjs` and `e2e/selection.mjs` name them.
- **Not allowed on a region, the top bar or the map:** `transform`, `filter`, `backdrop-filter`, `opacity`, `isolation`, `contain`, `will-change`, `z-index`. No transitions.
- Every `max-height` with `overflow-y: auto` stays.
- **The human's three rules,** unless a piece says otherwise:
  - *Which records:* not touched; no scope sentence is hidden, cut or dimmed below today.
  - *Scrolling:* not touched; no control is replaced and no handler changes.
  - *Opening a tool never moves the map:* kept by the map-size rule above; the tester gives the map's width and height in both captures.
- **Captures,** at 1366 × 768 and 1280 × 800, beside the reference:
  - **Empty:** just started, no file.
  - **Data:** `100k-happy-path.parquet` open, one filter card on and one off, one feature inspected and selected.
  - **Error:** a refused open in Layers, and a session-ended strip.
- A value is added to `look.css` by the first piece that uses it, named `--look-<role>`, from the lead's section 2.

**1. The dark scheme and its values**
- *Does:* makes the window dark for everyone and opens the one place for shared values.
- *Files:* new `frontends/shell/src/look.css` with the two licence lines; `frontends/shell/src/bootstrap.tsx`, one import before `./styles.css`. About 45 lines.
- *Covers:* one `html:root` rule. It outranks the `:root` of `styles.css`, so that file is not edited. It sets `color-scheme: dark`, page `#111419`, ink `#edf1f6`, `accent-color: #94c5ff` and `scrollbar-color` with thumb `#424b58`. Not `scrollbar-width`: it changes widths.
- *Must not change:* the strip's and status items' own colours, which still follow the OS until piece 11. e2e pixel checks read the canvas buffer, not the page.
- *Captures:* all three states, with the OS theme emulated light and then dark. Add the Export summary: `.publish-class-words` drops to about 3 to 1 on dark, as dark-OS users have it today; piece 7 repairs it.
- *Lane:* one item.

**2. Buttons and fields**
- *Does:* gives every plain button and field the reference's colours, edge, hover, focus ring and disabled look, at today's size.
- *Files:* `look.css`. About 75 lines.
- *Covers:* `:where(button)`, its `:hover`, `:active` and `:disabled`; `:where(input[type="text"], textarea, select)`; `:where(:focus-visible)`. `:where()` has no weight, so tabs, disclosures, section headings and 469's list keep their own rules. Range, colour, radio and checkbox inputs are left alone.
- *Must not change:* box sizes. Keep the default border widths (2 px on buttons and text fields, 1 px on `select` (S)), padding and font; change only style, colour and radius. Setting `color` on `button` removes the browser's grey for disabled ones, so the disabled rule is not optional. Hover skips `:disabled` and `[aria-disabled="true"]`.
- *Rule on scrolling:* a `select` stays native.
- *Captures:* all three states, plus hover, keyboard focus, a disabled Apply, and the strip with Dismiss.
- *Lane:* one item; same batch as piece 1.

**3. The frame's surfaces and lines**
- *Does:* gives bars and panels their surfaces, one divider colour and quieter splitters.
- *Files:* `styles.css`, `look.css`. About 60 lines.
- *Covers:* `.top-bar`, `.region-layers`, `.region-inspector`, `.region-activity`, `.status-bar` (ground, text and line colour only), `.splitter` with hover and focus, `.region-map:focus-visible`.
- *Must not change:* the splitters' 6 px (`SPLITTER_PX`; RESIZEQ and BURST in `e2e/layout.mjs`) and cursors; a splitter's focus stays visible.
- *Captures:* all three states, with every region open and with each closed in turn.
- *Lane:* one item.

**4. Tabs, headings and the top bar's controls**
- *Does:* muted unselected tabs, an accent line on the selected one, quiet headings, one pressed look.
- *Files:* `styles.css`, `look.css`. About 90 lines.
- *Covers:* `.app-header`, `.top-bar-toggle`, `.tool-switch-button`, `.tool-switch-mode`, `.tool-switch-hints`, `.region-heading`, `.tablist`, `.tablist [role="tab"]`, `.inspector-section`, `.section-heading`, `.inspector-empty`, `.style-disclosure`, `.publish-disclosure`, `.console-disclosure`, `.notices-disclosure`.
- *Must not change:* weight 600 and the 2 px line of pressed and selected; the tab row's height; the tool switch's two rows inside 40 px. Pins: `StudioLayout.words.test.tsx`; R4 in `App.layout.test.tsx`.
- *Rule on tools:* touched, since Select shows its modes here. Kept: the bar is a fixed row.
- *Captures:* Navigate, then Select with its modes, each tab selected, keyboard focus on a tab.
- *Lane:* one item.

**5. The command list**
- *Does:* gives the list and its note the reference's floating look.
- *Files:* `styles.css`, `look.css`. About 45 lines.
- *Covers:* `.command-list`, `.command-note`, `.command-option` with `[aria-selected="true"]` and `[aria-disabled="true"]`, the `.command-option-*` and `.command-field-*` rules, `.command-result`.
- *Must not change:* `position: fixed`, `top`, `z-index`, option padding, `COMMAND_LIST_MAX_HEIGHT_PX`. The ground stays opaque. Pins: E-SEARCH (`e2e/command-bar.mjs`), `App.command.test.tsx`. The list is temporary, so plan rule 11 is not touched.
- *Captures:* list open empty and with data, an unavailable command, the field list, a refused `/filter`.
- *Lane:* one item.

**6. Inspector: Source, Filter and Feature**
- *Does:* gives lists, cards and small text the reference's form look.
- *Files:* `styles.css`, `look.css`. About 110 lines.
- *Covers:* `.describe-summary*`, `.file-name-note`, `.filter-panel`, `.filter-active`, `.filter-not-applied`, `.scan-liveness*`, `.clause-*`, `.feature-*` except `.feature-notice`.
- *Must not change:* a card that is off stays dimmed; the switch's on state stays clear once `Highlight` goes; `.feature-pin` keeps weight and line. Pins: `FeatureTab.test.tsx`, `e2e/filter-panel.mjs`, `e2e/selection.mjs`, `e2e/attributes.mjs`.
- *Rule on records:* touched, `.feature-scope`. Kept: whole, and at least as strong as today.
- *Captures:* cards on, off and pending, a refused filter, a pinned feature, nothing inspected.
- *Lane:* one item.

**7. Inspector: Style and Export**
- *Does:* the same for these two, and gives the Export button the one filled look.
- *Files:* `styles.css`, `look.css`. About 110 lines.
- *Covers:* `.style-panel`, `.style-controls`, `.style-document`, `.style-colour-*`, `.style-legend*`, `.publish-*` except `.publish-notice`. `.publish-class-words` takes `#f5bd75`: it is always shown with the summary and marks no state.
- *Must not change:* the swatch's fill, which `e2e/colour.mjs` compares with the map; the caps of `.style-controls` and `.publish-controls`. Add no height inside those two, or the Export button leaves view. A disabled Export must not look filled. Pins: `StylePanel.test.tsx`, `Legend.test.tsx`, `PublishPanel.test.ts`, `e2e/publish.mjs`.
- *Rule on records:* touched, `.publish-row-scope`, `.publish-selection-sentence`, `.publish-filter-scope-sentence`. Kept: colours only.
- *Captures:* Export closed, open, running, done and refused; Style with a legend.
- *Lane:* one item.

**8. Layers**
- *Does:* gives the panel's unstyled blocks an inset, spacing and the card look.
- *Files:* `styles.css`, `look.css`. About 120 lines.
- *Covers:* `.admission-panel`, `.admission-open-*`, `.admission-declare-identity*`, `.admission-reopen-*`, `.admission-row-position*`, `.admission-carried-option`, `.crs-assertion-*`, `.identity-declaration-*`, `.save-project`, `.recovery-*`, `.open-during-export-*`, `.late-cancel-*`, `.layers-row*`. Not `.admission-refusal*`.
- *Must not change:* the CRS definition stays whole behind its scroll (ADR-026). Pins: R5 and R8 (`App.layout.test.tsx`), `RecoveryOffer.test.tsx`, `e2e/admission-remediation.mjs`, `e2e/reopen.mjs`, `e2e/recover.mjs`, `e2e/second-open.mjs`.
- *Captures:* a recovery offer, a missing CRS, a missing identity, a reopen question, an open in flight; at widths 200 and 260.
- *Lane:* one item; if it passes 150 lines, `.recovery-*` and the two export blocks become a second.

**9. Activity**
- *Does:* gives the table its head and row lines, and the four lists the card and code look.
- *Files:* `styles.css`, `look.css`. About 110 lines.
- *Covers:* `.table-*`, `.console-*`, `.notices-body`, `.notices-text`, `.problems-tab`, `.problem-row-top`, `.problems-empty`, `.problems-not-kept`, `.condition-occurrences`, `.jobs-*`. Not `.console-disclosure`, `.notices-disclosure` or `.console-entry-unclassified`.
- *Must not change:* `line-height: 24px` on `.table-grid-cell` (`TABLE_ROW_HEIGHT_PX`; `ROW_PX` in `e2e/table.mjs`); the head stays opaque, since rows pass under it; column widths; the height of `.table-tab`. Pins: `TableGrid.test.tsx`, `e2e/table.mjs`, `e2e/console.mjs`, `e2e/jobs.mjs`.
- *Captures:* each tab empty and filled; the table scrolled both ways with a focused cell; a refusal in the Console.
- *Lane:* one item.

**10. Behind and over the map**
- *Does:* the area behind the map takes `#252b32`; the readout and 469's list take the tip look where they stand.
- *Files:* `styles.css`, `look.css`; nothing under `canvas/`. About 35 lines.
- *Covers:* `.region-map` (ground only), `.hover-readout`, `.hover-readout-confirming-marker`, and as merged `.hover-readout-several` and `.pick-list*`.
- *Must not change:* `pointer-events: none`, positions, the cursor; the marker stays dimmer than the id and in italics. Pins: `HoverReadoutView.test.tsx`, A9' in `e2e/regression.mjs`. The exported page is not touched.
- *Captures:* the default style, a colour-by with a legend, a selected and an inspected feature, an unconfirmed id, the list open.
- *Lane:* one item, once H1 has named this area.

**11. Refusals, warnings and status**
- *Does:* gives the three kinds H2's colours, and tells "Showing all features in view" from a ceiling.
- *Files:* `styles.css`, `look.css`, `App.tsx` (one class on the residency item; today one class serves every kind), its unit test, `MANUAL-WALKTHROUGH.md`. About 110 lines.
- *Covers:* the four `--attention-*` and `--status-item-*` values and their `prefers-color-scheme` block, `.canvas-refusal`, `.residency-status`, `.scan-incomplete`, `.selection-ended`, `.attributes-not-held`, `.feature-notice`, `.publish-notice`, `.admission-refusal*`, `.error-banner`, `.origin-mismatch-state`, `.console-entry-unclassified`.
- *Must not change:* boxes and text; refusals stay red-edged, as walkthrough rows say; the mismatch state stays above the error banner.
- *Captures:* each condition, one and several at once; each residency kind.
- *Lane:* its own form. It changes colours that tell states apart, and touches TSX.

**12. Text and control sizes**
- *Does:* 13 px text in Layers, Inspector and Activity, and 30 px buttons and fields there.
- *Files:* `styles.css`, `look.css`. About 120 lines.
- *Covers:* a base size on the three `.region-*` panels, not on `.app`; control heights inside them.
- *Must not change:* the top bar, tab rows, strip, status bar and table rows. Under the caps of `.style-controls` and `.publish-controls`, taller controls must not push a button and its scope sentence apart.
- *Rule on records:* touched for that reason. Kept: the tester captures sentence and button in one view.
- *Captures:* all states above, and every e2e suite once.
- *Lane:* its own form. It changes clickable areas.

## 4. Collisions with 469 and 477

| Piece | Shares a part? | Shares a path? |
|---|---|---|
| 1, 2 | no | no |
| 3 | 477: the status bar | yes |
| 4, 5, 7, 8, 9 | no | yes, `styles.css` |
| 6 | 477 perhaps: it changes files under `feature/` | yes |
| 10 | both: readout and list | yes |
| 11 | 477: the status bar; both: `App.tsx` | yes |
| 12 | no | yes |

- **The first clear piece is piece 1.** It is small, and useful alone: the window is dark at once. Piece 2 is next. 477's `.click-answer-button` will take piece 2's look without any edit.
- The two diffs carry the same list block, so whichever merges second already takes it in. Style nothing there before both are in.
- If A1 is refused, no piece is clear. Piece 5 then costs least to take in again: about 45 lines, far from both insertions.

## 5. What a look-only change can break unseen

No test reads a computed style, and the unit runner does no layout. So:

| Risk | What to look at |
|---|---|
| **The map resized** by a taller or shorter strip | Tester: map size with a condition standing, not only without |
| **Disabled looks live** after `color` is set on `button` | Tester: Apply, Export and Clear selection, disabled |
| **Contrast,** above all where `opacity` sits on muted text | Reviewer: computes each pair a piece makes, opacity included |
| **State by tint alone** | Reviewer: every pressed, selected and checked rule keeps a second cue. Tester: one capture with Windows contrast themes, which drop box shadows |
| **Hidden overflow:** text cut in the top bar or under a cap | Tester: 1280 × 800 with Select active; narrow panels; Export button in view |
| **Stacking:** a region with `opacity`, `filter` or `z-index` covers the command list or lets the map's list pass over a panel | Reviewer: searches for the barred properties. Tester: command list open over the map |
| **An element rule that lands everywhere** | Reviewer: every element rule sits in `:where()`. Tester: tabs, disclosures and 469's list unchanged by piece 2 |
| **A see-through sticky head** | Tester: table scrolled |
| **A lost focus ring,** cut by a clipping parent | Tester: one Tab walk through the window |
| **A document made untrue** | Reviewer: searches the walkthrough for colour words at each piece |

## 6. What I could not judge by reading

- How anything looks, wraps or fits. I opened neither the shell nor the reference.
- The webview's default border, padding and select sizes. Piece 2 rests on them, so its boxes must be measured.
- Whether `scrollbar-color` alone leaves the scrollbar's width as it is.
- How feature colours and the black default outline read on `#252b32`. That is for the human's sitting.
- Whether the human has already answered walkthrough row U9. Its result log on main is blank, and I found no answer elsewhere.
- What 469 and 477 change outside `styles.css`: I had only the two style diffs and your list of files.
- Whether 469 or 477 was in work at the tag (A1).
- macOS and Linux webviews.

REPORT PATH: state/consults/2026-12-27-the-study-against-the-reference-architect.md

No call was refused.

---

*Filed by the custodian as the architect handed it back, whole (22652 bytes, sha256 99462f60db9d71151c21336108d309326825bcac417417fafc78c23a018e508e). It is the study that ADV-2026-12-17-39 item 6 and ADV-2026-12-27-21 item 1 order, and no gate: the pieces are the advisor's to rule, and its two decisions H1 and H2 are the human's. Nothing is built from it before that.*
