# What the sketch of the-question-in-the-panel-can-grow-over-the-pressed-point-in-a-very-small-window shows

Written by scripts/plan/sketch-facts.mjs. Base 4799a5dfd1d3620cb03f10d29c1a136ee3220922. The sketch is 3 files, diff sha256 50641c6347d105b261ba18227ce04aa7a543aedb3ee03d29d0a62033ec5958e4. It is thrown away: these are facts of the sketch and not of the build. No time was measured.

## Tests (12)

| Test | File | What it holds | At the base | Mutation, and what it did |
|---|---|---|---|---|
| T-1 `press place, small panel: a button that moved before the block was placed leaves the place of the press uncovered` | `frontends/shell/src/layout/PanelQuestion.test.tsx` | small panel: a move before the placing does not bring the block over the press | **red**: `AssertionError: the place of the press: 40,213: expected true to be false // Object.is equality` | M-1, the pressed button's box is read as the button is now, not as it was at the press: **red**, `AssertionError: the place of the press: 40,213: expected true to be false // Object.is equality` |
| T-2 `press place, ordinary panel: a button that moved down under a standing question changes neither its end nor its height` | `frontends/shell/src/layout/PanelQuestion.test.tsx` | ordinary panel: same end and height after a report | **red**: `AssertionError: expected [ 'top', '325px' ] to deeply equal [ 'bottom', '339px' ]` | M-2, the pressed button's box is read as the button is now, not as it was at the press: **red**, `AssertionError: expected [ 'top', '325px' ] to deeply equal [ 'bottom', '339px' ]` |
| T-3 `press place: a button that moved up under a standing question leaves the place of the press uncovered` | `frontends/shell/src/layout/PanelQuestion.test.tsx` | a button moved up leaves the place of the press clear | **red**: `AssertionError: the place of the press: 113,720: expected true to be false // Object.is equality` | M-3, the pressed button's box is read as the button is now, not as it was at the press: **red**, `AssertionError: the place of the press: 113,720: expected true to be false // Object.is equality` |
| T-4 `press place: the block does not jump at a report after the pointer has left and the list has moved` | `frontends/shell/src/layout/PanelQuestion.test.tsx` | no jump once the pointer has left | **red**: `AssertionError: expected [ 'top', '592px' ] to deeply equal [ 'top', '528px' ]` | M-4, the pressed button's box is read as the button is now, not as it was at the press: **red**, `AssertionError: expected [ 'top', '592px' ] to deeply equal [ 'top', '528px' ]` |
| T-5 `press place: the pointer rests on the Discard question's Keep, the list moves up, and the click still answers Keep` | `frontends/shell/src/App.recover.test.tsx` | Keep stays under the resting pointer, through the real App | **red**: `AssertionError: and still does after the report: expected <button type="button" …(1)></button> to be <button type="button" …(1)></button> // Object.is equality` | M-5, the pressed button's box is read as the button is now, not as it was at the press: **red**, `AssertionError: and still does after the report: expected <button type="button" …(1)></button> to be <button type="button" …(1)></button> // Object.is equality` |
| T-6 `press place: a question about changes, with the list moved before it came, is placed from the press` | `frontends/shell/src/layout/PanelQuestion.test.tsx` | an open's question is placed from the press | **red**: `AssertionError: the place of the press: 40,424: expected true to be false // Object.is equality` | M-6, the pressed button's box is read as the button is now, not as it was at the press: **red**, `AssertionError: the place of the press: 40,424: expected true to be false // Object.is equality` |
| T-7 `press place: the block goes with the panel's own top when the window moves it` | `frontends/shell/src/layout/PanelQuestion.test.tsx` | the stored box is shifted with the panel's top | **green**, and stays | M-7, the stored box is not shifted with the panel's top: **red**, `AssertionError: expected [ 'top', '468px' ] to deeply equal [ 'top', '528px' ]` |
| T-8 `press place: a press by key still puts the question at the bottom, through a report` | `frontends/shell/src/layout/PanelQuestion.test.tsx` | a press by key forgets the pointer's press | **green**, and stays | M-8, a key does not forget the last press: **red**, `AssertionError: expected [ 'top', '528px' ] to deeply equal [ 'bottom', '672px' ]` |
| T-9 `press place: a question that follows an answered one stays put when the list then moves` | `frontends/shell/src/layout/PanelQuestion.test.tsx` | a following question stands where the answered one stood | **green**, and stays | M-9, a following question is placed from the last press: **red**, `AssertionError: expected [ 'bottom', '597px' ] to deeply equal [ 'top', '528px' ]` |
| T-10 `press place: a project's Recover leaves the Discard question of the start's list standing` | `frontends/shell/src/App.recover.test.tsx` | a project's Recover drops only its own list's question | **green**, and stays | M-10, a list drops any Discard question, not its own alone: **red**, `AssertionError: the start's question still stands: expected null not to be null` |
| T-11 `press place: a lower panel reported by its observer alone gives the block a new height` | `frontends/shell/src/layout/PanelQuestion.test.tsx` | the panel's observer places the block again | **green**, and stays | M-11, the panel is not observed: **red**, `AssertionError: expected [ 'top', '528px' ] to deeply equal [ 'top', '452px' ]` |
| T-12 `P8: Layers closed under a question: the block is hidden and nothing is answered; opened again, the same block at the same place` | `frontends/shell/src/layout/PanelQuestion.test.tsx` | Layers opened again after the list moved: the question stands where it stood | **red**: `AssertionError: at the same place after the list has moved: expected [ false, 'top', '568px' ] to deeply equal [ false, 'top', '528px' ]` | M-12, the pressed button's box is read as the button is now, not as it was at the press: **red**, `AssertionError: at the same place after the list has moved: expected [ false, 'top', '568px' ] to deeply equal [ false, 'top', '528px' ]` |

