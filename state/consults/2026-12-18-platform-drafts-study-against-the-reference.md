**A lead, not gate evidence:** by the human's message of 2026-12-18 (`state/directives/2026-12-18-the-humans-message-four-platform-runs-of-2026-12-18-are-leads-check-run-4-against-known-limitations-and-the-plan.md`) and the advisor's ruling ADV-2026-12-18-31, item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-31-four-platform-runs-are-leads-items-102-and-103-drafted-by-the-architect-the-gate-waits-for-them.md`), the four reports of that day are filed as consults, and no merge, gate or build waits for them; each is a lead.
*Custodian's filing note (2026-12-18): a Claude Platform session's report, filed under that message and that ruling; a reading and not Authority. By ADV-2026-12-18-31 item 3 it is a lead for the finishing pass's study against the reference (`finishing-pass-the-study-against-the-reference`), which comes after the tag; the reading of record is the project's own. It was read for a personal matter before filing (ADV-2026-11-26-07) by a script's screen for the kinds that ruling names and for names, accounts, addresses, paths and figures of the laptop, with every line the screen flagged read; none was a personal matter. Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-18/DRAFT-STUDY-AGAINST-THE-REFERENCE-2026-12-18.md` (31040 bytes, sha256 b9fd9c648d89abda7a5034510acf479be7bf9297cf71ecc63bff7f4cd3e5c625; modified 2026-12-18T15:39:01Z), named in that folder's INDEX.md (as it stood at filing: 3894 bytes, sha256 c639ea7739460c72838980df2799a054a864100050b18002d0d86854495c653d; modified 2026-12-18T16:34:57Z; it also lists a second batch of the same day, runs 5 to 8, not filed here) as run 2: session sesn_01NkG2wJGDpMTZqG885tT8iz, agent spatial-ide-drift-sweeper (claude-fable-5-2, effort high), US$ 4.74 of a US$ 15.00 limit, 709 s active, ended on end_turn.*

---

# Draft: the study against the reference (finishing pass), 2026-12-18 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-fable-5-2, effort high; agent `spatial-ide-drift-sweeper` version 2, system prompt replaced for the session (SYSTEM-OVERRIDE-READ in REQUESTS.md)) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was 45c65d22 when the run started). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_01NkG2wJGDpMTZqG885tT8iz) through the platform API at 2026-12-18T15:12Z at the human's request and fetched the agent's final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$4.74 of a US$15.00 limit, 709 active seconds, 1 agent message(s) of which the last is filed. The request is in `REQUESTS.md` (run 2). The report below the rule: 29959 bytes, sha256 21534ef27c8ed943bf03e6ecbf4e4c1d6fa70b96a52e852043522cc801166e23. It is a reading and a lead, not a gate and not a ruling.

---

Commit checked out: `efa079a6a9a5566a1b7321b197acbb871fe9bf23` (head of main, 2026-12-18). Nothing was built, run, installed or changed outside the sandbox.

# Draft study: the shell on main against the Finder reference

Every citation is at that commit, written `@efa079a`. Short paths:
- `S/` = `frontends/shell/src/`, `E/` = `frontends/shell/e2e/`
- `REF` = `state/drafts/design/Map-Studio-Finder.html`
- `MSG` = the human's message of 2026-12-17 under `state/directives/`; `RUL` = the advisor's ruling ADV-2026-12-17-39 there
- `MPLAN` = `state/directives/SHELL-MIGRATION-PLAN-2026-10-07.md`

Marks: **(C)** confirmed by reading, **(S)** only suspected.

## Summary

**The shell today has no visual system.** (C)
- All styling is one file, `S/styles.css` (1,498 lines), imported once at `S/bootstrap.tsx:10`.
- It holds 26 colour literals in 63 places, 4 font sizes in 59 places, 26 padding values in 59 places, and only four custom properties (`S/styles.css:29-32`).
- No rule exists for `button`, `input`, `select` or `textarea` as elements, so most controls are the webview's defaults.
- Of about 271 class names in product TSX, about 94 have no rule (script count, hyphenated names).
- There are no icons: no `<svg>` or `<img>` in product TSX.
- The frame's sizes are the exception: one place, `S/layout/layoutConstants.ts:11-42`.

**The reference is a consistent dark look, but not a token set.** (C)
- It names 11 variables (`REF:103`, overridden at `REF:112`) and then uses 166 hex literals and 18 font sizes.
- The table in section 2 is therefore my grouping into roles. The architect should confirm it.

