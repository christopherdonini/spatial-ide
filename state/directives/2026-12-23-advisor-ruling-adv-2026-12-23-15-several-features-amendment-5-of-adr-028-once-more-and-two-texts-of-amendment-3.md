Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-23-15, written 2026-12-23 at 05:48Z. Several features under the pointer: Amendment 5 of ADR-028 once more, and two texts of the form's Amendment 3. It replaces the fence of ADV-2026-12-23-10 item 6.

Read by me: my own fence of ADV-2026-12-23-10. Not read: the architect's and the reviewer's answers on the release of the button and the draft of the amendment, none of which is on main; this rests on the custodian's account of them. I read them on main when they are filed, and if I then hold a point otherwise I say so before the build gates.

1. The rule for the release stands as the reviewer gave it and the architect took it: only the release of a click arms the settle. After a drag that moved the map, a release elsewhere, or a choice in the list, nothing arms. ADV-2026-12-23-12 item 3 is settled by it, and the code of the rule does not change.

2. The sentence of Amendment 5 on when a hover answers takes the architect's words, which name the three cases. After a drag of the map the readout stays empty until the pointer moves again; by both readings main does the same today, and it is not changed here.

3. Amendment 5 of ADR-028, again: the text between the two lines of three backticks below, with no line break at its end, 4574 bytes, sha256 7b2826caf2f094ca7f8e55b42b6d9f9ad7cc4c1fe59fa826c248acd70b042931. Against the fence of ADV-2026-12-23-10 it changes in that one sentence, and its heading names this ruling too.

```
## Amendment 5 — item 4 on a point or a line open: a pick answers when it ended (2026-12-22, appended — Accepted by the advisor's rulings ADV-2026-12-22-27, ADV-2026-12-22-34, ADV-2026-12-23-10 and ADV-2026-12-23-15 under the delegation of 2026-11-13)

**Context.** Item 4 refuses a pick below a declared pixel size. The shell decides that by an average over the data the map holds: the average on-screen size of polygons and lines, the average spacing of points. That average does not describe the place under the pointer. Where the map holds several points and all lie at the same coordinates, the spacing is 0: every hover and click on them is refused with a text that says to zoom in, and no zoom helps. Above the threshold the topmost feature of a pile or a crossing is named as if it were the only one. The human answered both on 2026-12-06, at rows P2 and T2 (`state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iv.md`). In paraphrase: naming only the topmost is not acceptable, the hover is to say when several features are there, a click is to let any of them be inspected, zooming is not to be required, and a crossing of lines is to be thought through in the same way.

**Decision.**
1. A pick asks the renderer for objects up to a declared depth. It reached its limit when the renderer returned that many. It ended when it did not reach its limit and every object returned belongs to data the map holds.
2. On a point or a line open, a pick that ended is answered at any zoom. One feature is named by the hover and acted on by the click. Of several, the hover says that they are there and names none, and the click lists them all.
3. A hover that finds two different features says that several are there, whether or not its pick ended. A hover that reaches its limit with fewer than two looks again at the click's depth and answers from that second look. On a polygon open below the threshold clause 7 applies instead.
4. On a point or a line open below the threshold, a click whose pick reached its limit and found at least one feature is refused by name, and so is a hover whose second look reached its limit with one feature.
5. In every other case where the pick did not end and found at least one feature, the click lists what it found and says that there are, or may be, more, and a hover that found one feature says that there may be several. No total is stated. A pick that found no feature the map holds says nothing.
6. One feature is named alone, or acted on without a choice, only when the pick ended.
7. On a polygon open below the threshold item 4 stands as written, for the hover, the click and the re-pick after the camera settles. Above the threshold a polygon open follows clause 2's answers and clauses 3, 5 and 6.
8. The depths are declared limits under ADR-010 rule 6: 2 for the hover, 21 for the click and for the hover's second look. At most 20 features are listed. On a polygon open below the threshold the first look asks for one.

**Consequences.**
- "Resolved inputs" 24(c), the human's of 2026-08-30, had every hover below the threshold refuse by name. For points and lines this is narrowed, on the human's answers named above: below the threshold only a pick that reached its limit refuses. For polygons 24(c) stands.
- The 9 pixel threshold and both averages keep their values.
- An answer covers the features drawn at that moment and is no statement about the file. Item 5 is untouched.
- A pick made while the drawing buffer is smaller than the map can miss a feature and still look ended. One test run saw this at a crossing of two lines.
- A hover answers when the pointer moves over the map and comes to rest, and after a click on the map; after a drag of the map it answers once the pointer has moved again. While the pointer moves no look is made; the answer given last may stand, marked as not confirmed. A look makes more picking passes than before. Its cost, and that a moving pointer is not slower than before, are measured against limits declared beforehand; no speed is claimed here.
- Nothing is opened for tiling, level of detail or ADR-011.

**Reopen conditions.** (1) A hover or a click names or acts on one feature alone where more than one was drawn under the pointer, outside the drawing-buffer case above. (2) A hover and a click at one pixel, with the same camera and data, contradict each other. (3) A look at rest or a click misses its declared limit, or a moving pointer is found slower than before this amendment. (4) A new version of the renderer changes what a repeated pick returns.
```

   Both build gates at the new head say of every clause true or not. A clause found untrue comes back to me before the merge.

4. Item 9 of the amendment's part A takes the architect's words: the condition also arms after a drag with the right button or with a modifier key, which does not move the map, and after a long press, and the words say so.

5. Part F, item 5, how the click is timed, takes the architect's words: the look after a release falls inside the click's time, so the click's figure is the longest gap between frames from the end of that look to the frame that shows the answer. The look has its own limit in part C. This is written before any figure of the new run.

6. The first step of part G is taken as done, by the custodian's account of the run: the renderer asks the filter in its picking pass, and a layer the filter refuses is not found. Its report goes to main with the amendment.

7. The amendment is committed with this fence's size and hash in its part J, and the worker starts on the code.

Work this ruling orders: the commit of Amendment 3 and stage C of the build.
