VERDICT: FAIL — the question at an open, turn 1, at 46ce22a26, reviewer: rules of 2.1 held 9 of 11; mutations red 3 of 3; an answered block can stay for good no; a press passes through it no; untrue clauses 5; tests owed now 2; blocking findings 1, of them wording alone 0; files 18, lines 814; a press on Open can pass a running export unasked no; posture (a) changes nothing (b) changes nothing (c) changes nothing

REPORT PATH: state/consults/gates/2026-12-31-the-question-at-an-open-turn-1-its-place-gate-reviewer.md

Read at the detached checkout, 46ce22a26f04aefc63e15c9b6a09eecfab3e7784.

## Correctness: one finding, blocking

**F1. A press on the panel's empty ground, made while the file picker stands, squeezes the question to nothing.** `onPointerDown` in `layout/PanelQuestion.tsx`.
- **The code:** `const control = target.closest("button") ?? target;`. The rule speaks of the last pressed *control*; the code takes any element. For the empty ground of Layers the target is the `aside` itself, so there is no room on either side and the greatest height is 0.
- **Probe:** in P2 the press on `.low` was changed to `press("aside.region-layers")`. Result: `expected [ 'bottom', '0' ] to deeply equal [ 'top', '528px' ]`. Log: probe-panel-press2.log.
- **What the user would see, by reading `look.css` with the suite's measured boxes at 1366x768, not seen in the app:**
  - The block is only its padding and edge, 18 px high, and the text's box is 0.
  - Keep starts at about y 719, over the status bar.
  - Cancel starts at about y 748. At 200 px wide it is 36 px high, so it passes the window's edge at 768.
  - That breaks "the buttons are always shown", section 1's "stands inside the visible Layers panel" and section 5's stop 1.
- **How it is reached:** an export runs, Open is pressed, the empty part of Layers (or its scrollbar) is clicked while the picker stands, a file is picked. No timing is needed.
  - `binding_pick_file` and `binding_pick_project_folder` set no parent, unlike the Save picker.
  - Whether the window then takes input has not been shown by a run. The form says "The rules hold either way"; they do not.
  - AR1 tells the operator to click in the app's window at that moment.
- **Harm:** no data is lost. The export runs on, and the focus is on the block, so Escape keeps.
- **What settles it:** `const control = target.closest("button"); if (control === null) return;`, plus a test that presses the ground after a button. I tried this line with `press("aside.region-layers")` added after each `press(".low")`: 4 of 4 pass, each at its old place. Log: probe-cure.log.

## The fourteen answers

**1. Section 2.1**

| Rule | At this head |
|---|---|
| Which end | holds |
| Last press | **differs, F1** |
| Height | **differs, F1**; else holds, read again at a resize |
| What moves | holds; no write to `scrollTop` |
| Identity | holds |
| Layers closed | holds: opens with one row, hides and comes back |
| Standing question | holds as placed. If the user then scrolls the panel, the control can pass under the block; the form has no rule for that |
| When an answered block goes | holds |
| Focus | holds |
| Styles | holds; `styles.css` unchanged |
| Slot for Open | holds |

**2. The answered block.** No press passes: it stays in the document above the panel, with both handlers empty. It cannot stay for good.
- **Pointer leaves the window from inside it:** it stays until the next move outside it, press outside it, or key.
- **Touch or pen:** it stays until the next press outside it or a key.
- **Panel changes size:** its height is not read again once answered; no harm found.
- **Layers closed:** by pointer, the move to the toggle ends it first; by chord, the key does.
- **Second question:** it takes the place with live buttons. That is turn 2's rule.
- **Too early:** no way found. The buttons are not replaced at the answer, and the box keeps its size.

**3. Tests.** Base: 52 of 52, `tsc --noEmit` exit 0. My three mutations, each put back by checkout, status empty after:
- **P3,** `PanelQuestion.tsx`: `if (blockRef.current?.contains(event.target as Node)) setAnsweredId(null);` (the `!` taken out). Red: "a move inside the block: expected null not to be null".
- **P4,** `StudioLayout.tsx`: the line `if (!state.layers.open) apply(…)` became `// not opened`. Red: "Layers is open: expected true to be false".
- **P5,** `PanelQuestion.tsx`: `if (placedRef.current === null) {`. Red: "placed from the control pressed last: expected [ 'top', '528px' ] to deeply equal [ 'bottom', '597px' ]"; P6 red too.

P1, P2 and P6: read, each fails for its reason. E1 and E2: the m10 logs show 26 cells and E2 passed, and both mutated runs red at the named check. Recover 5, selection 18 with 1 skip, reopen 12, all in their logs.

**4. No assertion weakened.** The question's words, the `cancel()` loop and its moment are unchanged. "A question stands" is still what the class means. In `App.selection.test.tsx` only RB12c's comment changed. The files of UB13 and RC8 are not in the diff.

**5. The four small rules**

| Rule | Built here | Test |
|---|---|---|
| Dismissed re-link picker | no | with turn 2 |
| Press inside the block | yes | with turn 2, beside Q14. With the line taken out, 37 of 37 stay green |
| S6 beside a standing question | no | with turn 2 |
| Closing or opening Layers under a question | yes, for the question | **owed now.** With `hidden={false}`, 51 of 51 stay green |

The second test owed now is F1's.

**6. Words.** See W1 to W3. The Console registry's comment, `e2e/README.md` and item 76 are true; its bullet 14 and that bullet's source clause are rightly gone. Items 76 (bullet 11), 88, 89 and 113 stay true after this turn. Elsewhere only the comment in `styles.css` becomes untrue, as the form accepts.

**7. Section 8.** Items 5, 7, 8, 10 and 11: none met. In F1 the buttons lie over the status bar, not the map.

