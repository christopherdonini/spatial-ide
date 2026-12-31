# Hint line and Save project, final captures (pull request 528): facts

Base: main at 9bb14d4fb. Head: aa61c12c0. The base of T1 to T6 is preview 1's at 27b419d24 (pictures in hl-base), after a control at the base: see below. The base of S1 to S4 and of the identity line was read in this run at 9bb14d4fb (pictures in hl-final-base).

Web view 159.0.4402.78. CSS.supports("left", "anchor(--tools left)") true; .command-bar position absolute, left 102.969px, right 1030.53px; .top-bar-tools margin 0px 0px 0px 16px, anchor --command-and-tools. The app window at launch: inner 1280x800, outer 1280x800, device pixel ratio 1. Page sizes below are set by emulation. Boxes in CSS px (x,y wxh), light theme.

## The control at the base (T2, 1366 and 1280, Layers open)

```
1366-navigate-open words whole now 14/14 11/13 preview 1 14/14 11/13
1366-select-open words whole now 14/14 11/13 preview 1 14/14 11/13
1280-navigate-open words whole now 14/14 9/13 preview 1 14/14 9/13
1280-select-open words whole now 14/14 9/13 preview 1 14/14 9/13
values compared 808 differing 0
$ git diff --stat 27b419d24 9bb14d4fb -- frontends/shell/src
frontends/shell/src/project/RecoveryOffer.test.tsx |  88 +++++++-
 frontends/shell/src/project/RecoveryOffer.tsx      |  46 ++--
 .../shell/src/residency/candidateArmSession.ts     |   1 +
 frontends/shell/src/residency/residencyStatus.ts   |   9 +-
 frontends/shell/src/streaming/adapterWs.test.ts    | 109 ++++++++-
 frontends/shell/src/streaming/adapterWs.ts         |  42 +++-
 .../shell/src/streaming/dataPlaneClient.test.ts    |  21 ++
 frontends/shell/src/streaming/dataPlaneClient.ts   |   5 +-
 frontends/shell/src/streaming/debounce.ts          |   8 +-
 .../shell/src/streaming/failedConnection.test.ts   | 249 +++++++++++++++++++++
 .../src/streaming/tileViewportStreamManager.ts     |   4 +-
 11 files changed, 545 insertions(+), 37 deletions(-)
```

## T1. Layers at the old points

| case | base: met / works | head: met / works | five lower-half points work base/head | button box head | same as base |
|---|---|---|---|---|---|
| 1366 Nav open | 1062: tool-switch-hint / no | 1062: top-bar-toggle / yes | 1/5 | 1040.203125,0.3125 96.5625x38.375 | yes |
| 1366 Nav closed | 1064: tool-switch-hint / no | 1064: top-bar-toggle / yes | 1/5 | 1043.921875,0.3125 92.15625x38.375 | yes |
| 1366 Sel open | 1062: tool-switch-hint / no | 1062: top-bar-toggle / yes | 1/5 | 1040.203125,0.3125 96.5625x38.375 | yes |
| 1366 Sel closed | 1064: tool-switch-hint / no | 1064: top-bar-toggle / yes | 1/5 | 1043.921875,0.3125 92.15625x38.375 | yes |
| 1280 Nav open | 1017: tool-switch-hint / no | 1017: top-bar-toggle / yes | 0/5 | 974.921875,0.3125 89.78125x38.375 | yes |
| 1280 Nav closed | 1019: tool-switch-hint / no | 1019: top-bar-toggle / yes | 0/5 | 978.390625,0.3125 85.734375x38.375 | yes |
| 1280 Sel open | 1017: tool-switch-hint / no | 1017: top-bar-toggle / yes | 0/5 | 974.921875,0.3125 89.78125x38.375 | yes |
| 1280 Sel closed | 1019: tool-switch-hint / no | 1019: top-bar-toggle / yes | 0/5 | 978.390625,0.3125 85.734375x38.375 | yes |
| 1024 Nav open | no point | no point | 0/5 | 780.59375,0.3125 69.59375x38.375 | yes |
| 1024 Nav closed | no point | no point | 0/5 | 783.3125,0.3125 66.625x38.375 | yes |
| 1024 Sel open | no point | no point | 0/5 | 780.59375,0.3125 69.59375x38.375 | yes |
| 1024 Sel closed | no point | no point | 0/5 | 783.3125,0.3125 66.625x38.375 | yes |

## T2 and T3. Words whole (line 1, line 2)

| case | base | head | not whole head | truncated (ellipsis) line 1, 2 head | word over a control head | vertical overshoot head |
|---|---|---|---|---|---|---|
| 1366 Nav open | 14/14, 11/13 | 14/14, 13/13 | none | no, no | none | 2 |
| 1366 Nav closed | 14/14, 11/13 | 14/14, 13/13 | none | no, no | none | 2 |
| 1366 Sel open | 14/14, 11/13 | 14/14, 13/13 | none | no, no | none | 2 |
| 1366 Sel closed | 14/14, 11/13 | 14/14, 13/13 | none | no, no | none | 2 |
| 1280 Nav open | 14/14, 9/13 | 14/14, 13/13 | none | no, no | none | 2 |
| 1280 Nav closed | 14/14, 9/13 | 14/14, 13/13 | none | no, no | none | 2 |
| 1280 Sel open | 14/14, 9/13 | 14/14, 13/13 | none | no, no | none | 2 |
| 1280 Sel closed | 14/14, 9/13 | 14/14, 13/13 | none | no, no | none | 2 |
| 1024 Nav open | 14/14, 4/13 | 11/14, 11/13 | 1:feature 1:is 1:pinned. 2:the 2:selection. | yes, yes | none | 2 |
| 1024 Nav closed | 14/14, 4/13 | 11/14, 11/13 | 1:feature 1:is 1:pinned. 2:the 2:selection. | yes, yes | none | 2 |
| 1024 Sel open | 14/14, 4/13 | 4/14, 4/13 | 1:on 1:a 1:feature 1:inspects 1:it, 1:unless 1:a 1:feature 1:is 1:pinned. 2:on 2:a 2:feature 2:applies 2:the 2:mode 2:to 2:the 2:selection. | yes, yes | none | 2 |
| 1024 Sel closed | 14/14, 4/13 | 4/14, 4/13 | 1:on 1:a 1:feature 1:inspects 1:it, 1:unless 1:a 1:feature 1:is 1:pinned. 2:on 2:a 2:feature 2:applies 2:the 2:mode 2:to 2:the 2:selection. | yes, yes | none | 2 |

