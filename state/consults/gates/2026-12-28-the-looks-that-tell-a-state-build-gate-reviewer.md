VERDICT: PASS WITH NOTES — the looks that tell a state at 727326f75, reviewer: series equal to the delivery yes; kinds told as clearly as today 7 of 7; the On switch taken for a button no; T1 yes T2 yes T3 yes T4 yes T5 yes; elements changed that the form does not name 0; pairs under a floor 0 made by this piece (1 inherited, unchanged); walkthrough rows found 6, no longer true 0; blocking findings 0; captures read 462 pairs by script, about 160 pictures by eye; lines 77; posture (a) changes nothing (b) changes nothing (c) changes nothing.

cut/the-looks-that-tell-a-state @ 727326f7564b358c0b0cfc4f3f4cb4cb7fa08c04

Correctness: no blocking finding. Evidence: no blocking finding. Documentation: D1 to D3 must be fixed in the PR text before the merge, without a re-gate. N1 is a note.

## The seven kinds: where am I, and what is on
1. **Selected tab** (`V5-activity-*`, `V5-inspector-*`): bold words and an accent line (9.32 to 1 on the panel) stand against muted neighbours. As clear as today, or clearer.
2. **Pressed tool** (`V3-select-add-remove`, `V3-focus-tool-*`): tint, accent line and bold words; the other tool has none of them. Clearer.
3. **Pressed mode** (`V3-focus-mode-*`): the same three signs. Clearer.
4. **Region button** (`V3-closed-layers`, `V3-closed-inspector`, `V3-closed-activity`): an open region has tint, line and bold words. Today it has bold words alone, so this is clearer.
5. **Chosen entry** (`V4-chosen-field`, `E-V4-list-chosen-unavailable`): a ground and an accent line at the left. The ground is quieter than today's (1.54 to 1 against the list, was 3.09), and most so in the chosen and unavailable row (1.28, was 1.91). The line carries it (6.00 on the row, 3.29 when dimmed). The unavailable row's words read better (4.76, was 3.54). As clear as today, because of the line.
6. **On switch** (`s-V1-switch-rest`): tint, accent edge (9.32) and a thicker bottom; the off switch stays dimmed. As clear as today.
7. **Keyboard focus** (`s-V1-switch-focus-on`, `V3-focus-*`, `V5-*-focus`): the On switch shows a second ring outside a 1 px gap; tabs show a rectangle across a gap; on pressed buttons three edges turn from grey to accent. Clear.

**On switch beside the filled Export.** At rest and focused (`s-V1-switch-focus-off` shows both on one screen) the switch is a dark blue control with light words and a rim, and Export is a solid pale block with dark words. Not confusable. Hovered and held have no picture. By the rules the switch keeps its rest look in both, since the hover and active rules exclude `aria-checked="true"` as at the base, while Export changes its face.

## T1 to T5
- **T1 yes.** 221 views, 8,959 boxes: 0 resized, 6 moved. The six are the Export button in contrast views, where the panel's own scroll differs. In a few list views the base facts record lacks the list that its picture shows. My count differs from the tester's 216 and 8,852 because views are matched differently; the result is the same.
- **T2 yes.** Weight for tabs, tools, modes and regions; a line for the chosen row; an edge for the switch.
- **T3 yes**, emulated, 1366 light only. Tabs and pressed buttons are told by weight; their Highlight border is only 1.39 to 1 against black. The chosen row is told by its band and the switch by its dark ground.
- **T4 yes.** Two pictures in each case. The ring stands 1 px off the edge.
- **T5 yes.** All 414 map boxes are equal.

**The hint line.** In the normal themes, at 1366 and 1280, with Layers open or closed, everything readable at the base stays readable. It is 8.06 on the bar and 4.80 on the pressed Layers button (6.54 hovered, 5.84 held). The words that cross "(Ctrl+B)" are unreadable at both sides. No pointer rule is added and `position: relative` keeps the paint order that 0.85 opacity gave, so the click fault is no worse. For the contrast theme see N1.

## The cascade
`look.css` loads before `styles.css`, so each new rule must win by specificity. Each does.
- `html .tablist [role="tab"][aria-selected="true"]` and `[aria-selected="false"]` beat the tab rules. The attribute is always rendered, so no tab falls between them. `StudioLayout.tsx` has two tab lists, Inspector and Activity. **The Table's tab** is one of Activity's; the Table has none of its own.
- `.region-heading`, `.section-heading`, `.tool-switch-hints`, `.inspector-empty`: muted. Source and Filter inherit it. **The Export disclosure**, like Style, Console and Notices, is no `.section-heading` and keeps its ink.
- `html :is(.tool-switch-button, .tool-switch-mode, .top-bar-toggle)[aria-pressed="true"]` beats the currentColor line. **The Feature Pin** is outside the list and keeps weight and line as today.
- `html .command-option[aria-selected="true"]` stands inside `forced-colors: none`. With `aria-disabled` the row is dimmed once, by `styles.css`.
- `html .clause-switch[aria-checked="true"]:where(:not([aria-disabled="true"]))` stands inside `forced-colors: none`. **The cards**, off switches and Remove are untouched.
- The two focus rules have no specificity: offset 0 for a pending checked switch, 1 px for a settled one.
- `disabled`: none of the changed controls has such a case. Pending uses `aria-disabled`.
- **Outside the forced-colors rules**, reaching a contrast theme: `opacity: 1` and `position: relative` on the hints, `opacity: 1` on the empty sentence, and the switch's 1 px ring gap. Colours and shadows there are replaced or dropped.

