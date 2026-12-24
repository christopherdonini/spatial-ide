Several features under the pointer: the fourteen places that both form gates correct, with both wordings, set side by side by the custodian's script for the advisor's ruling. Every text below is a byte copy from the two filed reports (`state/consults/gates/2026-12-22-several-features-under-the-pointer-form-gate-architect.md` and `state/consults/gates/2026-12-22-several-features-under-the-pointer-form-gate-reviewer.md`); the custodian chooses none.

## 1. K1 and C27

The form's text
```
- ADV-2026-12-22-06, items 2, 4 and 6: the settled choices, this form's contents, and the node this piece closes.
```

The architect's, K1
```
- ADV-2026-12-22-06, items 2, 4 and 6: the settled choices, this form's contents, and the node this piece closes.
- ADV-2026-12-22-12: the behaviour as ruled, the open points, who words Amendment 5 and the strings, and KNOWN-LIMITATIONS item 60, which waits for the human's word.
```

The reviewer's, C27
```
- ADV-2026-12-22-06, items 2, 4 and 6: the settled choices, this form's contents, and the node this piece closes.
- ADV-2026-12-22-12: the draft's fourteen open points ruled, the strings, and the texts of the human's that change only on their word.
```

## 2. K6 and C2

The form's text
```
- `readPick(deps, x, y, depth)` gives the distinct features in the pick's order, and whether the pick ended. When a pass at the hover's depth did not end and holds one id only, it picks again at the click's depth.
```

The architect's, K6
```
- `readPick(deps, x, y, depth)` gives the distinct features in the pick's order, and whether the pick ended, reached its limit or left something out. When a pass at the hover's depth reached its limit and holds fewer than two ids, it picks again at the click's depth, and that second look is the one the hover answers from.
```

The reviewer's, C2
```
- `readPick(deps, x, y, depth)` gives the distinct features in the pick's order, and whether the pick ended. When a pass at the hover's depth did not end and holds fewer than two ids, it picks again at the click's depth. On a polygon open below the pixel rule one object with a resident batch is enough for the refusal: no ordinal is resolved and no second look is taken.
```

## 3. K7 and C3

The form's text
```
- `WorkingCanvas.tsx`: `pickPassAt` replaces `pickCandidateAt`. An object whose layer has no resident batch is left out, and the pass then does not count as ended. `onHover`, the settle re-pick and the tap all use it. The component holds the open list and renders `PickList` beside the canvas, inside `.canvas-container`. The pixel never leaves the module (ADR-010 rule 1).
```

The architect's, K7
```
- `WorkingCanvas.tsx`: `pickPassAt` replaces `pickCandidateAt`. An object whose layer has no resident batch is left out, and the pass then does not count as ended. `onHover`, the settle re-pick and the tap all use it. When the pointer is not on the canvas (`isPointerOnCanvas`), `onHover` clears the readout and runs no pick. The component holds the open list and renders `PickList` beside the canvas, inside `.canvas-container`. The pixel never leaves the module (ADR-010 rule 1).
```

The reviewer's, C3
```
- `WorkingCanvas.tsx`: `pickPassAt` replaces `pickCandidateAt`. An object whose layer has no resident batch is left out, and the pass then does not count as ended. `onHover`, the settle re-pick and the tap all use it. When deck reports the pointer off the canvas (`isPointerOnCanvas` is false), `onHover` runs no pick and the readout clears. The component holds the open list and renders `PickList` beside the canvas, inside `.canvas-container`. The pixel never leaves the module (ADR-010 rule 1).
```

## 4. K14 and C5

The form's text
```
It opens only from a click whose answer is `several`, and only while `choiceLine` is not null. It closes on each event of the draft's section 2.5, copied here by script. Opening emits `several` once. A choice emits one `feature` and closes the list.
```

The architect's, K14
```
It opens only from a click whose answer is `several`, and only while `choiceLine` is not null. The click's answer is emitted once whether or not the list opens, so a click after the session ended still gets the session-ended answer. A choice emits one `feature` and closes the list. The canvas learns of a change of tool, mode or pin by a changed `choiceLine`. A change that leaves that line the same changes nothing a choice does; the press or the moved focus that made it closes the list.

Data may leave the map while the list stands. A choice then does what a click made just before would have done, because each item's pick, bounds, row and filter were copied at the click.

It closes on each of these events, copied by script from section 2.5 of the draft:
```