**Most of the gap is look only and can be closed in `styles.css` alone**: surfaces, type, buttons, inputs, focus ring, tabs, rows, command list, table chrome. That needs no TSX change, so it cannot remount the map or change tab order.

**Out of the pass, because each is a new behaviour, feature or string:**
- the left tool rail; the pin and floating panels; several maps, Compare, Sheet
- zoom buttons, north arrow and scale over the map
- the layer eye, thumbnails and layer search
- undo and redo; the save dot; an Export button in the top bar
- modal dialogs; toasts
- table checkboxes and table text filter
- coordinates, CRS and selection count in the status bar
- two-line command hits and scope chips
- moving Layers into the right dock

**Six decisions the reference or the rules leave open:**
1. Dark only, or keep following the OS? The shell is `light dark` (`S/styles.css:5`); the reference is dark only (`REF:103`).
2. The typeface. The reference embeds Inter (`REF:102`); bundling it meets rule 4 (`MPLAN:25`).
3. Colours for refusals and the attention strip. The reference has no red or danger style at all.
4. Frame heights: top bar 40 or 52; status bar 48 or 29; table rows 24 or about 28. Each is pinned by constants and tests.
5. Icons: whether to add them, and where the reference's path data comes from.
6. Which existing button in each panel takes the one filled "primary" look.

**Proposal:** nine CSS-only pieces in order, then two that need decisions 4 and 5. Piece 1 puts the shared values in one block.

**Two traps found:** (C)
- Recorded mutations in e2e comments quote exact text of `styles.css` (`E/command-bar.mjs:18-21`, `E/selection.mjs:59`).
- `.top-bar` must never get `transform`, `filter` or `backdrop-filter`, or the command list is clipped (`E/command-bar.mjs:20-21`).

**One defect found on the way:** the open-in-flight spinner in the Layers panel has no rule and draws nothing (`S/admission/AdmissionPanel.tsx:643`). (C)

## 1. The shell today

The frame is `StudioLayout` (`S/layout/StudioLayout.tsx:353-476`): a CSS grid on `.app` (`S/styles.css:24-42`). `App.tsx` fills its slots (`S/App.tsx:2439-2812`). All @efa079a.