At the base with Select at 1024 every hint word is also cut through by the bar's bottom edge (0 and 0 seen whole; the figures above are horizontal).

## T4. Command field

| case | base box | head box | click and typing head | ring head |
|---|---|---|---|---|
| 1366 Nav open | 102.96875,6.8125 291.796875x25.375 | 102.96875,6.8125 232.5x25.375 | yes | solid 2px offset -2px; cut by nothing; edges 4/4 |
| 1366 Nav closed | 103.234375,6.8125 292.90625x25.375 | 103.234375,6.8125 235.953125x25.375 | yes | solid 2px offset -2px; cut by nothing; edges 4/4 |
| 1366 Sel open | 102.96875,6.8125 291.796875x25.375 | 102.96875,6.8125 232.5x25.375 | yes | solid 2px offset -2px; cut by nothing; edges 4/4 |
| 1366 Sel closed | 103.234375,6.8125 292.90625x25.375 | 103.234375,6.8125 235.953125x25.375 | yes | solid 2px offset -2px; cut by nothing; edges 4/4 |
| 1280 Nav open | 98.21875,6.8125 272.28125x25.375 | 98.21875,6.8125 171.96875x25.375 | yes | solid 2px offset -2px; cut by nothing; edges 4/4 |
| 1280 Nav closed | 98.46875,6.8125 273.328125x25.375 | 98.46875,6.8125 175.1875x25.375 | yes | solid 2px offset -2px; cut by nothing; edges 4/4 |
| 1280 Sel open | 98.21875,6.8125 272.28125x25.375 | 98.21875,6.8125 171.96875x25.375 | yes | solid 2px offset -2px; cut by nothing; edges 4/4 |
| 1280 Sel closed | 98.46875,6.8125 273.328125x25.375 | 98.46875,6.8125 175.1875x25.375 | yes | solid 2px offset -2px; cut by nothing; edges 4/4 |
| 1024 Nav open | 84.09375,6.8125 214.203125x25.375 | 84.09375,6.8125 96x25.375 | yes | solid 2px offset -2px; cut by nothing; edges 4/4 |
| 1024 Nav closed | 84.296875,6.8125 215x25.375 | 84.296875,6.8125 96x25.375 | yes | solid 2px offset -2px; cut by nothing; edges 4/4 |
| 1024 Sel open | 84.09375,6.8125 214.203125x25.375 | 84.09375,6.8125 96x25.375 | yes | solid 2px offset -2px; cut by nothing; edges 4/4 |
| 1024 Sel closed | 84.296875,6.8125 215x25.375 | 84.296875,6.8125 96x25.375 | yes | solid 2px offset -2px; cut by nothing; edges 4/4 |

