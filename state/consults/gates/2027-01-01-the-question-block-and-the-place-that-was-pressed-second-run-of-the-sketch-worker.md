PREDICTIONS: 3 of 5 borne out; not borne out: what else turns red under L (T-7 too), Q14.

| Run | Test | Predicted | Seen |
|---|---|---|---|
| y 205, base file | T-1 | red | red: `the place of the press: 40,213: expected true to be false` |
| y 205, sketch | T-1 | green | green |
| y 205, L | T-1 | red, first assertion, 40 to 213 | red: the same words |
| L2 | T-1, T-2, T-3, T-6 | green | green, each alone |
| L2 | T-4 | red, top 592 | red: `expected [ 'top', '592px' ] to deeply equal [ 'top', '528px' ]` |
| L2 | T-5 | red | red: `and still does after the report: expected <button …> to be <button …>` |
| L, both files (9 red, 47 green) | T-1 to T-6 | red | red: T-1 `['top','173px']` for `['top','152px']`; T-2 `['top','325px']` for `['bottom','339px']`; T-3 `the place of the press: 113,720`; T-4 `['top','592px']`; T-5 `and still does after the report`; T-6 `the place of the press: 40,424` |
| L, both files | P9 | red | red: `reported by the panel's observer alone: expected [ 'top', '348px' ] to deeply equal [ 'bottom', '354px' ]` |
| L, both files | Q23 | red | red: `the button is gone: expected [ 'bottom', '672px' ] to deeply equal [ 'top', '528px' ]` |
| L, both files | **T-7** (the block goes with the panel's own top) | not predicted | red: `expected [ 'top', '588px' ] to deeply equal [ 'top', '528px' ]` |
| L alone | Q23 | red, bottom 672 | red, as above |
| L + following question from `press` | Q14, second case | red, bottom | **green** |
| L + following question from `press` | Q14 (first: "a question that follows an answered one takes its end and height, ...") | not named | red: `the same end: expected 'bottom' to be 'top'` |

Of the four Q14 cases under that pair, only the first turns red; second, third and fourth stay green. Under L alone all four are green.

**L2 as used** (replaces the one store line in `onPointerDown`):
```
const pressed = control.getBoundingClientRect();
lastPressRef.current = { box: { get top() { return (within(pressed, pointerRef.current) ? pressed : control.getBoundingClientRect()).top; }, get bottom() { return (within(pressed, pointerRef.current) ? pressed : control.getBoundingClientRect()).bottom; } }, panelTop: panel.getBoundingClientRect().top };
```

**What surprised me**
- L is not the base. `pressedSpan` still adds the panel's shift to the box, so when the panel's top moves, a live reading is shifted twice (T-7: 588). The base returned the live box unshifted. In my first report I called M-1 to M-6 "reads the button as it is now"; that holds where the panel's top does not move.
- Q14, second case, moves no button: the first question's press and the box last used give the same place, so the change cannot show there. The recorded mutation comment just above that test (`PanelQuestion.test.tsx:280`, headed `"Q14"`) may be where the prediction's name came from; that is my reading.

**Not established**
- Nothing in the app; only these two test files and jsdom's given boxes.
- L2 was run on T-1 to T-6 alone, not on the other tests.
- T-1 at 205 was run on T-1 only, with both its 220s (the press and the asserted place) set to 205.

**End state:** HEAD 93725078d0d83ec138cd1001a63212d8df538fc7, status empty before and after, no commit. Logs in D:/wt-data/sketch-question-0101/r/five. The run script is removed; my scripts from the first run (edit.js, gen.js, rm.js) and plain-raw.log are still in the tmp folder. One vitest ran at a time.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