| Region | Drawn by | Styles today |
|---|---|---|
| Top bar | `StudioLayout.tsx:356-379`: title (357), `CommandBar` (358), tool switch slot (359; `S/feature/ToolSwitch.tsx:47-90`), three toggles with text like "Layers (Ctrl+B)" (360-378) | `styles.css:57-85`, `281-327`. Height 40 (`layoutConstants.ts:34`). Tool switch is two text rows at 0.7rem inside the bar (`styles.css:287-295`). |
| Layers (left) | `StudioLayout.tsx:381-385`; content `App.tsx:2463-2479`: `AdmissionPanel` (`S/admission/AdmissionPanel.tsx:615`), Save project button (`App.tsx:2468`), `RecoveryOffer` (`S/project/RecoveryOffer.tsx:222`), asks (`S/feature/OpenDuringExportAsk.tsx:39`, `:61`); `LayersRow` (`S/layout/regionParts.tsx:178-189`) | `styles.css:87-144`, `480-538`. Width 260, range 200-480 (`layoutConstants.ts:27`). Recovery offer, Save button and reopen blocks have no rule. |
| Splitters | `regionParts.tsx:99-171` | `styles.css:198-226`; 6 px (`layoutConstants.ts:40`). |
| Attention strip | `StudioLayout.tsx:388-397`; `S/conditions/ConditionView.tsx:60-66` | `styles.css:146-157`, `591-605`; colours from `--attention-*` (`29-32`, `46-49`). Max 128 px (`layoutConstants.ts:38`). |
| Map | `<main>` `StudioLayout.tsx:399-401`; `App.tsx:2514-2651`: canvas (`S/canvas/WorkingCanvas.tsx:2446-2448`) | `styles.css:108-119`, `548-558`. No background set. Minimum 480 x 320 (`layoutConstants.ts:11-12`). |
| Over the map | Only the hover readout (`App.tsx:2649`; `S/canvas/HoverReadoutView.tsx:85-104`) | `styles.css:566-589`: fixed bottom-left, black 70%, monospace 0.8rem. |
| Inspector (right) | `StudioLayout.tsx:404-446`; tabs by `TabList` (`regionParts.tsx:26-70`); section headings with a "▾"/"▸" character (`regionParts.tsx:73-91`) | `styles.css:228-276`. Width 340, range 280-560 (`layoutConstants.ts:29`). |
| Layer tab | Source (`S/admission/DescribeSummary.tsx:28`), Filter (`S/filter/FilterPanel.tsx:106-151`, `S/filter/ClauseCards.tsx:66-102`), Export (`S/publish/PublishPanel.tsx:512-731`) | `styles.css:540-546`, `647-687`, `890-1067`, `1340-1404`. Panels capped at `max-width: 40rem` in 8 places. |
| Style and Feature tabs | `S/style/StylePanel.tsx:239-341`, `S/style/Legend.tsx:21-27`; `S/feature/FeatureTab.tsx:157-194` | `styles.css:766-851`, `329-399`. Colour, range and number inputs and the select have no rule. |
| Activity (bottom) | `StudioLayout.tsx:449-468`; tabs from `S/layout/contributions.ts:42-48`: Console (`S/console/ConsolePanel.tsx:72-203`), Notices (`S/notices/NoticesPanel.tsx:29-46`), Table, Problems (`S/conditions/ProblemsTab.tsx:18-27`), Jobs (`S/jobs/JobsTab.tsx:18-37`) | `styles.css:103-106`, `613-626`, `1105-1242`, `1478-1498`. Height 200, range 120-480 (`layoutConstants.ts:31`). |
| Table | `S/table/TableTab.tsx:100-141`, `S/table/TableGrid.tsx:91-115` (windowed grid, rows placed by inline style) | `styles.css:1407-1475`. Row height 24 in two places: `S/table/tableConstants.ts:16` and `styles.css:1469`. Column width inline (`TableGrid.tsx:15`). |
| Status bar | `StudioLayout.tsx:470-474`; items `App.tsx:2661-2749`, `regionParts.tsx:197-258` | `styles.css:159-196`, `636-643`, `716-725`. Fixed 48 px, wraps, scrolls inside (`layoutConstants.ts:36`). |
| Command bar | `S/command/CommandBar.tsx:199-269`: combobox input, list and notes | `styles.css:1246-1337`. List is `position: fixed` under the bar; its `left` is set from script (`CommandBar.tsx:125`, `232-243`); max height 320 (`S/command/commandConstants.ts:5`). Uses system colours `Canvas` and `Highlight`. |
| Dialogs | None in the page. No `<dialog>` or `role="dialog"` in product code; a test asserts none (`S/App.selection.test.tsx:597`). File pickers are the OS's (`S/skp/dialog.ts:11`, `:27`). Questions are in-flow blocks (`AdmissionPanel.tsx:666-674`, `OpenDuringExportAsk.tsx:39-49`, `PublishPanel.tsx:648-655`). | `styles.css:1031-1046` for the export ask. |
| Buttons and inputs | Plain `<button>`, `<input>`, `<select>` throughout | No element rule. A few per-class paddings (`styles.css:77-81`, `309-314`, `560-564`, `953-956`, `1206-1208`); disclosure buttons made text-like (`772-783`, `896-907`, `1111-1122`, `1134-1145`); two inputs sized (`660-666`, `1251-1256`). |
| Messages and refusals | `S/admission/RefusalBlock.tsx:38-52`; `ConditionView`; `S/ErrorBanner.tsx:31-34`; `S/OriginMismatchState.tsx:62-86` | `styles.css:442-500`, `388-393`, `937-999`, `1238-1242`. Dark red `#4a0f0f` in 5 places. |
| Empty states | Text lines: `StudioLayout.tsx:317`, `FeatureTab.tsx:160`, `ConsolePanel.tsx:95`, `ProblemsTab.tsx:19`, `JobsTab.tsx:31`. The map region is empty before a dataset (`App.tsx:2514`). | `styles.css:271-276`, `383-386`, `1170-1174`, `621-626`, `1494-1498`: 0.85rem, dimmed. |
| Loading states | One spinner (`FilterPanel.tsx:145`, `regionParts.tsx:211`); text lines elsewhere (`TableTab.tsx:126`, `PublishPanel.tsx:676-679`, `RecoveryOffer.tsx:245`) | `styles.css:699-712`. The spinner at `AdmissionPanel.tsx:643` has no rule. |

**The values today, and where they are set** (script count over `S/styles.css` @efa079a; all C)