**Floor pairs** (computed from the declared colours, opacity included):
- Selected tab ink 14.77; its line on the panel 9.32. Muted on the panel 7.81.
- Pressed or On ink 9.07; the line on the tint 5.73; the line against the button edge 3.02.
- Chosen ink 9.50. Unavailable ink 6.07.
- Switch edge and ring on the panel 9.32. Export label 9.10.
- Tint on the bar 1.68 and on the panel 1.63: no floor of its own, since line and edge carry the state.
- Inherited and unchanged: the focus ring of a pending off switch, 2.03.

**Comments:** all true. Nit: "including its left line when selected" holds only outside a contrast theme.

## The walkthrough rows
All in `frontends/shell/MANUAL-WALKTHROUGH.md`: W1, W2, W11, AB4, AB11 and U9. All still true. U9 describes the attention strip's colours, which this piece does not touch. U1, U3, U5, AB7, AB8 and AB10 name these controls but no look. `QUICKSTART.md` has no such row.

## The other answers
- **Series:** the four commits equal their patch files, and only `look.css` changes (68 added, 9 removed). Sign-off line 4 of 4, AI-agent line 4 of 4. The sheet at this head is the captured one, blob for blob.
- **What stays by section 2:** tab row height, two tool rows inside 40 px, option padding, clickable areas, the `.publish-disclosure` focus frame, `.clause-card-off` and pending controls. All stay.
- **Pictures:** 22 of 462 pairs are identical. Elsewhere the changes lie in the bar, tabs, headings, list and switch, and in the lower Inspector of some contrast views (the scroll named under T1).
- **The human's three rules:** records: no sentence is hidden or cut. Scrolling: no handler changes. Map: no size, padding, width or track changes (T5).
- **Posture:** (a) docs/09: changes nothing. (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. (c) What the page may call: changes nothing.
- **PRs:** 474 and 493 do not touch `styles.css` (GitHub cut 474's list at 100 files; in its order `styles.css` would stand before the cut). 469 and 477 add hover-readout and pick-list rules, 477 also click-answer rules; no selector here reaches or beats them. No open request touches `look.css`.
- **States with no capture, from the rules:** the pending pair paints as at the base. On and pending: the system highlight at half strength, no accent edge, flush ring at 3.35. Off and pending: panel ground, faint words. They are told apart by the fill (1.69) and the words' strength, as today. A chosen unavailable row with a selection standing looks as in `E-V4-list-chosen-unavailable`. The combinations that the app does not reach need no answer.
- **The "Not captured" list** is not whole: D2.
- **Checks:** verify-cites exit 0; verify-quotes exit 0.
- **CI at this head:** Product CI — shell (two runs), DCO sign-off, Exposure scan, Ported notices (two runs): all success.
- **Tests that could fail:** none of the four unit files, which read no style. Among the suites only pointer steps depend on what lies on top or on geometry: command-bar (its E-SEARCH step uses `elementFromPoint`), selection and layout. No box or paint order changes, so I expect no failure. filter-panel reads canvas pixels only.
- **Private paths:** none seen. Visible paths start with `D:\wt-data\astra-` and are cut short.

## The findings
**N1, note, not blocking.** Selector `html .tool-switch-hints`, `opacity: 1`; state: any, over Layers; theme: emulated contrast, 1366 light; pictures `fc-V3-select-add-remove-1366-light-hintend` and `fc-V3-closed-layers-1366-light-hintend`. The hint's backplate is now opaque. The letters "(Ctr" of the Layers shortcut show faintly through it at the base (about 1.4 to 1) and are now covered but for a few dots. The hint's own words are clearer. Settled by moving that `opacity` into `@media (forced-colors: none)`, or by the node `the-hint-line-runs-over-the-layers-button-and-takes-its-click`.

**D1, documentation, PR text.** After "Words that cannot be read there stand so at the base too" add: "One thing differs there: the first letters of the Layers shortcut, which show faintly through the hint line at the base, are covered at this head." Checked against N1's two pictures and the rule. Not the human's wording.

**D2, documentation, PR text.** Replace the first sentence of "Not captured by any run" with: "a pending pair of switches; a chosen unavailable entry while a selection stands; any control hovered or held down; the contrast theme at 1280 wide, and a pending switch under it; keyboard focus on Remove beside a switch that is on; and four combinations that the app does not reach." Checked against the file names of the set. Not the human's wording.

**D3, documentation, PR text.** "Each keeps every sign that it has today" is not exact: outside contrast themes the chosen entry and the switch lose the system's highlight ground. Replace with: "Each is told by at least as many signs as today; outside contrast themes the chosen entry and the switch exchange the system's highlight ground for one of this family." Clause check: tabs keep weight and line; tools and modes keep both and gain the tint; regions gain tint and line; the entry has ground and line; the switch has ground, edge and line. Not the human's wording.

**D4, for the record; no change to the form's text.** Form section 2 says that the ring on a pressed button "covers the line below". Measured on the pressed Layers button (1366 light), the ring covers the 2 px border, and the line stays visible inside it. The result is clearer than the form says.

## What I did not check
- No build, test, app or hold was run. The four unit files and four suites are the tester's, still "to come" in the PR text.
- No real Windows contrast setting, and no hover or held-down look on a screen.
- About 300 of the 462 head pictures were compared by script only.
- I did not open other-state/ or unusable/ as evidence.
- D:/wt-data/astra-prev-1227/st-gate holds my scripts, sheets and logs (7 MB). Head and tree were unchanged at the end, and floor.sh exited 0 first and last.

REPORT PATH: state/consults/gates/2026-12-28-the-looks-that-tell-a-state-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
