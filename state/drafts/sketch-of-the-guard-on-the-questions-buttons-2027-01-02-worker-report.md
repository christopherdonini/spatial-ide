STOPPED: a standing test goes red. This takes the place of the interim "ready for the hold". No hold was asked; do not keep the machine for me.

REPORT PATH: state/drafts/sketch-of-the-guard-on-the-questions-buttons-2027-01-02-worker-report.md

**1. Where it stopped**
- Red: `src/App.recover.test.tsx` > "press place: the pointer rests on the Discard question's Keep, the list moves up, and the click still answers Keep". The question stays, both buttons grey.
- Why (my reading): the test's events carry no screen coordinates, so all are 0. The point seen before then works out as the present point, no button is ever "come onto", and the click on Keep is stopped.
- Run on that one test: passes at base 7c003311e; passes with the change if the point before comes from page coordinates (`D:/wt-data/sketch-keep-0102/r/logs/why-red.log`). Part of my context around that run is no longer visible to me; I rely on the log, and git is clean.
- The rules in conflict: way 5 item 4 (screen coordinates) and "no standing test changes".
- For the form: either that test gets screen coordinates (by reading it then passes; not run), or item 4 is given up. The architect's "no standing test turns red" does not hold as built.
- The order's item 2 omits a clause that ways.md has: "while the last seen point lies in that button's present box". I built with it.

**2. Commit and difference**
3126a1656, one file, `frontends/shell/src/layout/PanelQuestion.tsx`, +26 -1:
```
+  /** The screen point of the pointer last seen, null before one is seen and once it has left the window; and the button of the question that the pointer came onto and has not been seen off. */
+  const screenRef = useRef<{ screenX: number; screenY: number } | null>(null);
+  const cameRef = useRef<Element | null>(null);
   [in onPointer, after pointerRef is set]
+      const from = screenRef.current;
+      screenRef.current = { screenX: event.screenX, screenY: event.screenY };
+      const button = blockRef.current?.contains(event.target as Node) ? (event.target as Element).closest("button") : null;
+      // Where the point seen before lies in the page as it is now, by the screen: a window that moved is no move of the pointer.
+      const before = from && { clientX: event.clientX - event.screenX + from.screenX, clientY: event.clientY - event.screenY + from.screenY };
+      if (button === null || before === null || !within(button.getBoundingClientRect(), before)) cameRef.current = button;
+      else if (cameRef.current !== button) cameRef.current = null;
     };
+    // A pointer that leaves the window counts as outside every button.
+    const onPointerOut = (event: MouseEvent) => {
+      if (event.relatedTarget === null) screenRef.current = null;
     };
   [listeners]
+    document.addEventListener("pointerout", onPointerOut, true);
+      document.removeEventListener("pointerout", onPointerOut, true);
   [at a new question]
+      cameRef.current = null;
   [in onClickCapture, after byPointer]
+        // A button under a pointer that did not come onto it was brought there by the page: it is not answered, and is off until the pointer leaves it.
+        const box = button.getBoundingClientRect();
+        if (byPointer && cameRef.current !== button && within(box, pointerRef.current)) {
+          event.preventDefault();
+          event.stopPropagation();
+          setOff({ height: event.currentTarget.getBoundingClientRect().height, spot: box });
+          return;
+        }
-        answeredRef.current = byPointer ? { height: ..., spot: button.getBoundingClientRect() } : null;
+        answeredRef.current = byPointer ? { height: ..., spot: box } : null;
```

**3. The four trials:** none run. What WebView2 sends when the page or window moves under a resting pointer: not established.

**4. Tests:** none written, none of the named changes tried.

**5. New for a user, by reading only**
A pointer click on a question button that the pointer did not come onto, with the pointer inside it, answers nothing and greys both buttons until the pointer leaves. That covers:
- a block moved by window height, panel width or text breaking anew;
- a question that appears under a resting pointer after a key or a picker, or in place of an unanswered one by key.

Pointer events without true screen coordinates (all 0, as in the red test) would make every such click dead. What the app suites' driven pointer carries is not established.

**6. Words the change would make untrue**
- `frontends/shell/src/App.tsx:1512`: "the new question's buttons are live at once, so a later press [...] or a mouse click where the pointer rested while a key pressed the Discard, can answer Discard" (the second half), and "Nor is a change of the window's size or of the width of Layers: the buttons can then move, and another one can come under a pointer that rests on the block."
- `PanelQuestion.tsx:10`: "the new one is live at once."
- `PanelQuestion.tsx:42`: "the box of the button that answered", and `:71`: "the answered block's height" (a stopped click sets these too).
- `KNOWN-LIMITATIONS.md:809`: "after a key they can come under a resting pointer" stays so, but what follows about the click needs a second read.

**7. Not covered**
- The list's own Recover and Discard that the block uncovers.
- A shake across a button's edge counts as coming onto it.
- Touch: by reading, the `pointerout` after a lifted finger lets every tap pass.
- Page zoom: screen and page units differ, so the point before is off for a moved pointer.
- A `pointerout` with no `relatedTarget` from anything but leaving the window would let the next press pass; not tried in WebView2.

**8. Holds, floor, windows, runs**
- Holds: none. No app start, no build, no cargo. The floor held at the first command and before this hand-back.
- `tsc --noEmit`: exit 0. `PanelQuestion.test.tsx` and `placeQuestion.test.ts`: 27 of 27 passed.
- The 19 question test files at 3126a1656: 249 of 250 passed, the one red above.
- In `D:/wt-data/sketch-keep-0102/r`: `plain.txt`, `sketch.json` (no tests), `events.md` (says no trial ran).
- Trial scripts in `D:/wt-data/sketch-keep-0102/app/scripts` (`guard.mjs`, `win.ps1`, `env.sh`, `warmup.mjs`, `end-launch.ps1`): I have no record of running or parsing the trial ones; no hold script is written.
- Before reuse, decide this: `win.ps1` moves the machine's real pointer and presses with it (only over the launch's own window), so that WebView2 sends its own events in the real-window trials.
- One slip: a command of mine waited on standard input; I ended that one process by its own ids, after checking that it held my file.
- Model: Sonnet 5.6 (claude-sonnet-5-6), no override.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