| Kind | Values | One place or scattered |
|---|---|---|
| Typeface | `system-ui, sans-serif` (`:6`); `ui-monospace, monospace` 15 times; plain `monospace` twice (`:1301`, `:1317`) | Scattered |
| Base size | Not set, so 16 px default. Text with no size rule takes it. | Not set |
| Sizes | 0.85rem x26, 0.8rem x17, 0.75rem x15, 0.7rem x1 (13.6, 12.8, 12, 11.2 px) | Scattered, 59 declarations |
| Weight | 600 only, 21 times | Scattered |
| Colour | 26 literals, 63 uses. Divider `rgba(128,128,128,0.3)` 14 times. Scheme `light dark` (`:5`); one dark block (`:44-51`). | Scattered; 4 custom properties |
| Spacing | 26 padding values (59 declarations), 10 gaps (32), 17 margins (65) | Scattered |
| Radius | 4px x16, 2px x1, 50% x1 | Scattered |
| Row heights | Table 24 px (two places). Other rows have padding, no height. | Scattered |
| Frame sizes | Top 40, status 48, splitter 6, attention max 128, panel widths | One place: `layoutConstants.ts:11-42`, passed as CSS variables (`StudioLayout.tsx:320-330`) |
| Focus | `:focus-visible` on the map region (`:116-119`) and table cells (`:1472-1475`) only | Two places |
| Hover | Splitter only (`:223-226`) | One place |
| Pressed and selected | Weight 600, sometimes an underline (`:83-85`, `:246-249`, `:316-320`, `:378-381`) | Scattered |
| Inline styles | Scale bar width (`regionParts.tsx:255`), command list position, legend swatch (`Legend.tsx:26`), table grid geometry (`TableGrid.tsx:92-106`) | In TSX |
| Map symbol colours | `S/style/document.ts:89-91`, `S/style/styleConstants.ts:13-32` | In TS; data styling, not the shell's chrome |

## 2. The reference's visual system

Read from `REF:102-235` @efa079a. `REF:104` is one very long line holding most base rules; `REF:112` overrides five variables, and the later value is given here. Role names are mine except where a variable is named.

| Kind | Role | Value |
|---|---|---|
| Scheme | | Dark only; no light rules (`REF:103`) |
| Colour | App background `--s0` | `#111419` |
| | Panel surface `--s1` | `#191e25` |
| | Top bar and rail / status bar | `#171b21` / `#161a20` |
| | Behind the map | `#252b32` |
| | Divider `--edge` (21 uses) | `#333a44` |
| | Text `--ink` / secondary `--muted` | `#edf1f6` / `#a8b2c0` |
| | Accent `--accent` / text on accent / accent hover | `#94c5ff` / `#0b203b` / `#bdd7ff` |
| | Selected or pressed `--sel` | `#263950` background with accent text |
| | Input / find box | `#11161d` with border `#39414e` / `#10151b` with border `#3c4652` |
| | Hover / active on buttons | `#ffffff10` / `#ffffff19` |
| | Warning text | `#f5bd75` |
| | Scope or info block (`REF:232`) | `#253342`, 2 px left border `#7fb1e3`, title `#9ecdff` |
| | Card (`.querytag`) | `#1b2633`, border `#3b495b` |
| | Floating: palette / dialog / toast / hover tip | `#191f27` / `#1b2028` / `#161e29` / `#141b23f5`, each with a 1 px lighter border and a shadow |
| | Danger or refusal | None. No red-dominant colour in the file. |
| | Declared but unused | `--s2`, `--s3`, `--weak` |
| Type | Family | Inter, embedded as a variable font 100-900 (`REF:102`), then Segoe UI, sans-serif. Mono: Consolas, monospace. |
| | Base | 13px / 1.45, letter-spacing -0.015em (`REF:103`) |
| | Sizes by role | 10 kicker (uppercase, 650) and chips; 11 status bar; 11.5 small text; 12 controls, table, notes; 12.5 tabs, labels, top bar; 13 body; 15.5 brand; 17 heading (610); 28 metric |
| | Weights | 400 body; 520-570 tabs, labels, table head (540 most common); 600 strong; 610-650 headings, kicker, primary button. The in-between weights need the variable font. |
| Spacing | Steps | No named steps. Gaps cluster at 4, 6, 8 (most used), 10, 12. Panel insets 12-17 px. |
| | Control padding | Button 0 x 9; input 6 x 9; table cell 5 x 10 |
| Radius | | 2 swatch; 4 chip and kbd; 5 input, pre and hover tip; 6 button and row; 7 find box and toast; 8 map HUD; 10 palette; 12 dialog |
| Heights | Bars | Top 52, status 29 (`REF:112`); tab rows 41; pane heading 42 |
| | Rows | Layer row 42 (`--row`); data row 28; palette hit 51; table row about 28 (computed from 12 px text and 5 px padding, not declared) |
| | Controls | Button 30; primary 33; outlined 32; icon button 32 x 32; input 30; find box 33 |
| | Widths | Rail 48; dock 334; left pane up to 310; palette up to 530; dialog up to 480 |
| Borders | | 1 px `--edge` between regions. Selected tab: 2 px accent line inside the bottom edge. Selected row: 2 px accent line inside the left edge. |
| Focus | | One rule for every element: 2 px accent outline, offset -2 px (`REF:104`). Find box open: 1 px ring `#80b7ff` (`REF:166`). |
| Hover | | Buttons lighten and text goes white; `transition: background .12s, color .12s` |
| Disabled | | Opacity 0.35 |
| Buttons | Kinds | Quiet (no border, no fill: the default); primary `.action` (accent fill, 620); outlined `.line` (border `#404855`); icon `.ic` |
| Icons | | Inline SVG, 24 x 24 box, drawn at 13-18 px, stroke 1.7, round ends, no fill, `aria-hidden` (`REF:253`); icon-only buttons carry `title` and `aria-label` (`REF:254-255`) |
| Shadows | | Only on floating things |
| Scrollbars | | Thin; thumb `#424b58` |
| Density | | 13 px text, 30 px controls, 41-42 px rows and tab bars |

