# The looks that tell a state: tabs, pressed buttons, the command list's chosen and unavailable option, the On switch

Short form, filed by the custodian before any change, append-only once filed: its draft with the changes of ADV-2026-12-27-61 items 1 and 2. Node: `the-looks-that-tell-a-state`.

```
Authority: ADV-2026-12-27-61 items 1, 2 and 5; ADV-2026-12-27-59 item 5; ADV-2026-12-27-23 item 4; pieces 4 and 5 of the study of 2026-12-27, and the switch of its piece 6.
Scope: frontends/shell/src/look.css alone; at most 150 lines, added plus removed.
Change: a selected tab, a pressed button, a chosen option and a switch that is on take one family of looks, and each keeps every cue that it has today and gains one that is no colour where it has none.
Tests+mutation: no test is added, since no unit test sees a style; section 3 names what is measured, with the change that would make each reading fail.
Out-of-scope: ADR, security, wire, guarantee: none touched. No string, element, class, id, role or aria attribute changes.
```

## 1. Why it is not of the light lane

A pressed, selected or checked look keeps its colours in the lane (ADV-2026-12-27-23 item 4). Here those colours are what changes.

## 2. What changes

| State | Today | Then |
|---|---|---|
| Selected tab | weight 600, a 2 px line below in the text's colour | the same weight; the line in the accent `#94c5ff` (9.32 to 1 on the panel) |
| Tab not selected | the same ink | muted `#a8b2c0` (7.81 to 1) |
| Tool or mode pressed | weight 600, a 2 px line inside below | the same, the line in the accent, on the tint `#2c425c` |
| Region toggle pressed (`.top-bar-toggle`) | **weight 600 alone** | the weight, the tint, and the same line inside below |
| Chosen option of the command list | **the system's highlight ground alone** | the ground `#293f59` and a 2 px line inside at its left in the accent |
| Unavailable option | the row at 0.6, and its words "not available" | the same |
| The On switch, on | **the system's highlight ground alone** (3.12 to 1 on the panel); the word "On" stands there on and off alike | the tint, the edge in the accent (9.32 to 1 on the panel), and the line inside below |
| Headings, `.tool-switch-hints`, `.inspector-empty` | ink, partly at 0.8 or 0.85 | muted, at full strength |

- **The tint is never the only cue.** It is 1.63 to 1 on the panel and 1.68 on the top bar; the chosen row's ground is 1.54 on the list. The line and the edge carry the state, at 5.73 or more.
- **The On switch does not take the filled look.** That look is the enabled Export button's (ADV-2026-12-27-59 item 3), and one look must not say both "press me" and "I am on".
- **Paint alone.** Lines are inset shadows or the borders that are there; no width, height, padding, weight or place changes that is not in the table as today's.
- **Windows contrast themes.** They drop shadows and replace colours that are not the system's. Under `forced-colors: active` the switch and the chosen option keep `Highlight` and `HighlightText`, and a pressed button keeps its weight and gets its line as a border colour if it has a border.
- **A chosen option that is unavailable:** its label is 4.76 to 1 there, its left line 4.20 on the list. Its marker would be 2.88 in the muted colour, so in a chosen row the marker keeps the ink.
- **Keyboard focus** keeps the ring of batch 1, but for the switch that is on. Its ring has no gap today, since the system's highlight lies beside it. With an edge in the same accent the two would run together, so its ring gets the 1 px gap that the tabs have, and the comment above that rule is corrected. On a pressed button the ring lies inside and covers the line below: three of its sides then tell it from a pressed button without focus. The reviewer says for both whether focus can be seen.

**What stays:** the tab row's height; the tool switch's two rows inside 40 px; option padding; the clickable area of everything named; `.publish-disclosure`'s focus frame of batch 2; `.clause-card-off` and `[aria-disabled="true"]` in the cards.

## 3. What is measured, by the project's tester, at base and head

States: Navigate; Select with its modes; each tab chosen; each region closed and open; the list with a chosen, an unavailable, and a chosen unavailable option; cards on, off, pending; keyboard focus on one of each kind, in both states. At 1366 x 768 and 1280 x 800, and once under a Windows contrast theme, emulated in the page.

| | Registered | It would fail if |
|---|---|---|
| T1 | Every tab, button, option and switch keeps its box | the line were a border that is not there today |
| T2 | For each kind, the pictures of "on" and "off" differ in at least one thing that is no colour: a weight, a line, or an edge at 3 to 1 or more | the line's rule named another state |
| T3 | Under the contrast theme each of the states can still be told from its opposite | the forced-colours rule were left out |
| T4 | A control that is on, with and without focus, gives two different pictures, and the ring can be told from the edge | the switch's ring kept its offset of 0 |
| T5 | The map has the same size in every pair | a rule reached the bar's height |

**At the final head, once:** `StudioLayout.words.test.tsx`, `StudioLayout.test.tsx` (SB1, SB2), `App.layout.test.tsx` (R4), `App.command.test.tsx`, and the suites `e2e/command-bar.mjs`, `e2e/filter-panel.mjs`, `e2e/layout.mjs`, `e2e/selection.mjs`. CI is the full run for the commit.

## 4. The human's three rules of 2026-12-17

- *Which records an operation uses:* no sentence is hidden or cut. The hints of the tool switch are muted at full strength, 8 to 1 or more on the bar.
- *Scrolling never changes a control that is not open:* no handler changes.
- *Opening a tool never moves the map:* Select shows its modes inside the fixed bar, as today; T5 measures it.

## 5. Gate and order

- One gate, the reviewer (AUTONOMY section 40, (iii)), who says for each kind, in so many words, whether its state is told as clearly as today, and whether the On switch can be taken for a button to press.
- The reviewer searches the walkthroughs for rows that describe a look this piece changes, lists them, and says for each whether it still holds. A row that no longer holds gets its new words from the advisor before the merge (ADV-2026-12-27-61 item 1).
- It is written after the third look batch is handed in and from that batch's last series, since both change `look.css`; its pull request opens after that batch has merged. No file of pull requests 469, 477, 474 or 493 is touched.

## 6. As ruled (ADV-2026-12-27-61 item 2)

1. The region toggles gain the line, which they do not have today.
2. Astra writes it before the piece on Layers, in an assignment of its own, with two previews.
