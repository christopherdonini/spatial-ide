# State looks, preview 2: captures. Facts only.

Base f6c2166d8. Head 501b534f6 (the four patches of the second series by `git am`; only `frontends/shell/src/look.css` differs, 68 lines added, 9 removed). `npm run build` at the head; no cargo build. Each picture and its base: `PAIRS.tsv`. Sizes 1366x768 and 1280x800.

Themes: `light` and `dark` in a name are the emulated `prefers-color-scheme`. `look.css` sets `color-scheme: dark`, so the pictures named `light` also have the dark ground, at both sides; the status items at the bottom still follow the emulated scheme. The contrast theme (`fc-`) is emulated in the page with Playwright `page.emulateMedia({forcedColors:"active"})`, 1366 light; it is no Windows setting.

## First: the hint's end and the Layers button

One point where the hint's words cross the button, `document.elementFromPoint` there, then a real click there. Base and head read the same in every row.

| Size | Layers | Point | Element met | Button it belongs to | Layers before and after the click (`aria-pressed`) |
|---|---|---|---|---|---|
| 1366x768 | open | 1062,30 | `span.tool-switch-hint` | none | true, true |
| 1366x768 | closed | 1064,30 | `span.tool-switch-hint` | none | false, false |
| 1280x800 | open | 1017,30 | `span.tool-switch-hint` | none | true, true |
| 1280x800 | closed | 1019,30 | `span.tool-switch-hint` | none | false, false |

- The span's text begins "Select (S): a click on a feature applies".
- The click worked Layers in none of the four cases, at base and at head.
- The point lies inside the words' text rectangle and inside the button's box. The hint line's own element box ends left of the button (1024 against 1040 at 1366 open): the words run past it.
- Pictures, read by eye: at base and at head the hint's words are drawn over the Layers button and cover the left part of "(Ctrl+B)".

Close cuts `-hintend.png` (from 200 px left of the button to its right edge, top 40 px), each with its base:
- open, at rest: `V3-select-add-remove`; closed, at rest: `V3-closed-layers`
- open, keyboard focus on Layers: `V3-focus-toggle-on`; closed, focus: `V3-focus-toggle-off`

## The pending pair of switches: not shown to be taken, at either side

`aria-disabled` read true before the picture. The reading after it found no value at either switch (base 1364 ms, head 1527 ms after the picture was asked for), so the state was gone by then. The pictures `V1-switch-pending-try1-1366-light` (and `-close`) exist at both sides; whether they show the pending moment is not established. In them the second switch is drawn checked with a ring, not dimmed.

## The rest of the set

The views of the first preview: on switches and Export disclosure (`V1`; the `s-` names are the switch views with Activity closed and the Export button in view), command list and fields (`V4`, `E-`), top bar (`V3`), tabs and headings (`V5`), refused open (`V6`), session ended (`V7`), and the contrast set.

Views the first preview lacked and this one has: `/` list before an arrow key and `/filter @` with no field chosen, at 1366 dark and both 1280 (Activity closed at both sides).

Missing:
- A chosen unavailable row with a selection (`V4-unavailable`, four sizes and themes, and `fc-`): no unavailable row exists there. The `E-` views (empty window) hold that row.
- `E-V4-field`: the list does not open for fields with no dataset.
- A picture that shows the pending moment (above).

Combinations not reachable: the same 4 as in the first preview (an unselected tab with focus; a chosen row holding focus; an unchosen row holding focus; a chosen row with the input not focused).

## Boxes (T1, T5)

216 views matched: 8,852 boxes compared, 6 moved, 0 resized, none on one side alone. Map boxes: 408, all equal in size.

The 6 moved are each the Export button (`.publish-open`), 306 px higher at the head, in the contrast-theme views at 1366: `fc-V3-select-add-remove`, `fc-V3-focus-tool-on`, `-tool-off`, `-mode-on`, `-mode-off`, `-toggle-on`. Reason as read: the Export panel's own scroll stands at 306 at the head and not at the base in those 6 views (the only views with unequal scroll).

## Other readings

Patches 2 to 4 hold the same lines as in the first series; patch 1 adds `position: relative` on `.tool-switch-hints`. No head target read otherwise at another size or theme than at 1366 light. Tab reaches only the selected Inspector and Activity tab.