## 3. The differences, region by region

Class names pinned by tests are listed in full by the script behind this report (76 test and e2e files reference shell class names). The table names the tests most at risk. All @efa079a.

| Region | What differs | Look only, or out | Touches, and tests that pin |
|---|---|---|---|
| Whole window | Light-or-dark system colours against a fixed dark palette; 16 px base against 13 px; no tokens against 11 variables | **Look only**, after decisions 1 and 2 | `styles.css`. e2e pixel checks read the WebGL buffer (`WorkingCanvas.tsx:2323`), so the page colour should not reach them (S). |
| Top bar | 40 px against 52; plain title; text toggles against icon buttons; two-row text tool switch against a left icon rail | **Look only:** bar surface, pressed look, title weight. **Decision 4:** the height. **Out:** the rail (a new region; tool hints must stay where the tool is chosen, `MPLAN:167-170`); undo and redo; save dot; project name; Export button (a new control); renaming the title or replacing toggle text with icons (changed strings). | `styles.css:57-85`, `281-327`. `S/layout/StudioLayout.words.test.tsx:63` pins the toggle texts; `S/layout/StudioLayout.test.tsx:97` pins tools before toggles; `E/layout.mjs:83`, `:237-240` check fit. |
| Command bar | Default input against a 33 px find box; system-colour list against a palette with radius 10 and shadow | **Look only:** input, list, selected option, slash word in mono. **Out:** search icon and "Ctrl K" hint (new string), two-line hits (new strings), scope chips, pinning, search over layers and features (`MSG:17` says later). | `styles.css:1246-1337`. `E/command-bar.mjs:18-21` quotes `.command-note {` + `position: fixed;` and `.top-bar {` + `grid-area: top;` as mutation anchors; `E/command-bar.mjs:189-191` hit-tests the first option below the bar. `S/App.command.test.tsx` pins the classes. |
| Layers | A panel of forms and one text row against 42 px rows with eye, thumbnail and two-line label, in the right dock | **Look only:** surface, heading, row height and hover, buttons, form spacing, rules for the unstyled blocks. **Out:** eye (`MSG:13-15` makes it a history step), thumbnails, layer search, groups, legend; moving Layers to the right (the arrangement is ruled, `MPLAN:79-84`, `:423`); the pin (`MSG:11`, `RUL:18`). | `styles.css:87-144`, `480-538`. `S/App.layout.test.tsx:447` (R5), `:512` (R8); `S/App.reopen.test.tsx`; `S/App.save.test.tsx`; `E/admission-remediation.mjs`, `E/reopen.mjs`, `E/second-open.mjs`. |
| Tabs (Inspector, Activity) | Underline in text colour and weight 600 against a 41 px row, muted text, accent underline | **Look only.** **Out:** pin and close buttons in the tab row; an Ask tab. | `styles.css:228-249`. Roles and ids unchanged, so `S/App.layout.test.tsx:401` (R4) and `S/layout/StudioLayout.test.tsx:113`, `:372` are untouched. |
| Inspector contents | Text disclosure buttons and `dl` lists against kicker headings, 28 px key and value rows, 30 px inputs | **Look only:** headings, rows, inputs, lifting the 40rem cap, scope sentences in the reference's scope-block look. Replacing the "▾" character with an icon changes the button's text: treat as a changed string unless ruled otherwise. **Out:** colour ramps, linked colours, value readouts that add text. | `styles.css:251-276`, `329-405`, `540-546`, `647-687`, `766-1067`, `1340-1404`. `S/App.layout.test.tsx:362` (R2); `S/style/StylePanel.test.tsx`, `S/publish/PublishPanel.test.ts`, `S/feature/FeatureTab.test.tsx`; `E/style.mjs`, `E/publish.mjs`, `E/colour.mjs`, `E/filter-panel.mjs`. |
| Map frame, over the map | No background; black hover box in a corner. Reference: `#252b32` behind the map, a hover tip at the pointer, zoom buttons, north arrow, scale and hint over the map, a tab row of maps. | **Look only:** background, the readout's colours, radius and type in its place, focus ring. **Out:** everything new over the map (rule 11, `MPLAN:36`; the scale stays in the status bar); a readout that follows the pointer; several maps, Compare, Sheet. | `styles.css:108-119`, `548-589`; no file under `canvas/`. `S/canvas/HoverReadoutView.test.tsx`; `E/regression.mjs:1929-1936` pins the cursor, so leave it. |
| Attention strip, messages, refusals | Pink and dark-red blocks. The reference has no refusal look; nearest are the scope block, amber text and a toast. | **Look only, but decision 3 first.** The banner's colours were an item for the human's sight (`MPLAN:120`; `styles.css:23`). **Out:** toasts (a message that leaves by itself; `MPLAN:247`). | `styles.css:29-51`, `146-157`, `388-393`, `442-500`, `591-643`, `716-725`, `937-999`. Class pins: `S/conditions/ConditionView.test.tsx`, `S/admission/RefusalBlock.test.tsx`, `S/App.conditions.test.tsx`, `E/conditions.mjs`, `E/refusal-contract-baseline.mjs`. `E/layout.mjs:307` reads the strip's height. |
| Status bar | 48 px, two lines, wrapping, tinted pills in monospace against 29 px, one line, 11 px, quiet items | **Look only:** surface, type, item colours. **Decision 4:** the height. It is fixed by its own form and pinned (`S/layout/StudioLayout.test.tsx:214`, `:225`; `E/selection.mjs:59`, `:788`; `E/layout.mjs:308`); the shell's status sentences are long (`S/layout/statusItems.ts:31-34`) and one line would cut them (S). **Out:** coordinates, CRS, selection count, items as buttons. | `styles.css:159-196`, `636-643`, `716-725`. |
| Table | 24 px rows, bordered grid, system-colour head against 12 px text, 5 x 10 cells, head `#28303c` at 540, a bar with count and filter | **Look only:** head, lines, type, side padding, focus ring. **Decision 4:** row height (a declared constant read by the windowing). **Out:** checkboxes, text filter, clause chip in the bar. | `styles.css:1407-1475`; `tableConstants.ts:16` only if the height changes. `S/table/TableGrid.test.tsx`, `S/table/TableTab.test.tsx`, `S/App.table.test.tsx`, `E/table.mjs`. |
| Console, Problems, Jobs, Notices | Bordered cards and text. The reference has no such lists; nearest are its history rows and its `pre` style. | **Look only**, by analogy; the architect should say which analogy. | `styles.css:613-626`, `1105-1242`, `1478-1498`. `E/console.mjs` (32 class names), `E/jobs.mjs`, `S/App.jobs.test.tsx`. |
| Buttons and inputs | Webview defaults against one base button, three variants and 30 px inputs | **Look only.** Decision 6 picks the primary buttons. | `styles.css` only if variants are given by selector; TSX only if new classes are wanted. No test reads a computed style (C: no `getComputedStyle` in any test or e2e file). |
| Dialogs | None in the page against a modal with a veil | **Out:** a modal is a new behaviour, and `S/App.selection.test.tsx:597` asserts none. **Look only:** the in-flow ask blocks can take the card look. | `styles.css:1031-1046`. |
| Empty and loading | Dimmed text and one spinner. The reference has padded empty text and no spinner (no animation in its CSS). | **Look only.** Giving the Layers spinner the existing spinner rule is a missing style, not a feature. **Out:** an empty-state message in the map (a new string). | `styles.css:271-276`, `699-712`. |
| Icons | None against stroke icons throughout | **Decision 5.** Beside existing text it is a structure change with no string change; in place of text it is a changed string, so out. | TSX files of the controls concerned. |
| Splitters | 6 px grey bars. The reference has none. | **Look only:** a thinner line inside the same 6 px. | `styles.css:198-226`. `E/layout.mjs:343`, `:505` read the splitter's box, so keep the 6 px. |

