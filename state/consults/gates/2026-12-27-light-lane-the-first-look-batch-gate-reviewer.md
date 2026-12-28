VERDICT: PASS WITH NOTES — the first look batch of the light lane at 3c88967c4, reviewer: items IN 2 of 2, OUT none; series equal to the delivery yes; elements changed that no item names 3; pairs under a floor 0; captures read 114; boxes that moved 0; lines 114 in 2 files; posture (a) nothing (b) nothing (c) nothing.

Reviewed: cut/the-shell-page-dark-and-its-controls @ 3c88967c40630258980e1a6bcf9d10dfc4438d08, base 409388b02.
- "Pairs under a floor 0" leaves out the one ruled exception, the class words of the Export summary (3.36 to 1).
- "3" counts kinds of element. All follow from item 1's ruled `color-scheme` and `accent-color`; see item 1, answer 2.

**Correctness: none. Evidence: none. Documentation: one (D1).**

**D1, Documentation, to fix before the merge.** The `look.css` comment above `.publish-disclosure:focus-visible` says "Only one pixel may remain below Export at the Inspector's scroll edge." In the known Tab case at 1280 x 800, no whole pixel remains: the button ends at 752.08 and its area at 752.
- Replacement for that sentence: "One pixel, or none, may remain below Export at the Inspector's scroll edge."
- Clause check: "one pixel" holds at the two lowest positions (719.08 of 720; 751.08 of 752). "Or none" holds in the Tab case.
- This is a comment, not the human's wording, and needs no re-gate. The series is to be applied unchanged, so whether it goes in here or with the next batch's first item, which rewrites this rule, is for you and the advisor.

## Item 1. The dark page and the shared values (f5f19f59c): IN

1. **Kind.** Kind 7, none of the ten. Entry 9, clause by clause:
   - Hides, shows, reorders or covers: nothing.
   - Size of the map or of a clickable area: unchanged (0 of 276 boxes).
   - Colour that tells one state from another: the checked switch keeps `Highlight` and `HighlightText`. For light Windows that blue goes from rgb(0,120,215) to rgb(25,103,210), today's dark-Windows value. It still tells On from off.
   - The map's own drawing and the published page: not touched.
2. **Behaviour and cascade.** None changed. `html:root` outranks the `:root` of `styles.css`. The import stands directly before `./styles.css`, the only place either sheet is imported. Kinds of element whose look changes and that no item names, mainly for light Windows:
   - the ground behind the transparent map canvas, white to #111419, so the translucent feature fill reads darker, as it does on dark Windows today;
   - radios, ranges and the native colour input;
   - surfaces on system colours: `.command-list`, `.command-note`, the selected `.command-option`, `.table-grid-head`.
3. **Words.** No string, element, class, id, role or aria attribute changed.
4. **Values.** As ruled: page, ink, accent, thumb, no `scrollbar-width`. By my own script:
   - Page text is 16.27 to 1. My figures agree with `DELIVERY.md`.
   - Class words are 3.36 on the page (3.41 on dark Windows at base), so the body's "about 3.4 to 1" is true.
   - The first comment is true: `.attention-strip` and the status items do choose by `prefers-color-scheme`.
5. **IN.** It leans on nothing. Merged alone it would leave native dark controls, which is sound.

## Item 2. Buttons, fields and keyboard focus (3c88967c4): IN, leans on item 1

It uses item 1's file, import, `--look-ink` and `--look-accent`.

1. **Kind.** Kind 7, none of the ten; entry 9 as above. States one by one:
   - **Pressed** (`.tool-switch-button`, `.tool-switch-mode`, `.feature-pin`): weight 600 and the `currentColor` underline from `styles.css` win; underline 14.77. Hover and active skip pressed controls.
   - **Pressed `.top-bar-toggle`:** weight 600 only, exactly as at the base.
   - **Selected tab:** the underline of `styles.css` wins. Face, edge, hover and active of `look.css` do not reach tabs or disclosures; only the focus ring does.
   - **Checked `.clause-switch`:** `styles.css` wins; its text 5.37, its blue on the page 3.44.
   - **Active and hover:** `look.css`; text 12.52 and 14.05. Rest, hover, down and focus are four distinct pictures.
   - **Disabled button:** `look.css`; text 4.69, edge 1.61 at most (no floor). Plainly dimmer than a usable one.
   - **`aria-disabled` switch and Remove:** opacity 0.5 from `styles.css`, unchanged. Pending controls of an off card were not judged, by the ruling.
2. **Behaviour and cascade.** None changed. Every selector is inside `:where()`, so any rule of `styles.css` wins and only the browser's own rules are beaten.
   - The author border and background turn off native drawing of buttons and selects; the select keeps its arrow in the pictures.
   - `.region-map` and `.table-grid-cell` keep their own `currentColor` focus outline.
   - The ring also reaches `<summary>` and the splitters. That is "keyboard focus", so I count it as named.
   - Fields now have 5px corners. By reading, not by test: a pointer in the last few pixels outside the curve no longer meets the field. It follows from the ruled radius.
   - The disabled-field rule reaches no element today, since no text field, textarea or select in the shell is ever `disabled`.