**8. The human's three rules**
- **Records beside the button:** the question uses no records of the map and shows no count; its words are unchanged.
- **Scrolling:** the scrolling text holds no control.
- **The map:** the block lies over Layers. A closed Layers opens as its toggle opens it, which narrows the map; nothing sets centre or scale.

**9. Posture.** (a) docs/09: changes nothing. (b) Admission of a consumer: changes nothing. (c) What the page may call: changes nothing. **The hook:** a plain `vite build` of this head, made by me, holds neither `e2eSupplyOpenFile` nor `__SPATIAL_E2E__`, and does hold `open-during-export-keep`.

**10. Size.** 789 added, 25 removed, 18 files; the stop is 820. The suite has 280 lines against 170, past its third: class 8, as ruled. All others are within a third (`PanelQuestion.tsx` 153 of 125, `OpenDuringExportAsk.tsx` 13 of 10, `look.css` 50 of 45, walkthrough 10 of 8). Six lines are left; F1's cure with both tests will likely pass that.

**11. The press with no question.** It cannot pass a running export.
- `runExport` reports the run in the same turn as the Export click, before the Save picker answers. `handleExportRunning` stores it at once and drops it only when its outcome is in. `confirmOpen` reads that store after the picker. A panel that can export always has a dataset, so the early return there is not met.
- An export refused or ended before the press leaves no run. The file then opens unasked and the suite's wait of 10 s ends, exactly as printed in report 3.
- **The printed words explain it:** "the view changed after the summary was shown" comes from `scopeRefusal`, which returns before `runExport`, so no run ever stood. The `publish.cancelled` refusals come after the suite's own Cancel, once the question was answered.
- The first case (report 2) printed nothing of its export. It fits, but is not proved.
- By ADV-2026-12-31-16 item 4 the node is the suite's.
- **Limit:** the store is the page's own, so a reloaded page knows no earlier run. This turn does not change that.

**12. The start that fails.** Sound by reading.
- It tells apart a page that does not answer, an empty root, a missing header, a missing hook and a hook without `openPath`.
- It prints lengths, not text. The picture can show the fixtures' names in the list.
- It stops only the process tree it started; an app already listening fails earlier and is left alone.
- Two gaps, both told by the worker: `debug port answers` is now read after the stop, and a failure inside `attachOrLaunch` stays uncovered.

**13. Readings 2 to 6:** all in the form's meaning.
- **Equal room, bottom:** yes; P1 names the case.
- **Text not reached by Tab:** yes ("Tab reaches the first button"). In a small window a keyboard user cannot scroll a cut text; suggestion for turn 2.
- **Focus back after Escape alone:** yes. After a button answered by key the focus falls to the page; suggestion.
- **Focus to the map when Layers closes:** yes, as for any closed region.
- **setViewportSize:** acceptable; AR1 covers a real window.

**14. Item 133**

| Clause | Finding |
|---|---|
| The bold sentence | true |
| The export finished before the cancel could stop it | true, `lateCancelOutcome` |
| The line says so and names the bundle | true, `LateCancelStatement` |
| It stands below the lists in Layers | true |
| Seen only after scrolling where the lists are long | true |
| "now stands beside the button you pressed" | **untrue, W1** |

## Documentation: fixed before the merge, none blocks

None is the human's wording.

**W1. `KNOWN-LIMITATIONS.md`, item 133**
- OLD: `The question itself now stands beside the button you pressed.`
- NEW: `The question itself stands at the top or the bottom of the visible Layers panel.`
- Check: for Open at 1280x800 the button ends at y 101 and the block starts at 391 (200 px) or 496 (260 px). After a key it stands at the bottom, whatever was pressed. Top or bottom: `placeQuestion`. Visible panel: the grid area `layers`. True once F1 is cured.

**W2. `MANUAL-WALKTHROUGH.md`, AR1**
- OLD: `the question stands in the Layers panel beside the button, neither over it nor over the map, and nothing below it has answered.`
- NEW: `the question stands at the bottom of the Layers panel, its text and both its buttons in the window, neither over the button nor over the map, and nothing below it has answered.`
- Check: every Open cell of E1 lies at the bottom with both buttons in the window. A click on the map while the picker stands also gives the bottom.
- AR1 should also name a click on the empty part of Layers.

**W3. Three comments say "beside the pressed control";** the first adds "never over it". After a key the block stands at the bottom and can lie over the control.
- `PanelQuestion.tsx`, OLD: `in the visible Layers panel, beside the pressed control and never over it (` NEW: `in the visible Layers panel, at the end away from the last pressed control, or at the bottom when no press is held (`
- `OpenDuringExportAsk.tsx`, OLD: `beside the pressed control in the Layers panel, never over the map (rule 11)` NEW: `at the top or the bottom of the visible Layers panel, never over the map (rule 11)`
- `look.css`, OLD: `stands in the Layers panel, beside the pressed control (` NEW: `stands at the top or the bottom of the Layers panel (`
- Check for all three: `placeQuestion`, and `lastPressRef` set to null at a key or a press outside the panel.

## Not checked, and what I did beside the order
- **CI:** the file arrived and lists nine jobs, all success, but names no commit. I did not rest on it. The whole vitest at this head is therefore not confirmed by me.
- F1's picture in the app; whether the window takes input under the picker; macOS and Linux; main's later changes. No audit log was opened.
- My first test run failed because the generated `NOTICE.txt` was missing. Making it calls cargo, so I put a one-line stand-in at that git-ignored path. It is still there.
- The plain `vite build` was not in the order. It went to my log folder and I deleted its output.
- One search of mine ran past its limit in the background. It has ended, and I did not open its output.
- The checkout is at the head with an empty status. Nothing of mine runs. My logs are in D:/wt-data/ask-t1-1231/gate/r.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
