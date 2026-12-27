# Look batch 2: captures for the gate

Head d45f286ef41fb55a2b5e46da55bec4404b51c8ba (pull request 517). Its `frontends`, `kernel`, `engine`, `renderer` and `protocol` trees are the same objects as at 265c0e650, the build preview 2 pictured. Base of batch 2: 8193651fd49c5eee8b227bde6ed16ae4a9145ab9.
Windows/WebView2, 1366x768 and 1280x800, light and dark, device pixel ratio 1. Every file name begins with its folder's name.

## Sets

### b2-final/ (head, 206 png)
| set | names after the prefix | count | shows |
|---|---|---|---|
| states | `S1`..`S6`-size-theme | 24 | S1 just started; S2 refused open (no CRS); S3 100k file, two filter cards (one off), feature 86 selected; S4 Export open; S5 reopened project with the refusal strip; S6 after the source file's time was changed |
| close-ups | `C-theme-control-state` | 20 | Clear filter rest/hover/down/focus; filter field rest/focus; disabled style Apply; colour column select rest/focus; strip Dismiss rest (1366) |
| focus close-ups | `C-theme-focus-{tab,disclosure,switch,dismiss}` | 8 | the Layer tab, the Export disclosure, a card's switch, strip Dismiss, under keyboard focus (1366) |
| frame | `V-frame-{S1,S2,S3}`, `V-frame-S3-no-{layers,inspector,activity}` | 24 | all regions open; S3 with one region closed |
| list and note | `V-list-nofile`, `V-list-file-{top,arrow,end,unavailable}`, `V-fields`, `V-fields-arrow`, `V-refused-filter`, `V-selection-{plain,arrow,note}` | 44 | `?` with no file and with S3; `/filter @`; `/filter "nope" = 1`; the search `selection` with nothing selected |
| splitters, map (1366) | `V-splitter-{layers,activity}-{rest,hover}`, `V-splitter-{layers,inspector,activity}-{focus,focus-pointer}`, `V-map-focus` | 22 | rest, pointer over it, keyboard focus, both; map with keyboard focus |
| extras of the unchanged script | `T-size-theme-{top,low}`, `V-export-open-size-theme` | 8 + 4 | Export by Tab (bytes the same as b2-head-2's T); Export open, centred |
| new: closed region | `N-{S1,S2}-no-{layers,inspector,activity}-size-theme` | 24 | empty window and refused open, one region closed, Activity otherwise open. With Layers closed the refusal is not in view |
| new: Inspector splitter | `N-splitter-inspector-{rest,hover}-size-theme` | 8 | S3 |
| new: search | `N-list-inspector-size-theme` | 4 | one row, /inspector, Ctrl+I, not selected |
| new: Export high | `N-export-high-{nofocus,focus}-size-theme`, `N-export-high-{nofocus,focus}-close-size-theme` | 8 + 8 | Source and Filter closed by their headings; Export closed, button y 134.98, far above the Inspector's end (720 / 752) |

Also: `N-facts.json`, `T-facts.json`, `V-facts.json`, `facts.json`, 12 `boxes-S*` files.

### b2-head-2/ (preview 2, the same product trees, 46 png)
| names | count | shows |
|---|---|---|
| `T-size-theme-{top,low}` plus `-native`, `-x4` | 24 | Export where Tab alone leaves it, from the Inspector's top and lowest |
| `L-size-theme-export-low` plus `-native`, `-x4` | 12 | Export scrolled to its lowest, keyboard focus |
| `C-size-theme-export-focus` | 4 | closed, keyboard focus; S3 puts it last, so it stands at the bottom, not at an ordinary height |
| `V-export-open-size-theme` | 4 | open, keyboard focus; scope, columns and outcome lines in view; none holds a row count |
| `C-1366-theme-export-nofocus` | 2 | closed, no keyboard focus, at the bottom |

`facts.json` of this folder: do NOT use the frame fields `lastRow`, `lower`, `insideBlue`, `lastRowNotAccent` (row taken one too low). The values below were re-read from the pictures.

### Reference and bases
- b2-head-1/ (preview 1, patches v1 at 2c873bffa): reference of the byte comparison only.
- b2-base/ (base 8193651fd): `V-*` 94 (the views above, same names), `T-*` 6.
- head-4/ (batch 1 preview 4, same base content): `S*` 24, `C` 28, `L` 4, `T` 2 (`T-size-light-export-by-tab`).
- b2-base-2/ (base 8193651fd): `N-*` 52, same names as the new views; `N-facts.json`.

## Comparisons at this head
- Boxes, base against head: state box files 276 keys (head-4), views 1674 (b2-base), new views 676 (b2-base-2): 0 moved or resized, none on one side alone. Splitters 6 px in every view.
- Bytes against b2-head-1: S 24/24 same, C 25/28 same, V 90/90 same (export-open apart). Differ: `C-{light,dark}-focus-disclosure` and the extras (Export with keyboard focus), and `C-light-focus-switch`: 3 pixels, (29,52) (24,57) (24,67), red 95 to 96; it does not show Export with keyboard focus.

## Preview 2's table: Export (both themes alike)
| view | scroll before to after of most | button x, y, w, h | clip edge | ring top rows; columns | last button row accent | row below |
|---|---|---|---|---|---|---|
| Tab 1366 | 0 and 433 to 433 of 433 | 1042, 706.08, 52.34, 12 | 720 | 703-704; 1039-1040, 1095-1096 | 717: 48/53 | 718: 53/53 |
| Tab 1280 | 0 and 401 to 399 of 401 | 956, 740.08, 52.34, 12 | 752 | 737-738; 953-954, 1009-1010 | 751: 48/53 | 752: 0/53 |
| Lowest 1366 | to 432 of 433 | 1042, 707.08, 52.34, 12 | 720 | 704-705; 1039-1040, 1095-1096 | 718: 48/53 | 719: 53/53 |
| Lowest 1280 | to 400 of 401 | 956, 739.08, 52.34, 12 | 752 | 736-737; 953-954, 1009-1010 | 750: 48/53 | 751: 53/53 |

- By Tab: ring on four sides 4 of 8 (1366); accent in the button's last row 8 of 8; accent row below 4 of 8. Lowest by scroll: 4 of 4 each.
- Accent 154,198,255. Status divider 52,58,68 (row 720 / 752); row 719 at 1366 by Tab is 26,30,37.
- At the "p", last button row: 154,174,157; 47,124,192 (left neighbour); 225,241,246 (tip); 225,187,131 (right neighbour); 47,121,227. Above the tip 224,241,246.
- `text-shadow` with keyboard focus: rgb(25,30,37) at -1px and +1px; without: none.

## Preview 1's tables, read again at this head (same as preview 1)
Splitters, across at 1366, both themes:
| state | base | head |
|---|---|---|
| rest | 45,47,51 over 6 px | 1 px line 52,58,68, rest 17,20,25 |
| hover | 84,85,87 over 6 px | 4 px 97,107,122 |
| focus, with or without pointer | accent 2 px, 84,85,87 2 px, accent 2 px | accent 2 px, 2 px of 17,20,25 each side |

Computed colours, ground / text / line (light and dark the same; "none" shows root 17,20,25):
| element | base | head |
|---|---|---|
| top bar | none / 237,241,246 / bottom 128 grey a0.3 | 23,27,33 / 237,241,246 / bottom 51,58,68 |
| Layers, Inspector | none / 237,241,246 / none | 25,30,37 / 237,241,246 / none |
| Activity | none / 237,241,246 / top 128 grey a0.3 | 25,30,37 / 237,241,246 / top 51,58,68 |
| status bar | none / 237,241,246 / top 128 grey a0.3 | 22,26,32 / 168,178,192 / top 51,58,68 |
| list | 18,18,18 / 255,255,255 / 128 grey a0.5 | 25,31,39 / 237,241,246 / 96,107,121 |
| note | 18,18,18 / 255,255,255 / 128 grey a0.5 | 22,30,41 / 237,241,246 / 96,107,121 |
| selected available row | 25,103,210 / 255; shortcut opacity 0.8 | 25,103,210 / 255; shortcut opacity 1 |

The `selection` search, first row /zoom-to-selection (unavailable, no shortcut), row opacity 0.6; "shown" is composited over the list ground by arithmetic:
| | base computed | base shown | head computed | head shown |
|---|---|---|---|---|
| plain, word and label | 255 | 160,160,160 | 237,241,246 | 152,157,163 |
| plain, mark | 255, opacity 0.8 | 132,132,132 | 237,241,246 | 152,157,163 |
| highlighted, ground | 25,103,210 | 22,69,133 | 25,103,210 | 25,74,142 |
| highlighted, word and label | 255 | 160,160,160 | 255 | 163,165,169 |
| highlighted, mark | 255, opacity 0.8 | 133,142,155 | 255 | 163,165,169 |

## Left out
The command list with the remaining-count line (and a field name with a note): the list shows up to 200 fields before that line; the most schema entries in a manual-walkthrough fixture is 15, and the checkout tracks no parquet file. No other place was searched.