3. **Words.** None changed.
4. **Values.** As ruled.
   - Button text 14.77, field text 16.01, placeholder 8.47.
   - Field edge 3.41 on the page and 3.35 on the field; button edge on its face 3.09.
   - Focus ring 10.27 on the page, 9.32 on a face, 10.11 on a field, 3.02 against the control's edge.
   - Comments read clause by clause; all true but D1.
5. **IN.**

## The captures

I read all 114 one by one: 56 at base and 58 at head, both window sizes and both themes, for both items.

- **Whole windows (48).** The page is dark in both themes. Head light and head dark differ only in the strips and status items, which follow the system as ruled; both are readable on the dark page. The refusal text, marked feature, On against off card, and pressed tools can all be told.
- **Keyboard focus at head.** Seen on button, text field, select, tab, disclosure, switch and Dismiss, in both themes. At base under dark, the ring was close to invisible on field, tab and Export, so this is a gain.
- **Export's frame.**
  - `position: relative` moves nothing; it only anchors `::after`.
  - The frame reaches 3px left, right and above, and 1px below. It covers a short piece of the divider above while focused, and no letter.
  - `pointer-events: none`, so a pointer cannot meet it.
- **Export at its lowest** (`export-low`, four at head). By pixel rows the frame is whole at both sizes and in both themes: upper line 2px, both sides, lower line 1px.
- **The two `export-by-tab` pictures.** At 1366 x 768 the frame is whole. At 1280 x 800 the upper line and both sides are painted and there is no lower row. That is the known case as the body words it, and I find nothing otherwise: focus is plain on three sides. It does not hold the batch.
- **The boxes comparison.** Its first three lines hold against my own count: 12 of 12 file pairs, 276 keys, 0 in one side alone, 0 moved or resized, map size unequal 0. The set is whole.
- **Weaker than at base, no floor applies, for the writer:**
  - The scrollbar thumb of the attention strip under the dark theme (S6) is 1.74 to 1 on the dark-red strip. It can still be made out. The colour is ruled; the strip's piece is the place to settle it.
  - The edge of Dismiss on the dark strip is 2.84, but its face and label (14.77) carry it.
- **Already so at base:** the hint text overlaps the Layers toggle, worst at 1280 x 800.
- **In no picture:** an open select list, the command list and note, the Table tab, the coordinate system form with its textarea, radios, focus on `<summary>` or a splitter, and hover or down on Dismiss. The ruling asks for none of these. The system-colour surfaces above are worth one picture in a later batch.

## Once for the batch

- **Lines and bounds.** Every changed line belongs to an item: 18 lines in 2 files, then 96 in 1. Nothing removed. Two items, 114 lines and 2 files are within the bounds. `git diff --check` is clean.
- **Series.** Each commit's diff equals its patch byte for byte. The first commit is empty and holds the list.
- **Other pull requests.** 474, 469, 477 and 493 are open; none changes `look.css` or `bootstrap.tsx`. 469 and 477 change `styles.css`, which this batch does not touch.
- **The human's three rules**, against the body:
  - *Records:* kept. No scope sentence or count is hidden, cut, reworded or dimmed below today.
  - *Scrolling:* kept. No handler changes, selects stay native, no scrollbar width is set.
  - *Map:* kept. No size, padding or border width changes, and the map is equal in every pair that shows it.
- **Posture.** (a) docs/09: changes nothing. (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. (c) What the page may call: changes nothing. The diff is one style sheet and one import: no request, permission, command or address.
- **Pull request body.** Every sentence was read as a claim and holds, "no product file differs between that main and this branch's base" included: only `governance/`, `site/` and `state/` differ. "Filed on main" comes true later and is no finding. *Suggestion only:* one sentence that under light Windows the ground behind the map turns dark too, so its features read darker.
- **Checks.** `verify-cites`: PASS, no FAIL line. `verify-quotes`: PASS, no FAIL line. I read those lines in my own logs. The exit codes went to a background output file that is off limits, so I give 0 for each from the scripts' code, which prints PASS only on the path that sets no failing code.
- **Commits, by count alone.** One sign-off line on each of the three. One AI-agent line on each of the two item commits, and on the empty one.
- **CI at the full head.** Completed with success: "Product CI — shell" and "Ported notices" (pull request and push), "DCO sign-off", "Exposure scan". The pull request is a draft at that head.

## What I did not check

- No build, test run or app start. Behaviour is read from code and captures.
- Whether today's app also loses Export's lower side in the Tab case. By the ruling, nobody builds the base for it.
- macOS and Linux, forced-colours mode, and other zoom levels.
- The surfaces listed under "In no picture", beyond their rules.
- I changed nothing in the worktree. Head and a clean tree were confirmed at the end.

REPORT PATH: state/consults/gates/2026-12-27-light-lane-the-first-look-batch-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
