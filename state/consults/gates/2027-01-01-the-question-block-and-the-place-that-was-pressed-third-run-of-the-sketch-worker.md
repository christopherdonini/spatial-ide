THE FIELD USED IS GONE: head 7d1250a867ba84e9e798c3a86b15dc8b6f85c094; product lines +5 -9 against the base; red other than predicted none.
REPORT PATH: state/consults/gates/2027-01-01-the-question-block-and-the-place-that-was-pressed-third-run-of-the-sketch-worker.md

Product difference against the base (PanelQuestion.tsx):
```
@@ -35,7 +35,6 @@ interface Press {
-  control: Element | null;
@@ -51,8 +50,6 @@ function pressedSpan
-  const now = press.control?.isConnected ? press.control.getBoundingClientRect() : null;
-  if (now !== null && now.bottom > panel.top && now.top < panel.bottom) return now;
@@ -60,8 +57,8 @@ export function PanelQuestion
-  /** The question that is placed, the press it was placed from, and the box last used for it, with the panel's top then. */
-  const placedRef = useRef<{ id: number; press: Press | null; used: Press | null } | null>(null);
+  /** The question that is placed, and the press it was placed from. */
+  const placedRef = useRef<{ id: number; press: Press | null } | null>(null);
@@ -94,7 +91,7 @@
-      lastPressRef.current = { control, box: control.getBoundingClientRect(), panelTop: panel.getBoundingClientRect().top };
+      lastPressRef.current = { box: control.getBoundingClientRect(), panelTop: panel.getBoundingClientRect().top };
@@ -119,14 +116,13 @@
-      placed.used = span === null ? null : { control: null, box: span, panelTop: box.top };
-      // One that follows an answered block, or comes while the spot is still off, takes the box last used; any other, the last press.
-      placedRef.current = { id, press: followed === null && off === null ? lastPressRef.current : (placedRef.current?.used ?? null), used: null };
+      // One that follows an answered block, or comes while the spot is still off, takes the press that the one before it was placed from; any other, the last press.
+      placedRef.current = { id, press: followed === null && off === null ? lastPressRef.current : (placedRef.current?.press ?? null) };
```

`tsc --noEmit` exit 0. The two test files whole, 56 of 56 green.
L = the stored box reads the button at each reading. F = `(placedRef.current?.press ?? null)` becomes `lastPressRef.current`.

| Test | Change | Predicted | Seen |
|---|---|---|---|
| T-1 (y 205) | L | red | `the place of the press: 40,213: expected true to be false` |
| T-9 | F | red | `expected [ 'bottom', '597px' ] to deeply equal [ 'top', '528px' ]` |
| P8 | L | red | `at the same place after the list has moved: expected [ false, 'top', '568px' ] to deeply equal [ false, 'top', '528px' ]` |
| Q14 first case | L | red, same end | `the same end: expected 'bottom' to be 'top'` |
| Q14 second case | F | red | `placed from the button pressed before the answered question: expected [ 'bottom', '597px' ] to deeply equal [ 'top', '528px' ]` |
| Q24, first | F | not stated | red: `the third question: expected [ Array(4) ] to deeply equal [ 'top', '528px', '212px', …(1) ]` |
| Q24, second | F | not stated | red: `the note: expected [ 'bottom', '597px', '212px' ] to deeply equal [ 'top', '528px', '212px' ]` |
| P8 at the base file | none | tried for `pins` | red, same words as P8 under L; so T-12 has no `pins` |

P8's new step: with Layers closed, `low` moves 40 px down, from 576..601 to 616..641 (inside `laidOut`, which puts the box back). It is then opened again.
Comments in the tests: the Q14 line about L moved from above the second case to above the first and reworded; one line each added for P8 and T-9. The second case's line already said F.
New sketch: D:/wt-data/sketch-question-0101/r3/sketch.json, T-1 to T-12. Each old text stands once. T-9's change is F. Same base, runners, suites and checks; `setup` empty. r/sketch.json is unchanged.

`git diff --numstat` against the base:
```
70	0	frontends/shell/src/App.recover.test.tsx
135	2	frontends/shell/src/layout/PanelQuestion.test.tsx
5	9	frontends/shell/src/layout/PanelQuestion.tsx
```
The sha256 of the whole difference as `git diff 4799a5dfd… HEAD` prints it is 50641c6347d105b261ba18227ce04aa7a543aedb3ee03d29d0a62033ec5958e4.

**Surprises**
- Q24 turns red in both its cases under F.
- My run script passed 180 s and the tool moved it to the background. Single-file runs took 60 to 74 s, mostly transform time; none timed out and none was run again. I read my own logs in r3, not the task's output file.
- Still untrue and not rewritten: `PanelQuestion.tsx` line 36, "With no control: the box a question was last placed from, for the one that follows it" (now wholly so), and Q23's recorded change in the test file, "let `pressedSpan` always read the box now". The other comments listed in my first report also stand.

**Not established**
- Only the two test files were run; not the other question suites, whose last plain run was at 93725078d.
- The other changes of sketch.json (M-2 to M-8, M-10, M-11) were not run again; I checked only that their old texts stand once.
- Nothing in the app.

End state: status empty at the head above, one new commit with `-s`; floor above on both drives at start and end. Nothing of mine runs.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