The reviewer's, C5
```
It opens only from a click whose answer is `several`, and only while `choiceLine` is not null. It closes on each event of the draft's section 2.5, copied here by script. Opening emits `several` once. A choice emits one `feature` and closes the list. A change of device pixel ratio is seen by a listener of the component's own, not by deck's `onResize`. A tile that is dropped or replaced while the list stands does not close it: each entry carries what a click at the moment of opening carried, and a choice does what that click would have done.
```

## 5. K17 and C18

The form's text
```
| E-SF-SAME-PLACE | ids 11 and 12: the hover says several and names none; the list shows both and the number; choosing each inspects that id | hover depth 1 |
```

The architect's, K17
```
| E-SF-SAME-PLACE | ids 11 and 12: the hover says several and names none; the list shows both and the number; choosing each inspects that id | keep only the first candidate in `readPick` |
```

The reviewer's, C18
```
| E-SF-SAME-PLACE | ids 11 and 12: the hover says several and names none; the list shows both and the number; choosing each inspects that id | read deck's own `info.index` in `onHover` |
```

## 6. K20 and C19

The form's text
```
| E-SF-STILL | opening the list: the canvas rectangle, the camera and the scroll position of every panel are unchanged | call `fitToExtent` on opening |
```

The architect's, K20
```
| E-SF-STILL | opening the list, in the middle of the map and near its lower right corner: the canvas rectangle, the camera and the scroll position of every panel are unchanged, and the list lies whole inside the map | call `fitToExtent` on opening |
```

The reviewer's, C19
```
| E-SF-STILL | after a pan and a zoom away from the fitted view, opening the list: the canvas rectangle, the camera and the scroll position of every panel are unchanged | call `fitToExtent` on opening |
```

## 7. K21 and C20

The form's text
```
| E-SF-CLOSE | Escape; a press elsewhere; a pan; an applied filter; another open: no list afterwards | remove the close in `clearAllTiles` |
```

The architect's, K21
```
| E-SF-CLOSE | Escape; a press elsewhere; a pan; an applied filter; another open: no list afterwards | ignore Escape in `PickList` |
```

The reviewer's, C20
```
| E-SF-CLOSE | Escape; a press elsewhere; a wheel notch on the map beside the list, with no press; a pan; an applied filter; another open: no list afterwards | remove the close in `onViewStateChange` (seen at the wheel notch) |
```

## 8. K23 and C21

The form's text
```
**Predicted:** every existing unit test passes with only the edits named in section 0's companion table (the draft's 1.3). `e2e:selection`, `e2e:regression` and `e2e:attributes` pass unedited.
```

The architect's, K23
```
**Predicted:** every existing unit test passes with only the edits named in part 1.3 of `state/drafts/2026-12-22-several-features-under-the-pointer-hover-and-click-form-architect-draft.md`. `e2e:selection`, `e2e:regression` and `e2e:attributes` pass unedited.
```

The reviewer's, C21
```
**Predicted:** every existing unit test passes with only the edits named in section 1.3 of `state/drafts/2026-12-22-several-features-under-the-pointer-hover-and-click-form-architect-draft.md`. `e2e:selection`, `e2e:regression` and `e2e:attributes` pass unedited.
```

## 9. K24 and C26

The form's text
```
**On a miss:** the piece stops and the figures are recorded. Neither the limit nor the depth is tuned. The prepared fallback runs our pick only when the pointer rests for `HOVER_REPICK_SETTLE_MS` and shows nothing while it moves, never the topmost id. It is built only after the advisor's word.
```

The architect's, K24
```
**On a miss of the hover's limit:** the piece stops and the figures are recorded. Neither the limit nor the depth is tuned. The prepared fallback runs our pick only when the pointer rests for `HOVER_REPICK_SETTLE_MS` and shows nothing while it moves, never the topmost id. It is built only after the advisor's word.

**On a miss of the click's limit:** the figures are recorded and go to the advisor. By itself it stops nothing (ADV-2026-12-22-12 item 2).
```

The reviewer's, C26
```
**On a miss of the hover's limit:** the piece stops and the figures are recorded. Neither the limit nor the depth is tuned. The prepared fallback runs our pick only when the pointer rests for `HOVER_REPICK_SETTLE_MS` and shows nothing while it moves, never the topmost id. It is built only after the advisor's word. **On a miss of the click's limit:** the figures go to the advisor, and the miss stops nothing by itself (ADV-2026-12-22-12 item 2).
```

## 10. K25 and C28

The form's text
```
**Documents, not counted:** `canvas/PICKING.md`, `KNOWN-LIMITATIONS.md`, `frontends/shell/MANUAL-WALKTHROUGH.md`, `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` (the ruled amendment, appended), `frontends/shell/RESULTS.md`, this form.
```

