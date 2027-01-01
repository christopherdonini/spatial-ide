TRIAL of amendment 4 (turn 2), no verdict: the seven tests on merged code as the draft says 7 of 7; with the code of item 2 green 7 of 7; mutations as the draft says 10 of 10; older mutations red 8 of 8; cases by hand that do not hold 2; lines in PanelQuestion.tsx 55 added plus removed (32 and 23; the branch's total against main grows by 29) against about 18, tests 112 against about 110

All readings are from jsdom with mocked boxes, as printed. "End, greatest, least" are in px.

## Differences from the draft
1. **Q23's mutation is red only if the removed button reads an empty box.** The existing mock gives a box by class name, in the page or not. With `q(".low").remove()` alone, Q23 stays green with the mutation (28 of 28). My Q23 therefore also does `delete SPANS.low`; then the mutation reads bottom, 672.
2. **Case g, the note: a second click on the spot presses.** Smallest case: question, Keep by pointer, the note follows (bottom, 597, least 212), a press on the note at the spot removes it, a click there on a panel button presses it. No pointer move, no key. This is against the draft's "Wrong if" (item 10). The same on merged code.
3. **Case h, a follower replaced before it was answered.** Smallest case: question 1, Keep by pointer, question 2, question 3, pointer unmoved. Question 3 is live at once with no least height, and a click on the spot answers it (2 keeps). The same on merged code. By reading only, `confirmOpen` in `App.tsx` can drop a standing question and ask anew; I did not try whether that can happen with no press or key.
4. **Size:** 55 lines added plus removed in `PanelQuestion.tsx`, against about 18 (14 of the 55 are comment-only lines).
5. **Mutations:** Q14 third case (a) and (b) each need two places in the code as built, not one. Both also turn Q22 red. P9's first mutation had to be rewritten at the two listeners, because `read` now also places a new question.

**Item 2:** no step, (a) to (e), failed as designed in a unit test. The stop of (c) ends with the note and with a replaced follower, so it does not cover differences 2 and 3.

## The seven tests
| Test | Draft, merged | Read, merged (failing assertion) | Read with item 2 |
|---|---|---|---|
| Q14 as built | red, bottom | red: bottom, 392, least 212 ("the same end") | green: top, 528, 212 |
| Q14, other button pressed | red, bottom, 597 | red: bottom, 597, least 212 ("the follower stands where...") | green: top, 528 |
| Q14, least height only while off | red, none after `resize` | red: 212, then none after `resize` | green: 212, 212, none; end top, 528 |
| Q22, size change while off | red, no least height after the change | red: 377/242, content empty; at 300: 177/none; at 720: 597/none; the click presses once | green: bottom 377/242, 177/177, 597/242, flex-end; 0 presses; live, none |
| Q23, button gone | green | green | green: top 528, top 528, top 384 |
| P11, press in the block | green | green | green: top, 528 |
| Q21, S6 beside a question | green | green | green |

With item 2: the type check passes; `layout/` and `App.openOverChanges.test.tsx` gave 110 of 110 (before the by-hand file). The only direct importers of `PanelQuestion` or `placeQuestion` are `StudioLayout.tsx` and `layout/` files.

## Mutations
| Mutation | Draft | Read (red tests) |
|---|---|---|
| Q14: follower reads the button's box now | bottom | bottom (Q14) |
| Q14 second: placed from the last press | bottom, 597 | bottom, 597 (second; also Q14) |
| Q14 third (a): kept in `place` | none after `resize` | none after `resize` (third, Q22) |
| Q14 third (b): kept when live | 212 at the end | 212 at the end (third, Q22) |
| Q22 (a): not capped | 242 at 300 | 242 at 300 (Q22) |
| Q22 (b): no document stop | pressed once | pressed once (Q22) |
| Q22 (c): no `justifyContent` | empty | empty (Q22) |
| Q23: always reads the box now | bottom, 672 | bottom, 672; at 432: bottom, 384 (Q23); see difference 1 |
| P11: no early return | bottom, 672 | bottom, 672 (P11) |
| Q21: note set whatever stands | question gone | question gone, note shown (Q21) |

Older ones, all red: P3, P5, P6, P7 (both), P8, P9 (both), Q14, Q19 (both). Every old text was counted before the change (once; P6 twice), and the tree was clean after.

## Cases by hand (`layout/trial.test.tsx`; 13 green, 2 red)
Both red ones count as not holding: the spot presses with no pointer leaving and no key.

| Case | Read with item 2 | Merged code |
|---|---|---|
| a. ground, text, scroll bar pressed | follower top, 528, least 212, off. Holds | same |
| b. scrolled twice | follower top, 528, 212. Holds | same |
| b. scroll, then `resize` | first question moves to bottom, 387; follower bottom, 387. Holds | follower top, 528 |
| c. two followers | second: bottom, 597, least 152; newest spot 0 presses, first spot free. Holds | 1 press at newest spot |
| d. window higher | bottom, 777, 212; 0 presses; after leaving, 1. Holds | 1 press before leaving |
| e. keyboard | Enter presses (1), also with a position in the spot. Holds. A click with no key before it: pressed if it has no position, **swallowed** if its position is in the spot | both pressed |
| f. other button | click alone: nothing; press and click outside the spot: answers. Holds | same |
| g. note | second click presses. **Does not hold** | same |
| h. follower withdrawn | stop gone, 1 press. Holds | same |
| h. replaced | live, click answers. **Does not hold** | same |
| h. panel closed by pointer, or by key | stop gone, 1 press. Holds | same |
| h. panel closed with neither (bare `click()`) | block hidden, **stop still there**, click swallowed | pressed |
| i. shorter follower, bottom end | before: 597, least 212, flex-end, off; after: least none, flex-end, live; same button elements | least stays 212, no `justifyContent` |

For i, jsdom loads no CSS and lays nothing out, so it shows only the inline values. Whether the buttons keep their screen place only the app can show. By reading `look.css`, the block is a flex column, so the property has something to act on.

## Merge choices
Six files conflicted: `PanelQuestion.tsx`, its test, `open-over-changes.mjs`, `e2e/README.md`, `KNOWN-LIMITATIONS.md`, the form. `placeQuestion.ts` and its test had none.
1. `read`: main's line, which drops turn 2's `...now` spread, so the least height is lost at a size change (the draft's "Merged").
2. Follower's line: third argument removed.
3. Test file: main's header comment; P7 to P9, then Q14.
4. The other four files: turn 2's side of the whole file, which also drops main's changes outside the conflicts. Do not reuse them.

Before the amendment: type check passed (`npx tsc --noEmit`), 103 of 104, red only Q14.

## Code of item 2, `frontends/shell/src/layout/PanelQuestion.tsx`
Three comment-only hunks are left out; the whole diff is `D:/wt-data/ask-t2-1231/read/r/19-code-u0.diff`.
```
-  control: Element;
+  control: Element | null;
-  side: QuestionPlace["side"];
-  const now = press.control.getBoundingClientRect();
-  if (press.control.isConnected && now.bottom > panel.top && now.top < panel.bottom) return now;
+  const now = press.control?.isConnected ? press.control.getBoundingClientRect() : null;
+  if (now !== null && now.bottom > panel.top && now.top < panel.bottom) return now;
-  const placedRef = useRef<{ id: number; press: Press | null } | null>(null);
+  const placedRef = useRef<{ id: number; press: Press | null; used: Press | null } | null>(null);
-  const [place, setPlace] = useState<QuestionPlace & { minHeight?: number }>({ side: "bottom", maxHeight: 0 });
+  const [place, setPlace] = useState<QuestionPlace>({ side: "bottom", maxHeight: 0 });
-  const [off, setOff] = useState<{ id: number; spot: DOMRect } | null>(null);
+  const [off, setOff] = useState<(Answer & { id: number }) | null>(null);
-  const offSpot = off !== null && off.id === id ? off.spot : null;
+  const offNow = off !== null && off.id === id ? off : null;
+  const offSpot = offNow?.spot ?? null;
@@ read
-      const press = placedRef.current?.press ?? null;
-      setPlace(placeQuestion(box, pressedSpan(press, box)));
+      const placed = placedRef.current!;
+      const pressed = pressedSpan(placed.press, box);
+      placed.used = pressed === null ? null : { control: null, box: pressed, panelTop: box.top };
+      setPlace(placeQuestion(box, pressed));
@@ new question
-      const press = lastPressRef.current;
-      const box = panel.getBoundingClientRect();
-      placedRef.current = { id, press };
-      setPlace({ ...placeQuestion(box, pressedSpan(press, box)), minHeight: followed?.height });
-      setOff(followed !== null && within(followed.spot, pointerRef.current) ? { id, spot: followed.spot } : null);
+      placedRef.current = { id, press: followed === null ? lastPressRef.current : (placedRef.current?.used ?? null), used: null };
+      read();
+      setOff(followed !== null && within(followed.spot, pointerRef.current) ? { id, ...followed } : null);
@@ off effect
+    // A change of size can uncover the spot: a click there presses nothing, whatever lies there.
+    const stop = (event: MouseEvent) => {
+      if (!within(offSpot, event)) return;
+      event.preventDefault();
+      event.stopPropagation();
+    };
+    document.addEventListener("click", stop, true);
+      document.removeEventListener("click", stop, true);
@@ block
-      style={{ maxHeight: place.maxHeight, minHeight: place.minHeight }}
+      // At the bottom end the block shrinks from above when its least height goes: the content lies at its lower edge, so that no button moves.
+      style={{ maxHeight: place.maxHeight, minHeight: offNow === null ? undefined : Math.min(offNow.height, place.maxHeight), justifyContent: place.side === "bottom" ? "flex-end" : undefined }}
-        answeredRef.current = byPointer ? { side: place.side, height: event.currentTarget.getBoundingClientRect().height, spot: button.getBoundingClientRect() } : null;
+        answeredRef.current = byPointer ? { height: event.currentTarget.getBoundingClientRect().height, spot: button.getBoundingClientRect() } : null;
```

## Not tried
- The app, e2e, a build, the whole unit suite, other App test files, the documents.
- Real browser event order: Enter's click against the removal of the stop, and whether the first click still fires when the note is removed at the press.
- By reading only: the stop is on `click`, so a swallowed press still reaches `onPointerDown` and is remembered as the last pressed button.

## State
- HEAD f23143c40, status clean, in `D:/wt/try-ask2-0101`. Commits: 9d3e5b43d (merge), 4b0349456 (tests), 437df6b2f (code), f23143c40 (cases).
- No test of the trial was edited after its first run. Temporary log lines in Q14 were removed.
- My first mutation run aborted on an option vitest does not know; the file was restored and the run repeated.
- Logs in `D:/wt-data/ask-t2-1231/read/r`, about 550 KB. The floor held. About 20 minutes of the second limit. Nothing of mine is running.
- Model observed: Claude Sonnet 5.6, high-effort tester role; no override known, no context handoff.

REPORT PATH: state/consults/2027-01-01-the-question-at-an-open-turn-2-second-amendment-trial-tester.md

Refusals: one, at my first attempt, from the repository's git hook on `git commit -q -m` (exit 1): "error: commit has no Signed-off-by trailer (DCO 1.1 -- see CONTRIBUTING.md). / fix:   git commit -s / amend: git commit --amend -s". The commit was made with the sign-off line afterwards (`git commit -s`, as ADV-2027-01-01-23 rules). No other call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