## 4. Proposed pieces, in order

**Common to pieces 1 to 9**
- Each form names the three rules (`MSG:20-22`, `RUL:13`).
- The diff is `S/styles.css` only, no test file, and the list of selectors is checked by script against the piece's stated list.
- With no TSX in the diff, the map cannot be remounted and tab order cannot change; `S/App.layout.test.tsx:322` (R1) and `:401` (R4) stay as they are.
- No string changes.
- Standing risk: do not edit the anchor lines quoted in `E/command-bar.mjs:18-21` and `E/selection.mjs:59`.
- Standing risk: the class names in `frontends/shell/MANUAL-WALKTHROUGH.md` (29 of them) stay valid only if no class is renamed.

Line counts are rough.

| # | Aim | Files; lines | What could go wrong | Check without taste |
|---|---|---|---|---|
| 1 | Declare every colour role, type size, weight, family and radius once, in one block, and make every rule read them. | `styles.css`; about 220 | Needs decisions 1 and 2 first. A role mapped wrongly gives unreadable text on some surface. Refusal colours stay as today, under a token, until piece 6. | Script: outside the block there is no `#`, `rgb(`, system colour word, `font-size`, `font-weight`, `font-family` or `border-radius` with a literal. Script: contrast ratio of each text and surface pair in the block, against a figure the form names. |
| 2 | Give buttons, inputs, selects and textareas one base look, three button kinds, and one focus, hover, pressed and disabled rule. | `styles.css`; about 130 | A global `button` rule also lands on tab buttons, disclosure buttons, section headings and the clause switch (`styles.css:235-249`, `261-269`, `1390-1393`); `inline-flex` changes the Dismiss button's spacing (`styles.css:603-605`). Rule "scrolling never changes a closed control": restyle only, no custom control. | One `:focus-visible` rule; grep finds no `outline: none` without a replacement in the same rule. Every button class in TSX appears in exactly one of the three kinds' selector lists, or in the form's list of exceptions. |
| 3 | Bring the frame's chrome to the reference: bar surfaces, tab rows, region and section headings, dividers, splitters. | `styles.css:57-276`; about 150 | `.top-bar` must get no `transform`, `filter`, `backdrop-filter` or `contain`. The tool switch's two rows must still fit 40 px. No grid track changes, so the map's size is unchanged. | `layoutConstants.ts` not in the diff. Grep: none of the four properties on `.top-bar`. `grid-template-*` lines unchanged. |
| 4 | Bring the Inspector's contents to the reference's form look: headings, key and value rows, inputs, scope sentences. | `styles.css:329-405`, `540-546`, `647-1067`, `1340-1404`; about 220 | Rule "an operation says which records": the scope sentences (`.publish-selection-sentence`, `.publish-filter-scope-sentence`, `.feature-scope`) must not be hidden, clipped or cut with an ellipsis. Lifting `max-width: 40rem` lets long lines run wide. The scroll caps on refusals and controls must stay. | Grep: no `display: none`, `overflow: hidden` or `text-overflow` on the three scope classes. Every `max-height` plus `overflow-y: auto` pair present before is present after. |
| 5 | Bring the Layers panel's contents to the same look, and give its unstyled blocks rules. | `styles.css:121-144`, `480-538`, plus new rules for about 30 classes; about 180 | Largest set of e2e class pins (`E/admission-remediation.mjs`, `E/reopen.mjs`). The CRS definition must stay shown whole, scroll allowed (`styles.css:514-533`). | No class renamed (script over TSX: class list unchanged, trivially, as no TSX is in the diff). The spinner class at `AdmissionPanel.tsx:643` now has a rule. |
| 6 | Give the attention strip, refusal blocks, notices and status items the colours decided for refusals and warnings. | `styles.css:29-51`, `146-157`, `388-393`, `442-500`, `591-643`, `716-725`, `937-999`; about 110 | Needs decision 3; the reference gives no value. The colours are for the human's sight at the sitting. The strip's 128 px cap and the status bar's 48 px must not move. | The refusal and warning colours appear only in the token block. `--attention-max-h` and `--status-h` uses unchanged. |
| 7 | Bring the command bar's input and list to the reference's find box and palette. | `styles.css:1246-1337`; about 80 | The list must stay `position: fixed` at `top: var(--top-bar-h)`; its `left` comes from script, so do not centre it with a transform. A taller option changes how many fit in 320 px. | The two quoted anchor lines are byte-equal before and after. `CommandBar.tsx` and `commandConstants.ts` not in the diff. |
| 8 | Bring the Activity tabs' contents to the reference: table chrome, console entries, problems, jobs, notices. | `styles.css:613-626`, `1105-1242`, `1407-1498`; about 130 | `line-height: 24px` at `styles.css:1469` must stay equal to `tableConstants.ts:16`, or rows overlap. `.table-tab` height depends on `--activity-h` (`styles.css:1410`). | `tableConstants.ts` not in the diff; the 24 px line unchanged. |
| 9 | Give the map's frame its background and focus ring, and the hover readout the reference's tip look, in its present corner. | `styles.css:108-119`, `548-589`; about 30 | Nothing new over the map (rule 11). The readout keeps `pointer-events: none`. The cursor is not touched. | No file under `S/canvas/` in the diff; `pointer-events: none` present; no new element (no TSX). |
| 10 | (After decision 4.) Set the top bar, tab rows and table rows to the decided heights. | `layoutConstants.ts`, `tableConstants.ts`, `styles.css`, and the tests that state the figures; about 60 | The map's size changes once for everyone. Fit at 1366 x 768 and 1280 x 800 (`E/layout.mjs:237-240`); the map minimum (`S/layout/layoutState.test.ts`); the status bar's form if 48 moves. Not look only: a form of its own. | Test changes limited to the named figures; R1 unchanged. |
| 11 | (After decision 5.) Add one icon component and put icons beside the existing text of the named controls. | A new file under `S/layout/`, the TSX of the controls, `styles.css`; about 250 | Any test that reads a button's text content (`StudioLayout.words.test.tsx:63`); icons must be `aria-hidden`; origin and licence of the path data. This piece touches TSX, so R1 and R4 are its guard. | Script: text content and accessible name of every changed control equal before and after. No new string. |

