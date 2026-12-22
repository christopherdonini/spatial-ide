Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-22-34, written 2026-12-22 at 17:38Z. Several features under the pointer: Amendment 5 of ADR-028 with the reviewer's clauses 4 and 5. It replaces the text and the status that ADV-2026-12-22-27 item 6 gave; the rest of that item stands.

Read by me, on main at b5c0c7c9: of the reviewer's narrow read of the joined list, its first lines, findings 1 and 2, step 7 whole with the words for both clauses, and the correction R3. Not read: its other steps and corrections; the joined list; the committed form; the code.

1. Clauses 4 and 5 take the reviewer's words. As ruled in ADV-2026-12-22-27 they did not name one instant: between a batch leaving the map and the next draw, every object a pick returns can belong to data the map no longer holds, and the hover and the click then say nothing, as today, also where the limit was reached. With the new words each clause is true in that instant too. Nothing is appended anywhere yet, so the text changes before it lands and not after.

2. The amendment is the text between the two lines of three backticks below, with no line break at its end: 4074 bytes, sha256 2e8af781d150e4d413dc1ec9330de00e1e663786603817de33b9e6c2455e0751. It is the architect's text of ADV-2026-12-22-27 item 6 with clauses 4 and 5 replaced by the reviewer's, and with the date and the status written in.

```
## Amendment 5 — item 4 on a point or a line open: a pick answers when it ended (2026-12-22, appended — Accepted by the advisor's rulings ADV-2026-12-22-27 and ADV-2026-12-22-34 under the delegation of 2026-11-13)

**Context.** Item 4 refuses a pick below a declared pixel size. The shell decides that by an average over the data the map holds: the average on-screen size of polygons and lines, the average spacing of points. That average does not describe the place under the pointer. Where the map holds several points and all lie at the same coordinates, the spacing is 0: every hover and click on them is refused with a text that says to zoom in, and no zoom helps. Above the threshold the topmost feature of a pile or a crossing is named as if it were the only one. The human answered both on 2026-12-06, at rows P2 and T2 (`state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iv.md`). In paraphrase: naming only the topmost is not acceptable, the hover is to say when several features are there, a click is to let any of them be inspected, zooming is not to be required, and a crossing of lines is to be thought through in the same way.

**Decision.**
1. A pick asks the renderer for objects up to a declared depth. It reached its limit when the renderer returned that many. It ended when it did not reach its limit and every object returned belongs to data the map holds.
2. On a point or a line open, a pick that ended is answered at any zoom. One feature is named by the hover and acted on by the click. Of several, the hover says that they are there and names none, and the click lists them all.
3. A hover that finds two different features says that several are there, whether or not its pick ended. A hover that reaches its limit with fewer than two looks again at the click's depth and answers from that second look. On a polygon open below the threshold clause 7 applies instead.
4. On a point or a line open below the threshold, a click whose pick reached its limit and found at least one feature is refused by name, and so is a hover whose second look reached its limit with one feature.
5. In every other case where the pick did not end and found at least one feature, the click lists what it found and says that there are, or may be, more, and a hover that found one feature says that there may be several. No total is stated. A pick that found no feature the map holds says nothing.
6. One feature is named alone, or acted on without a choice, only when the pick ended.
7. On a polygon open below the threshold item 4 stands as written, for the hover, the click and the re-pick after the camera settles. Above the threshold a polygon open follows clause 2's answers and clauses 3, 5 and 6.
8. The depths are declared limits under ADR-010 rule 6: 2 for the hover, 21 for the click and for the hover's second look. At most 20 features are listed.

**Consequences.**
- "Resolved inputs" 24(c), the human's of 2026-08-30, had every hover below the threshold refuse by name. For points and lines this is narrowed, on the human's answers named above: below the threshold only a pick that reached its limit refuses. For polygons 24(c) stands.
- The 9 pixel threshold and both averages keep their values.
- An answer covers the features drawn at that moment and is no statement about the file. Item 5 is untouched.
- A pick made while the drawing buffer is smaller than the map can miss a feature and still look ended. One test run saw this at a crossing of two lines.
- A hover makes more picking passes than before. Its cost is measured against a limit declared beforehand; no speed is claimed here.
- Nothing is opened for tiling, level of detail or ADR-011.

**Reopen conditions.** (1) A hover or a click names or acts on one feature alone where more than one was drawn under the pointer, outside the drawing-buffer case above. (2) A hover and a click at one pixel, with the same camera and data, contradict each other. (3) The hover's cost misses its declared limit. (4) A new version of the renderer changes what a repeated pick returns.
```

3. The form. The last sentence of the reviewer's correction R3, which says that clauses 4 and 5 do not name this instant, goes, and the form's size and hash of the amendment become those of item 2. Both by an amendment of the committed form, of the words-only kind; no gate reads it again.

4. The worker starts as placed. The amendment is appended in the piece's own pull request, and both build gates check each clause against the code, as ADV-2026-12-22-27 item 6 has it.

Work this ruling orders: the form's amendment of item 3.