## Suites

- question-suites: 250 tests, 0 red

## Checks

- typecheck: exit 0

## Files and size: 221 lines, 14 of them outside tests

| File | Added | Removed |
|---|---|---|
| `frontends/shell/src/App.recover.test.tsx` | 70 | 0 |
| `frontends/shell/src/layout/PanelQuestion.test.tsx` | 135 | 2 |
| `frontends/shell/src/layout/PanelQuestion.tsx` | 5 | 9 |

## New texts in product code (0)

None.

## The mutations, exactly

M-1, in `frontends/shell/src/layout/PanelQuestion.tsx`:

````diff
-lastPressRef.current = { box: control.getBoundingClientRect(), panelTop
+lastPressRef.current = { box: { get top() { return control.getBoundingClientRect().top; }, get bottom() { return control.getBoundingClientRect().bottom; } }, panelTop
````

M-2, in `frontends/shell/src/layout/PanelQuestion.tsx`:

````diff
-lastPressRef.current = { box: control.getBoundingClientRect(), panelTop
+lastPressRef.current = { box: { get top() { return control.getBoundingClientRect().top; }, get bottom() { return control.getBoundingClientRect().bottom; } }, panelTop
````

M-3, in `frontends/shell/src/layout/PanelQuestion.tsx`:

````diff
-lastPressRef.current = { box: control.getBoundingClientRect(), panelTop
+lastPressRef.current = { box: { get top() { return control.getBoundingClientRect().top; }, get bottom() { return control.getBoundingClientRect().bottom; } }, panelTop
````

M-4, in `frontends/shell/src/layout/PanelQuestion.tsx`:

````diff
-lastPressRef.current = { box: control.getBoundingClientRect(), panelTop
+lastPressRef.current = { box: { get top() { return control.getBoundingClientRect().top; }, get bottom() { return control.getBoundingClientRect().bottom; } }, panelTop
````

M-5, in `frontends/shell/src/layout/PanelQuestion.tsx`:

````diff
-lastPressRef.current = { box: control.getBoundingClientRect(), panelTop
+lastPressRef.current = { box: { get top() { return control.getBoundingClientRect().top; }, get bottom() { return control.getBoundingClientRect().bottom; } }, panelTop
````

M-6, in `frontends/shell/src/layout/PanelQuestion.tsx`:

````diff
-lastPressRef.current = { box: control.getBoundingClientRect(), panelTop
+lastPressRef.current = { box: { get top() { return control.getBoundingClientRect().top; }, get bottom() { return control.getBoundingClientRect().bottom; } }, panelTop
````

M-7, in `frontends/shell/src/layout/PanelQuestion.tsx`:

````diff
-const shift = panel.top - press.panelTop;
+const shift = 0;
````

M-8, in `frontends/shell/src/layout/PanelQuestion.tsx`:

````diff
-document.addEventListener("keydown", onKeyDown, true);
+void onKeyDown;
````

M-9, in `frontends/shell/src/layout/PanelQuestion.tsx`:

````diff
-(placedRef.current?.press ?? null)
+lastPressRef.current
````

M-10, in `frontends/shell/src/App.tsx`:

````diff
-if (ask?.kind !== "discard" || ask.list !== list) return;
+if (ask?.kind !== "discard") return;
````

M-11, in `frontends/shell/src/layout/PanelQuestion.tsx`:

````diff
-observer?.observe(panel);
+void observer;
````

M-12, in `frontends/shell/src/layout/PanelQuestion.tsx`:

````diff
-lastPressRef.current = { box: control.getBoundingClientRect(), panelTop
+lastPressRef.current = { box: { get top() { return control.getBoundingClientRect().top; }, get bottom() { return control.getBoundingClientRect().bottom; } }, panelTop
````

## PROBLEMS: none

## To read: nothing


---

*Filed by the custodian as the script gave it, unchanged.*