List and note, head (dx, dy from the field's left and bottom):

| size | list head | note head | equal to base |
|---|---|---|---|
| 1366 | 102.97,40 473.23x320, dx 0, dy 7.81 | 102.97,40 352x31.78, dx 0, dy 7.81 | yes |
| 1280 | 98.22,40 473.23x320, dx 0, dy 7.81 | 98.22,40 352x31.78, dx 0, dy 7.81 | yes |
| 1024 | 84.09,40 473.23x320, dx 0, dy 7.81 | 84.09,40 352x31.78, dx 0, dy 7.81 | yes |

## T5. Bar, map, boxes, against the base

| case | bar base/head | map base / head | title same | region buttons same | Navigate, Select head | modes base | modes head |
|---|---|---|---|---|---|---|---|
| 1366 Nav open | 40/40 | 754x680 / 754x680 | yes | yes | 351.47,1.67 68.41x21.19; 425.47,1.67 51.73x21.19 | - | - |
| 1366 Nav closed | 40/40 | 1020x680 / 1020x680 | yes | yes | 355.19,1.67 68.41x21.19; 429.19,1.67 51.73x21.19 | - | - |
| 1366 Sel open | 40/40 | 754x680 / 754x680 | yes | yes | 351.47,1.67 65.75x21.19; 422.81,1.67 53.73x21.19 | 547.03,1.67 94.41x21.19; 644.63,1.67 62.41x21.19; 710.22,1.67 65.08x21.19; 778.48,1.67 88.41x21.19 | 487.73,1.67 94.41x21.19; 585.33,1.67 62.41x21.19; 650.92,1.67 65.08x21.19; 719.19,1.67 88.41x21.19 |
| 1366 Sel closed | 40/40 | 1020x680 / 1020x680 | yes | yes | 355.19,1.67 65.75x21.19; 426.53,1.67 53.73x21.19 | 548.41,1.67 94.41x21.19; 646,1.67 62.41x21.19; 711.59,1.67 65.08x21.19; 779.86,1.67 88.41x21.19 | 491.45,1.67 94.41x21.19; 589.05,1.67 62.41x21.19; 654.64,1.67 65.08x21.19; 722.91,1.67 88.41x21.19 |
| 1280 Nav open | 40/40 | 668x712 / 668x712 | yes | yes | 286.19,1.67 68.41x21.19; 360.19,1.67 51.73x21.19 | - | - |
| 1280 Nav closed | 40/40 | 934x712 / 934x712 | yes | yes | 289.66,1.67 68.41x21.19; 363.66,1.67 51.73x21.19 | - | - |
| 1280 Sel open | 40/40 | 668x712 / 668x712 | yes | yes | 286.19,1.67 65.75x21.19; 357.53,1.67 53.73x21.19 | 522.77,1.67 94.41x21.19; 620.36,1.67 62.41x21.19; 685.95,1.67 65.08x21.19; 754.22,1.67 88.41x21.19 | 422.45,1.67 94.41x21.19; 520.05,1.67 62.41x21.19; 585.64,1.67 65.08x21.19; 653.91,1.67 88.41x21.19 |
| 1280 Sel closed | 40/40 | 934x712 / 934x712 | yes | yes | 289.66,1.67 65.75x21.19; 361,1.67 53.73x21.19 | 524.06,1.67 94.41x21.19; 621.66,1.67 62.41x21.19; 687.25,1.67 65.08x21.19; 755.52,1.67 88.41x21.19 | 425.92,1.67 94.41x21.19; 523.52,1.67 62.41x21.19; 589.11,1.67 65.08x21.19; 657.38,1.67 88.41x21.19 |
| 1024 Nav open | 40/40 | 480x680 / 480x680 | yes | yes | 196.09,1.67 68.41x21.19; 270.09,1.67 51.73x21.19 | - | - |
| 1024 Nav closed | 40/40 | 678x680 / 678x680 | yes | yes | 196.3,1.67 68.41x21.19; 270.3,1.67 51.73x21.19 | - | - |
| 1024 Sel open | 40/40 | 480x680 / 480x680 | yes | yes | 202.3,1.67 65.75x21.19; 329.64,1.67 53.73x21.19 | 450.56,-5.33 92.11x35.19; 545.86,-5.33 62.41x35.19; 611.45,-5.33 63.67x35.19; 678.31,-5.33 86.28x35.19 | 450.56,1.67 92.11x35.19; 545.86,1.67 62.41x35.19; 611.45,1.67 63.67x35.19; 678.31,1.67 86.28x35.19 |
| 1024 Sel closed | 40/40 | 678x680 / 678x680 | yes | yes | 203.3,1.67 65.75x21.19; 330.64,1.67 53.73x21.19 | 451.56,-5.33 92.8x35.19; 547.55,-5.33 62.41x35.19; 613.14,-5.33 64.08x35.19; 680.41,-5.33 86.91x35.19 | 451.56,1.67 92.8x35.19; 547.55,1.67 62.41x35.19; 613.14,1.67 64.08x35.19; 680.41,1.67 86.91x35.19 |

Controls (command field left out) whose size differs from the base by 0.5 px or more: 0. Controls with no partner at the base: 0.


## T6. Widest page width with a cut word (page height 800; every page width from 1024 to 1300)

| case | widest with a cut word: base | head | first width with none: head | cut ranges head | words whole at 1024 head | regions at 1024 head (widths) | page / window width at 1024 |
|---|---|---|---|---|---|---|---|
| Nav open | 1455 | 1172 | 1173 | 1024-1172 | 11/14, 11/13 | region-layers 226, region-map 480, region-inspector 306 | 1024 / 1280 |
| Nav closed | 1450 | 1167 | 1168 | 1024-1167 | 11/14, 11/13 | region-map 678, region-inspector 340 | 1024 / 1280 |
| Sel open | 1455 | 1172 | 1173 | 1024-1172 | 4/14, 4/13 | region-layers 226, region-map 480, region-inspector 306 | 1024 / 1280 |
| Sel closed | 1450 | 1167 | 1168 | 1024-1167 | 4/14, 4/13 | region-map 678, region-inspector 340 | 1024 / 1280 |

| case (Select), head | 1024 | 1040 | 1055 | 1056 | 1057 | 1088 | 1120 | first with none |
|---|---|---|---|---|---|---|---|---|
| Sel open | 4/14, 4/13 | 4/14, 4/13 | 4/14, 4/13 | 4/14, 4/13 | 11/14, 12/13 | 13/14, 12/13 | 13/14, 12/13 | 1173 |
| Sel closed | 4/14, 4/13 | 4/14, 4/13 | 4/14, 4/13 | 4/14, 4/13 | 12/14, 12/13 | 13/14, 12/13 | 13/14, 12/13 | 1168 |

| case | widths 1024-1300 with a painted word over a control (head) |
|---|---|
| Nav open | none |
| Nav closed | none |
| Sel open | none |
| Sel closed | none |

## Item 129 of KNOWN-LIMITATIONS.md at the head, beside these readings

| figure of the item | read here | equal |
|---|---|---|
| every word whole from page width 1173, Layers open | 1173 | yes |
| from 1168, Layers closed | 1168 | yes |
| Navigate at 1024: 11 of 14 and 11 of 13 | 11/14, 11/13 | yes |
| Select: 4 words of each line up to 1056 | every width 1024-1056, both Layers states: 4/14, 4/13 | yes |
| Select from 1057: 11 or 12 of 14 and 12 of 13 | at 1057: closed 12/14, 12/13; open 11/14, 12/13; over 1057-1300 line 1 11 to 14 of 14, line 2 12 to 13 of 13 | yes (at 1057; more words are whole at wider widths) |
| no word over a control, 1024 to 1300 | 0 of 1108 case-widths with one | yes |
| without anchor positioning the lines are not both whole at 1366 or 1280 (rule taken out) | 0 of 8 cases with both lines whole | yes |
| and the Layers button still worked | 8 of 8 cases work at the old point | yes |

## Over 1024 to 1300 (every pixel; 1024 to 1200 in steps of 8 is within it)

| case | two controls overlap at | first such pair | word box meets a top-bar control at | control passes the bar or window at | bar heights | max vertical overshoot of a word | steps of 8 to 1200: widths with a pair / bar not 40 |
|---|---|---|---|---|---|---|---|
| Nav open | none | - | none | none | 40 | 2 | 0 of 23 / 0 |
| Nav closed | none | - | none | none | 40 | 2 | 0 of 23 / 0 |
| Sel open | none | - | none | none | 40 | 2 | 0 of 23 / 0 |
| Sel closed | none | - | none | none | 40 | 2 | 0 of 23 / 0 |

Pairs of controls overlapping in the 12 bar cases: none

## The 66rem boundary (height 768, Select)

| width-Layers | modes | wrap | words whole | not whole | controls overlapping | word box meets control | past bar or window | bar h | field w |
|---|---|---|---|---|---|---|---|---|---|
| 1040 open | 455.08,1.67 94.41x21.19; 552.67,1.67 62.41x21.19; 618.27,1.67 65.08x21.19; 686.53,1.67 88.41x21.19 | no | 4/14, 4/13 | 1:on 1:a 1:feature 1:inspects 1:it, 1:unless 1:a 1:feature 1:is 1:pinned. 2:on 2:a 2:feature 2:applies 2:the 2:mode 2:to 2:the 2:selection. | none | none | none | 40 | 96 |
| 1040 closed | 456.11,1.67 94.41x21.19; 553.7,1.67 62.41x21.19; 619.3,1.67 65.08x21.19; 687.56,1.67 88.41x21.19 | no | 4/14, 4/13 | 1:on 1:a 1:feature 1:inspects 1:it, 1:unless 1:a 1:feature 1:is 1:pinned. 2:on 2:a 2:feature 2:applies 2:the 2:mode 2:to 2:the 2:selection. | none | none | none | 40 | 96 |
| 1055 open | 459.31,1.67 94.41x21.19; 556.91,1.67 62.41x21.19; 622.5,1.67 65.08x21.19; 690.77,1.67 88.41x21.19 | no | 4/14, 4/13 | 1:on 1:a 1:feature 1:inspects 1:it, 1:unless 1:a 1:feature 1:is 1:pinned. 2:on 2:a 2:feature 2:applies 2:the 2:mode 2:to 2:the 2:selection. | none | none | none | 40 | 96 |
| 1055 closed | 460.34,1.67 94.41x21.19; 557.94,1.67 62.41x21.19; 623.53,1.67 65.08x21.19; 691.8,1.67 88.41x21.19 | no | 4/14, 4/13 | 1:on 1:a 1:feature 1:inspects 1:it, 1:unless 1:a 1:feature 1:is 1:pinned. 2:on 2:a 2:feature 2:applies 2:the 2:mode 2:to 2:the 2:selection. | none | none | none | 40 | 96 |
| 1056 open | 459.58,1.67 94.41x21.19; 557.17,1.67 62.41x21.19; 622.77,1.67 65.08x21.19; 691.03,1.67 88.41x21.19 | no | 4/14, 4/13 | 1:on 1:a 1:feature 1:inspects 1:it, 1:unless 1:a 1:feature 1:is 1:pinned. 2:on 2:a 2:feature 2:applies 2:the 2:mode 2:to 2:the 2:selection. | none | none | none | 40 | 96 |
| 1056 closed | 460.63,1.67 94.41x21.19; 558.22,1.67 62.41x21.19; 623.81,1.67 65.08x21.19; 692.08,1.67 88.41x21.19 | no | 4/14, 4/13 | 1:on 1:a 1:feature 1:inspects 1:it, 1:unless 1:a 1:feature 1:is 1:pinned. 2:on 2:a 2:feature 2:applies 2:the 2:mode 2:to 2:the 2:selection. | none | none | none | 40 | 96 |
| 1057 open | 334.19,1.67 94.41x21.19; 431.78,1.67 62.41x21.19; 497.38,1.67 65.08x21.19; 565.64,1.67 88.41x21.19 | no | 11/14, 12/13 | 1:feature 1:is 1:pinned. 2:selection. | none | none | none | 40 | 96 |
| 1057 closed | 334.39,1.67 94.41x21.19; 431.98,1.67 62.41x21.19; 497.58,1.67 65.08x21.19; 565.84,1.67 88.41x21.19 | no | 12/14, 12/13 | 1:is 1:pinned. 2:selection. | none | none | none | 40 | 96 |
| 1088 open | 335.89,1.67 94.41x21.19; 433.48,1.67 62.41x21.19; 499.08,1.67 65.08x21.19; 567.34,1.67 88.41x21.19 | no | 13/14, 12/13 | 1:pinned. 2:selection. | none | none | none | 40 | 96 |
| 1088 closed | 336.11,1.67 94.41x21.19; 433.7,1.67 62.41x21.19; 499.3,1.67 65.08x21.19; 567.56,1.67 88.41x21.19 | no | 13/14, 12/13 | 1:pinned. 2:selection. | none | none | none | 40 | 96 |
| 1120 open | 337.66,1.67 94.41x21.19; 435.25,1.67 62.41x21.19; 500.84,1.67 65.08x21.19; 569.11,1.67 88.41x21.19 | no | 13/14, 12/13 | 1:pinned. 2:selection. | none | none | none | 40 | 96 |
| 1120 closed | 337.88,1.67 94.41x21.19; 435.47,1.67 62.41x21.19; 501.06,1.67 65.08x21.19; 569.33,1.67 88.41x21.19 | no | 13/14, 12/13 | 1:pinned. 2:selection. | none | none | none | 40 | 96 |

## 1024 with Select

| reading | base open | head open | base closed | head closed |
|---|---|---|---|---|
| field | 84.09,6.81 214.2x25.38 | 84.09,6.81 96x25.38 | 84.3,6.81 215x25.38 | 84.3,6.81 96x25.38 |
| Navigate | 314.3,1.67 65.75x21.19 | 202.3,1.67 65.75x21.19 | 315.3,1.67 65.75x21.19 | 203.3,1.67 65.75x21.19 |
| Select | 385.64,1.67 53.73x21.19 | 329.64,1.67 53.73x21.19 | 386.64,1.67 53.73x21.19 | 330.64,1.67 53.73x21.19 |
| hint line | 314.3,31.45 450.3x12.88 | 202.3,24.45 224.58x12.88 | 315.3,31.45 452.02x12.88 | 203.3,24.45 225.02x12.88 |
| span 1 | 314.3,31.45 346.75x12.88 | 202.3,24.45 111.56x12.88 | 315.3,31.45 346.75x12.88 | 203.3,24.45 111.8x12.88 |
| span 2 | 673.05,31.45 313.98x12.88 | 325.86,24.45 101.02x12.88 | 674.05,31.45 313.98x12.88 | 327.09,24.45 101.22x12.88 |
| mode 1 | 450.56,-5.33 92.11x35.19 | 450.56,1.67 92.11x35.19 | 451.56,-5.33 92.8x35.19 | 451.56,1.67 92.8x35.19 |
| mode 2 | 545.86,-5.33 62.41x35.19 | 545.86,1.67 62.41x35.19 | 547.55,-5.33 62.41x35.19 | 547.55,1.67 62.41x35.19 |
| mode 3 | 611.45,-5.33 63.67x35.19 | 611.45,1.67 63.67x35.19 | 613.14,-5.33 64.08x35.19 | 613.14,1.67 64.08x35.19 |
| mode 4 | 678.31,-5.33 86.28x35.19 | 678.31,1.67 86.28x35.19 | 680.41,-5.33 86.91x35.19 | 680.41,1.67 86.91x35.19 |
| tool switch | 314.3,-5.33 450.3x49.66 | 314.3,1.67 450.3x35.66 | 315.3,-5.33 452.02x49.66 | 315.3,1.67 452.02x35.66 |

### Sel open

Words whole 4/14, 4/13; not whole 1:on 1:a 1:feature 1:inspects 1:it, 1:unless 1:a 1:feature 1:is 1:pinned. 2:on 2:a 2:feature 2:applies 2:the 2:mode 2:to 2:the 2:selection.. Ellipsis (overflow with text-overflow) line 1 true, line 2 true. Controls overlapping: none. Word boxes meeting a top-bar control: none. Controls past the bar or window: none.

Five real clicks down each button (top+1, 25%, 50%, 75%, bottom-1), counted as reaching that button:

| button | state | clicks reaching it | others got |
|---|---|---|---|
| Add / remove | mode | 5 of 5 | - |
| Replace | mode | 5 of 5 | - |
| Add only | mode | 5 of 5 | - |
| Remove only | mode | 5 of 5 | - |
| Navigate | tool (Select active) | 5 of 5 | - |
| Select | tool (Select active) | 5 of 5 | - |
| Navigate | tool (Navigate active) | 5 of 5 | - |
| Select | tool (Navigate active) | 5 of 5 | - |

Navigate's left half (Select active before each): 203.3,12.27: got Navigate, Navigate active yes; 208.87,12.27: got Navigate, Navigate active yes; 218.73,5.91: got Navigate, Navigate active yes; 218.73,18.62: got Navigate, Navigate active yes; 231.88,12.27: got Navigate, Navigate active yes.

Left of the switch (switch box 314.296875,1.671875 450.296875x35.65625):

| x,y | element met | click got | field focused | Select still active |
|---|---|---|---|---|
| 179.09,12.27 | input.command-input |  | yes | yes |
| 179.09,30.89 | div.command-bar | command-bar | no | yes |
| 181.09,12.27 | div.top-bar-tools | top-bar-tools | no | yes |
| 181.09,30.89 | div.top-bar-tools | top-bar-tools | no | yes |
| 191.2,12.27 | div.top-bar-tools | top-bar-tools | no | yes |
| 191.2,30.89 | div.top-bar-tools | top-bar-tools | no | yes |
| 201.3,12.27 | div.top-bar-tools | top-bar-tools | no | yes |
| 201.3,30.89 | div.top-bar-tools | top-bar-tools | no | yes |
| 313.3,12.27 | div.top-bar-tools | top-bar-tools | no | yes |
| 313.3,30.89 | span.tool-switch-hint | tool-switch-hint | no | yes |
| 315.3,12.27 | div.tool-switch-row | tool-switch-row | no | yes |
| 315.3,30.89 | div.tool-switch-hints | tool-switch-hints | no | yes |

### Sel closed

Words whole 4/14, 4/13; not whole 1:on 1:a 1:feature 1:inspects 1:it, 1:unless 1:a 1:feature 1:is 1:pinned. 2:on 2:a 2:feature 2:applies 2:the 2:mode 2:to 2:the 2:selection.. Ellipsis (overflow with text-overflow) line 1 true, line 2 true. Controls overlapping: none. Word boxes meeting a top-bar control: none. Controls past the bar or window: none.

Five real clicks down each button (top+1, 25%, 50%, 75%, bottom-1), counted as reaching that button:

| button | state | clicks reaching it | others got |
|---|---|---|---|
| Add / remove | mode | 5 of 5 | - |
| Replace | mode | 5 of 5 | - |
| Add only | mode | 5 of 5 | - |
| Remove only | mode | 5 of 5 | - |
| Navigate | tool (Select active) | 5 of 5 | - |
| Select | tool (Select active) | 5 of 5 | - |
| Navigate | tool (Navigate active) | 5 of 5 | - |
| Select | tool (Navigate active) | 5 of 5 | - |

Navigate's left half (Select active before each): 204.3,12.27: got Navigate, Navigate active yes; 209.87,12.27: got Navigate, Navigate active yes; 219.73,5.91: got Navigate, Navigate active yes; 219.73,18.62: got Navigate, Navigate active yes; 232.88,12.27: got Navigate, Navigate active yes.

Left of the switch (switch box 315.296875,1.671875 452.015625x35.65625):

| x,y | element met | click got | field focused | Select still active |
|---|---|---|---|---|
| 179.3,12.27 | input.command-input |  | yes | yes |
| 179.3,30.89 | div.command-bar | command-bar | no | yes |
| 181.3,12.27 | div.top-bar-tools | top-bar-tools | no | yes |
| 181.3,30.89 | div.top-bar-tools | top-bar-tools | no | yes |
| 191.8,12.27 | div.top-bar-tools | top-bar-tools | no | yes |
| 191.8,30.89 | div.top-bar-tools | top-bar-tools | no | yes |
| 202.3,12.27 | div.top-bar-tools | top-bar-tools | no | yes |
| 202.3,30.89 | div.top-bar-tools | top-bar-tools | no | yes |
| 314.3,12.27 | div.top-bar-tools | top-bar-tools | no | yes |
| 314.3,30.89 | span.tool-switch-hint | tool-switch-hint | no | yes |
| 316.3,12.27 | div.tool-switch-row | tool-switch-row | no | yes |
| 316.3,30.89 | div.tool-switch-hints | tool-switch-hints | no | yes |

## S1. Save project against Cancel's box from before

| state | Layers | window | Cancel head | Save base | overlap base | Save head | overlap head | gap head |
|---|---|---|---|---|---|---|---|---|
| geo-from-nothing | 260 | 1366 | 16,138 57.5x21 | 16,146 90.11x21 | 13 | 16,162 90.11x21 | 0 | 3 |
| project-from-nothing | 260 | 1366 | 16,138 57.5x21 | 16,146 90.11x21 | 13 | 16,162 90.11x21 | 0 | 3 |
| geo-from-nothing | 200 | 1366 | 16,138 57.5x21 | 16,146 90.11x21 | 13 | 16,162 90.11x21 | 0 | 3 |
| project-from-nothing | 200 | 1366 | 16,138 57.5x21 | 16,146 90.11x21 | 13 | 16,162 90.11x21 | 0 | 3 |
| geo-from-nothing | 260 | 1280 | 16,138 57.5x21 | 16,146 90.11x21 | 13 | 16,162 90.11x21 | 0 | 3 |
| project-from-nothing | 260 | 1280 | 16,138 57.5x21 | 16,146 90.11x21 | 13 | 16,162 90.11x21 | 0 | 3 |
| geo-from-nothing | 200 | 1280 | 16,138 57.5x21 | 16,146 90.11x21 | 13 | 16,162 90.11x21 | 0 | 3 |
| project-from-nothing | 200 | 1280 | 16,138 57.5x21 | 16,146 90.11x21 | 13 | 16,162 90.11x21 | 0 | 3 |
| geo-file-open | 260 | 1366 | 16,138 57.5x21 | 16,146 90.11x21 | 13 | 16,162 90.11x21 | 0 | 3 |
| project-file-open | 260 | 1366 | 16,138 57.5x21 | 16,146 90.11x21 | 13 | 16,162 90.11x21 | 0 | 3 |
| geo-file-open | 200 | 1366 | 16,138 57.5x21 | 16,146 90.11x21 | 13 | 16,162 90.11x21 | 0 | 3 |
| project-file-open | 200 | 1366 | 16,138 57.5x21 | 16,146 90.11x21 | 13 | 16,162 90.11x21 | 0 | 3 |
| geo-file-open | 260 | 1280 | 16,138 57.5x21 | 16,146 90.11x21 | 13 | 16,162 90.11x21 | 0 | 3 |
| project-file-open | 260 | 1280 | 16,138 57.5x21 | 16,146 90.11x21 | 13 | 16,162 90.11x21 | 0 | 3 |
| geo-file-open | 200 | 1280 | 16,138 57.5x21 | 16,146 90.11x21 | 13 | 16,162 90.11x21 | 0 | 3 |
| project-file-open | 200 | 1280 | 16,138 57.5x21 | 16,146 90.11x21 | 13 | 16,162 90.11x21 | 0 | 3 |

## S2. The other things an open's end brings

| state | Layers | window | controls over Cancel head | Save top base/head | summary box head | summary over Cancel base/head | first control below Open project base/head |
|---|---|---|---|---|---|---|---|
| declare-line-from-nothing | 260 | 1366 | none | 191/223 | 16,162 228x21 | 13/0 | 146/162 |
| crs-from-nothing | 260 | 1366 | none | -/- | - | - | 793.59/793.59 |
| identity-form-from-nothing | 260 | 1366 | none | -/- | - | - | 1129.59/1129.59 |
| declare-line-from-nothing | 200 | 1366 | none | 212/244 | 16,162 168x42 | 13/0 | 146/162 |
| crs-from-nothing | 200 | 1366 | none | -/- | - | - | 1087.59/1087.59 |
| identity-form-from-nothing | 200 | 1366 | none | -/- | - | - | 1528.59/1528.59 |
| declare-line-from-nothing | 260 | 1280 | none | 191/223 | 16,162 228x21 | 13/0 | 146/162 |
| crs-from-nothing | 260 | 1280 | none | -/- | - | - | 793.59/793.59 |
| identity-form-from-nothing | 260 | 1280 | none | -/- | - | - | 1129.59/1129.59 |
| declare-line-from-nothing | 200 | 1280 | none | 212/244 | 16,162 168x42 | 13/0 | 146/162 |
| crs-from-nothing | 200 | 1280 | none | -/- | - | - | 1087.59/1087.59 |
| identity-form-from-nothing | 200 | 1280 | none | -/- | - | - | 1528.59/1528.59 |
| declare-line-file-open | 260 | 1366 | none | 191/223 | 16,162 228x21 | 13/0 | 146/162 |
| crs-file-open | 260 | 1366 | none | 1157.19/1173.19 | - | - | 793.59/793.59 |
| identity-form-file-open | 260 | 1366 | none | 1769.19/1785.19 | - | - | 1129.59/1129.59 |
| question-file-open | 260 | 1366 | none | 459/475 | - | - | 385/385 |
| not-found-file-open | 260 | 1366 | none | 306/322 | - | - | 261/261 |
| declare-line-file-open | 200 | 1366 | none | 212/244 | 16,162 168x42 | 13/0 | 146/162 |
| crs-file-open | 200 | 1366 | none | 1509.19/1525.19 | - | - | 1087.59/1087.59 |
| identity-form-file-open | 200 | 1366 | none | 2336.19/2352.19 | - | - | 1528.59/1528.59 |
| question-file-open | 200 | 1366 | none | 551/567 | - | - | 448/448 |
| not-found-file-open | 200 | 1366 | none | 369/385 | - | - | 324/324 |
| declare-line-file-open | 260 | 1280 | none | 191/223 | 16,162 228x21 | 13/0 | 146/162 |
| crs-file-open | 260 | 1280 | none | 1157.19/1173.19 | - | - | 793.59/793.59 |
| identity-form-file-open | 260 | 1280 | none | 1769.19/1785.19 | - | - | 1129.59/1129.59 |
| question-file-open | 260 | 1280 | none | 459/475 | - | - | 385/385 |
| not-found-file-open | 260 | 1280 | none | 306/322 | - | - | 261/261 |
| declare-line-file-open | 200 | 1280 | none | 212/244 | 16,162 168x42 | 13/0 | 146/162 |
| crs-file-open | 200 | 1280 | none | 1509.19/1525.19 | - | - | 1087.59/1087.59 |
| identity-form-file-open | 200 | 1280 | none | 2336.19/2352.19 | - | - | 1528.59/1528.59 |
| question-file-open | 200 | 1280 | none | 551/567 | - | - | 448/448 |
| not-found-file-open | 200 | 1280 | none | 369/385 | - | - | 324/324 |

## S2. The identity line, closed and opened (base read before the patches)

| from | Layers | window | line | summary base | summary head | over Cancel base/head (h px) | at Cancel's centre base/head | block base | block head | Save base | Save head | sw/cw base | sw/cw head |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| nothing | 260 | 1366 | closed | 16,146 228x21 | 16,162 228x21 | 13/0 | summary./div.admission-panel | 8,138 244x37 | 8,154 244x37 | 16,191 90.11x21 | 16,223 90.11x21 | 260/260 | 260/260 |
| nothing | 260 | 1366 | opened | 16,146 213x42 | 16,162 213x42 | 13/0 | summary./div.admission-panel | 8,138 229x807.19 | 8,154 229x807.19 | 16,961.19 90.11x21 | 16,993.19 90.11x21 | 245/245 | 245/245 |
| file open | 260 | 1366 | closed | 16,146 228x21 | 16,162 228x21 | 13/0 | summary./div.admission-panel | 8,138 244x37 | 8,154 244x37 | 16,191 90.11x21 | 16,223 90.11x21 | 260/260 | 260/260 |
| file open | 260 | 1366 | opened | 16,146 213x42 | 16,162 213x42 | 13/0 | summary./div.admission-panel | 8,138 229x807.19 | 8,154 229x807.19 | 16,961.19 90.11x21 | 16,993.19 90.11x21 | 245/245 | 245/245 |
| nothing | 200 | 1366 | closed | 16,146 168x42 | 16,162 168x42 | 13/0 | summary./div.admission-panel | 8,138 184x58 | 8,154 184x58 | 16,212 90.11x21 | 16,244 90.11x21 | 200/200 | 200/200 |
| nothing | 200 | 1366 | opened | 16,146 153x42 | 16,162 153x42 | 13/0 | summary./div.admission-panel | 8,138 169x996.19 | 8,154 169x996.19 | 16,1150.19 90.11x21 | 16,1182.19 90.11x21 | 223/185 | 223/185 |
| file open | 200 | 1366 | closed | 16,146 168x42 | 16,162 168x42 | 13/0 | summary./div.admission-panel | 8,138 184x58 | 8,154 184x58 | 16,212 90.11x21 | 16,244 90.11x21 | 200/200 | 200/200 |
| file open | 200 | 1366 | opened | 16,146 153x42 | 16,162 153x42 | 13/0 | summary./div.admission-panel | 8,138 169x996.19 | 8,154 169x996.19 | 16,1150.19 90.11x21 | 16,1182.19 90.11x21 | 223/185 | 223/185 |
| nothing | 260 | 1280 | closed | 16,146 228x21 | 16,162 228x21 | 13/0 | summary./div.admission-panel | 8,138 244x37 | 8,154 244x37 | 16,191 90.11x21 | 16,223 90.11x21 | 260/260 | 260/260 |
| nothing | 260 | 1280 | opened | 16,146 213x42 | 16,162 213x42 | 13/0 | summary./div.admission-panel | 8,138 229x807.19 | 8,154 229x807.19 | 16,961.19 90.11x21 | 16,993.19 90.11x21 | 245/245 | 245/245 |
| file open | 260 | 1280 | closed | 16,146 228x21 | 16,162 228x21 | 13/0 | summary./div.admission-panel | 8,138 244x37 | 8,154 244x37 | 16,191 90.11x21 | 16,223 90.11x21 | 260/260 | 260/260 |
| file open | 260 | 1280 | opened | 16,146 213x42 | 16,162 213x42 | 13/0 | summary./div.admission-panel | 8,138 229x807.19 | 8,154 229x807.19 | 16,961.19 90.11x21 | 16,993.19 90.11x21 | 245/245 | 245/245 |
| nothing | 200 | 1280 | closed | 16,146 168x42 | 16,162 168x42 | 13/0 | summary./div.admission-panel | 8,138 184x58 | 8,154 184x58 | 16,212 90.11x21 | 16,244 90.11x21 | 200/200 | 200/200 |
| nothing | 200 | 1280 | opened | 16,146 153x42 | 16,162 153x42 | 13/0 | summary./div.admission-panel | 8,138 169x996.19 | 8,154 169x996.19 | 16,1150.19 90.11x21 | 16,1182.19 90.11x21 | 223/185 | 223/185 |
| file open | 200 | 1280 | closed | 16,146 168x42 | 16,162 168x42 | 13/0 | summary./div.admission-panel | 8,138 184x58 | 8,154 184x58 | 16,212 90.11x21 | 16,244 90.11x21 | 200/200 | 200/200 |
| file open | 200 | 1280 | opened | 16,146 153x42 | 16,162 153x42 | 13/0 | summary./div.admission-panel | 8,138 169x996.19 | 8,154 169x996.19 | 16,1150.19 90.11x21 | 16,1182.19 90.11x21 | 223/185 | 223/185 |

Boxes inside the opened block (from nothing, window 1366):

| Layers | element | base | head |
|---|---|---|---|
| 260 | p.admission-declare-identity-first-line | 16,196 213x168 | 16,212 213x168 |
| 260 | form.identity-declaration-form | 16,372 213x565.19 | 16,388 213x565.19 |
| 260 | p.identity-declaration-cost-notice | 16,372 213x273 | 16,388 213x273 |
| 260 | fieldset.identity-declaration-candidate-list | 18,653 209x80.59 | 18,669 209x80.59 |
| 260 | legend. | 32,653 181x42 | 32,669 181x42 |
| 260 | label.identity-declaration-candidate | 32,700.59 94.45x21 | 32,716.59 94.45x21 |
| 260 | input. | 37,704.59 13x13 | 37,720.59 13x13 |
| 260 | fieldset. | 18,733.59 209x174.59 | 18,749.59 209x174.59 |
| 260 | legend. | 32,733.59 170.11x21 | 32,749.59 170.11x21 |
| 260 | p.identity-declaration-free-text-hint | 32,760.19 181x84 | 32,776.19 181x84 |
| 260 | label. | 32,852.19 177x42 | 32,868.19 177x42 |
| 260 | input. | 37,856.19 13x13 | 37,872.19 13x13 |
| 260 | input.identity-declaration-free-text | 32,875.19 177x21 | 32,891.19 177x21 |
| 260 | button. | 16,916.19 133.06x21 | 16,932.19 133.06x21 |
| 200 | p.admission-declare-identity-first-line | 16,196 153x210 | 16,212 153x210 |
| 200 | form.identity-declaration-form | 16,414 153x712.19 | 16,430 153x712.19 |
| 200 | p.identity-declaration-cost-notice | 16,414 153x378 | 16,430 153x378 |
| 200 | fieldset.identity-declaration-candidate-list | 18,800 149x122.59 | 18,816 149x122.59 |
| 200 | legend. | 32,800 121x84 | 32,816 121x84 |
| 200 | label.identity-declaration-candidate | 32,889.59 94.45x21 | 32,905.59 94.45x21 |
| 200 | input. | 37,893.59 13x13 | 37,909.59 13x13 |
| 200 | fieldset. | 18,922.59 205x174.59 | 18,938.59 205x174.59 |
| 200 | legend. | 32,922.59 170.11x21 | 32,938.59 170.11x21 |
| 200 | p.identity-declaration-free-text-hint | 32,949.19 177x84 | 32,965.19 177x84 |
| 200 | label. | 32,1041.19 177x42 | 32,1057.19 177x42 |
| 200 | input. | 37,1045.19 13x13 | 37,1061.19 13x13 |
| 200 | input.identity-declaration-free-text | 32,1064.19 177x21 | 32,1080.19 177x21 |
| 200 | button. | 16,1105.19 133.06x21 | 16,1121.19 133.06x21 |

## S3. What stands in the box of the pressed Recover afterwards (4 s after)

| Save before | Layers | pressed base | pressed head | controls in the box, base | controls in the box, head | five points, base | five points, head | answered/buttons/entries head |
|---|---|---|---|---|---|---|---|---|
| no | 260 | 20,296 165.6875x21 | 20,296 165.6875x21 | none | none | centre span.recovery-entry-text a; tl span.recovery-entry-text a; tr span.recovery-entry-text a; bl span.recovery-entry-text a; br li.recovery-entry a | centre span.recovery-entry-text a; tl li.recovery-entry a; tr span.recovery-entry-text a; bl span.recovery-entry-text a; br span.recovery-entry-text a | 1/2/2 |
| no | 200 | 20,338 160x36 | 20,338 160x36 | none | none | centre li.recovery-entry a; tl span.recovery-entry-text a; tr li.recovery-entry a; bl div.recovery-answered a; br div.recovery-answered a | centre span.recovery-entry-text a; tl span.recovery-entry-text a; tr li.recovery-entry a; bl span.recovery-entry-text a; br li.recovery-entry a | 1/2/2 |
| yes | 260 | 20,333 165.6875x21 | 20,349 165.6875x21 | none | none | centre div.recovery-answered a; tl div.recovery-answered a; tr div.recovery-answered a; bl div.recovery-answered a; br div.recovery-answered a | centre div.recovery-answered a; tl div.recovery-answered a; tr div.recovery-answered a; bl div.recovery-answered a; br div.recovery-answered a | 1/2/2 |
| yes | 200 | 20,375 160x36 | 20,391 160x36 | none | none | centre div.recovery-answered a; tl div.recovery-answered a; tr div.recovery-answered a; bl div.recovery-answered a; br div.recovery-answered a | centre div.recovery-answered a; tl span.recovery-entry-text a; tr aside.region-layers; bl div.recovery-answered a; br aside.region-layers | 1/2/2 |

Right after the answer (first frame), controls in the box: save no 260: base none, head none | save no 200: base none, head none | save yes 260: base none, head none | save yes 200: base none, head none

## S4. Sideways scroll in Layers (only states that scroll at base or head)

| state | Layers | window | base | head |
|---|---|---|---|---|
| S2-crs-from-nothing | 200 | 1366 | 214/185 | 214/185 |
| S2-identity-form-from-nothing | 200 | 1366 | 223/185 | 223/185 |
| S2-crs-from-nothing | 200 | 1280 | 214/185 | 214/185 |
| S2-identity-form-from-nothing | 200 | 1280 | 223/185 | 223/185 |
| S2-crs-file-open | 200 | 1366 | 214/185 | 214/185 |
| S2-identity-form-file-open | 200 | 1366 | 223/185 | 223/185 |
| S2-crs-file-open | 200 | 1280 | 214/185 | 214/185 |
| S2-identity-form-file-open | 200 | 1280 | 223/185 | 223/185 |

## Without the anchor rule (deleted in the page; NOT THE HEAD)

| case | T1: old point works | T2: words whole | not whole | field box |
|---|---|---|---|---|
| 1366 Nav open | yes | 13/14, 12/13 | 1:pinned. 2:selection. | 102.97,6.81 291.8x25.38 |
| 1366 Nav closed | yes | 13/14, 12/13 | 1:pinned. 2:selection. | 103.23,6.81 292.91x25.38 |
| 1366 Sel open | yes | 13/14, 12/13 | 1:pinned. 2:selection. | 102.97,6.81 291.8x25.38 |
| 1366 Sel closed | yes | 13/14, 12/13 | 1:pinned. 2:selection. | 103.23,6.81 292.91x25.38 |
| 1280 Nav open | yes | 11/14, 11/13 | 1:feature 1:is 1:pinned. 2:the 2:selection. | 98.22,6.81 272.28x25.38 |
| 1280 Nav closed | yes | 11/14, 11/13 | 1:feature 1:is 1:pinned. 2:the 2:selection. | 98.47,6.81 273.33x25.38 |
| 1280 Sel open | yes | 11/14, 11/13 | 1:feature 1:is 1:pinned. 2:the 2:selection. | 98.22,6.81 272.28x25.38 |
| 1280 Sel closed | yes | 11/14, 11/13 | 1:feature 1:is 1:pinned. 2:the 2:selection. | 98.47,6.81 273.33x25.38 |

## Tests and suites at the head, once

| run | command | exit | count |
|---|---|---|---|
| vitest | npx vitest run App.layout.test.tsx App.command.test.tsx RecoveryOffer.test.tsx StudioLayout.test.tsx | 0 | 4 files, 66 tests, 0 failed |
| command-bar | node e2e/command-bar.mjs | 0 | 15 PASS of 15 results |
| layout | node e2e/layout.mjs | 0 | 13 PASS of 13 results |
| admission-remediation | node e2e/admission-remediation.mjs | 0 | 14 PASS of 14 rows |
| recover | node e2e/recover.mjs | 0 | 5 PASS of 5 rows |

## Pictures: 62 in hl-final-head, 10 in hl-final-base (NOT-HEAD- names are with a rule deleted). Those of the 1366x768 window are to be filed; the others are listed in OUTSIDE.tsv.