## 5. What I could not judge by reading

- **How anything looks.** I could not build the shell or open the reference. Whether text wraps, is cut, or fits at 13 px; whether the two-row tool switch still fits; real row heights; contrast as rendered.
- **The webview's default controls.** Today's buttons differ by OS webview; I cannot say how.
- **Whether tests would pass.** No suite was run. The unit runner uses jsdom (`frontends/shell/vitest.config.ts:10`), which does no layout, so only the e2e suites could catch a visual break.
- **The reference's script beyond the interface builders.** I read the icon and button helpers, top bar, rail, tabs, dock, pane, status bar, dialog, toast, table and finder (`REF:252-255`, `358-407`, `441-442`, `485`, `605-612`, `741-750`, `794`). I did not read the canvas drawing, the catalogue or the demo logic. Its narrow-width rules I only skimmed.
- **The reference's roles.** Section 2 groups 166 literals into roles by my reading. Hover and open states set by script I inferred from class names.
- **The font and the icons.** Whether bundling Inter counts as a new dependency under rule 4, and where the icon paths at `REF:252` come from, are not answerable from the file.
- **Refusal colours.** The reference has none; I propose no values.
- **Selection highlight colours on the map** (`S/canvas/highlightLayers.ts`): not read.
- **The exported viewer's page** is a separate build step (`frontends/shell/package.json`, `prebuild`). I did not read it and take it as outside the shell.
- **Marked strings.** 125 lines of shell product code carry the mark (grep count). Which strings a piece would brush against belongs to the other reading; I classified none.
- **Other branches.** I read main only. What v0.2's pieces in work will change in `styles.css` before the build starts is unknown.
- **Not read:** Work's research note (not filed, `RUL:9`), the v7 study and the design notebook beside the reference.