The architect's, K25
```
**Documents, not counted:** `canvas/PICKING.md`, `KNOWN-LIMITATIONS.md`, `QUICKSTART.md`, `frontends/shell/MANUAL-WALKTHROUGH.md`, `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` (the ruled amendment, appended), `frontends/shell/RESULTS.md`, this form.
```

The reviewer's, C28
```
**Documents, not counted:** `canvas/PICKING.md`, `KNOWN-LIMITATIONS.md` (item 60 only by the human's word, section 7.1), `frontends/shell/MANUAL-WALKTHROUGH.md`, `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` (the ruled amendment, appended), `frontends/shell/RESULTS.md`, this form.
```

## 11. K26 and C29

The form's text
```
- KNOWN-LIMITATIONS items **36**, **38**, **52** and **60**, and one new item at the next free number for the limits, the features that are not drawn, and the keyboard. Each changed sentence is in the scope above. Item 60 is the human's wording.
```

The architect's, K26
```
- KNOWN-LIMITATIONS items **36**, **38** and **52**, and one new item at the next free number for the limits, the features that are not drawn, the keyboard, and a pick made while the drawing buffer is smaller than the map, which can miss a feature. Each changed sentence is in the scope above.
- KNOWN-LIMITATIONS item **60** is the human's wording. The build does not touch it. Its last sentence, on items 36 and 38, becomes untrue with this piece. The advisor drafts the replacement, and the merge waits for the human's word on it (ADV-2026-12-22-12 item 4).
- The "confirming" marker is the human's wording. This piece shows it after sentences that name no id. That goes to the human before the merge (ADV-2026-12-22-12 item 5).
```

The reviewer's, C29
```
- KNOWN-LIMITATIONS items **36**, **38** and **52**, and one new item at the next free number for the limits, what they count, the features that are not drawn, and the keyboard. Each changed sentence is in the scope above.
- Item **60** is the human's wording, and its last sentence becomes untrue. The build worker does not touch it. The advisor drafts its replacement for the human (ADV-2026-12-22-12 item 4).
```

## 12. K28 and C30

The form's text
```
13. A string that differs from the ruled table.
```

The architect's, K28
```
13. A string that differs from the ruled table.
14. A change to KNOWN-LIMITATIONS item 60, or to any other text that is the human's wording, without their word.
```

The reviewer's, C30
```
13. A string that differs from the ruled table.
14. A changed byte of KNOWN-LIMITATIONS item 60, or of any other text of the human's, without their word.
```

## 13. K29 and C31

The form's text
```
**Four gates.** Before code: reviewer and architect on this form. After code: reviewer and architect on the build. No code before both form gates pass and the advisor has ruled ADR-028 Amendment 5 and the strings.
```

The architect's, K29
```
**Four gates.** Before code: reviewer and architect on this form. After code: reviewer and architect on the build. No code before both form gates pass and the advisor has ruled ADR-028 Amendment 5 and the strings. The merge waits for the human's word on KNOWN-LIMITATIONS item 60 and on every text of theirs that this piece changes or shows differently.
```

The reviewer's, C31
```
**Four gates.** Before code: reviewer and architect on this form. After code: reviewer and architect on the build. No code before both form gates pass and the advisor has ruled ADR-028 Amendment 5 and the strings. The merge waits for the human's word on item 60, and on any other text or string of theirs that the diff changes or shows differently (ADV-2026-12-22-12 items 4 and 5).
```

## 14. K35 and C1

The form's text
```
The table "The rule" of the draft this form is cut from (its section 2.1), copied here by script at the commit.
```

The architect's, K35
```
The table "The rule" of the draft this form is cut from (its section 2.1), with the corrections of the architect's form gate.
```

The reviewer's, C1
```
The table "The rule" of the draft this form is cut from (its section 2.1), copied here by script at the commit. The rows are read from the top: the first that fits answers.
```

## Places only one gate corrects

- The architect: K2, K3, K4, K5, K8, K9, K10, K11, K12, K13, K13, K15, K16, K18, K19, K22, K27, K30, K31, K32, K33, K34.
- The reviewer: C4, C6, C7, C8, C9, C10, C11, C12, C13, C14, C15, C16, C17, C22, C23, C24, C25.

## The sentence of the quick start

The architect's gate asks whose words the sentence on hovering in `QUICKSTART.md`, section 3, is. By the record it is a document sentence: it came in with commit 64a3babca of 2026-09-13, whose message says that the hover sentences were taken byte-exact from the code, and a search of the directives, of the open decisions and of their archive found no line in which the human words it.
