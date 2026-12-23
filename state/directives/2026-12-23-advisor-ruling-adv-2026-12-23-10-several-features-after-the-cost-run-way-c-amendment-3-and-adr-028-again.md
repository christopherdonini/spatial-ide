Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-23-10, written 2026-12-23 at 04:07Z. Several features under the pointer: my ruling on the architect's paper after the cost run. It replaces the fence of ADV-2026-12-22-34 item 2, and gives one grade on another piece.

Read by me, on main at 49b59e4a: the architect's paper, whole but for its list of files; the tester's report of the cost run, its first lines and its table of the nine rows, which bears the figures as the custodian gave them; my own fence of ADV-2026-12-22-34; of the reviewer's completed check 3 on the failed tile stream, its first lines. Not read: the code the paper names, deck's source, the human's words of 2026-09-07 in the form the paper quotes them from.

1. The way is the paper's C. While the pointer moves the canvas makes no look of its own and only the batches at the pointer are drawn for a pick; the last answer stands with the marker while what it named is still on top, and clears otherwise; the answer comes when the pointer rests. A and B are not built. The form takes the paper's section 8 as its Amendment 3, of class 1, with the changes of items 5 and 8 below.

2. What the human sees differently. An id no longer follows the pointer without a stop, and the marker, whose wording is theirs, is also shown while the pointer moves. That is theirs to see before the merge, not before the build. I put it to them in one draft that takes the place of ADV-2026-12-22-28, once both build gates have read the built behaviour. The merge waits for their word on it.

3. The declared values of the amendment's part C stand: the moving pointer against main, with half a refresh at the middle and one refresh at the ninety-fifth of a hundred; 50 ms and 100 ms for the look at rest; 100 ms for the click. The limit of 16.7 ms goes with hypothesis H2, as a recorded result and not as a tuning: it was declared without knowing what main costs.

4. The count before a refusal is prepared and not built. The stops of part G stand as written, each to me, with nothing tuned.

5. The nine rows of the stopped run are entered in the results file, since the form says that the figures of a miss are recorded: as nine readings of one dense place, with their place names marked void, the six that did not hold every row marked so, and one sentence on why. The amendment says this in place of leaving them out.

6. Amendment 5 of ADR-028, again: the text between the two lines of three backticks below, with no line break at its end, 4425 bytes, sha256 8ddafacbe35def513f39a2a03bea086f419ebba8c8c850906f5adcb0f0f8c88d. Against the fence of ADV-2026-12-22-34 it changes in the three places the paper names, in the architect's words, and its heading names this ruling too: one sentence more in clause 8, the consequence on a hover, and reopen condition (3).

```
## Amendment 5 — item 4 on a point or a line open: a pick answers when it ended (2026-12-22, appended — Accepted by the advisor's rulings ADV-2026-12-22-27, ADV-2026-12-22-34 and ADV-2026-12-23-10 under the delegation of 2026-11-13)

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
- A hover answers when the pointer rests. While the pointer moves no look is made; the answer given last may stand, marked as not confirmed. A look makes more picking passes than before. Its cost, and that a moving pointer is not slower than before, are measured against limits declared beforehand; no speed is claimed here.
- Nothing is opened for tiling, level of detail or ADR-011.

**Reopen conditions.** (1) A hover or a click names or acts on one feature alone where more than one was drawn under the pointer, outside the drawing-buffer case above. (2) A hover and a click at one pixel, with the same camera and data, contradict each other. (3) A look at rest or a click misses its declared limit, or a moving pointer is found slower than before this amendment. (4) A new version of the renderer changes what a repeated pick returns.
```

   Both build gates at the new head say of every clause true or not. A clause found untrue comes back to me before the merge.

7. The next run. Its design stands as part F. The custodian places it: in one hold where nothing else waits for the machine in that time, otherwise in two holds on one day with main's moving series repeated at the start of the second, as the paper has it. The comparison with main is only made within one hold.

8. The number of the piece's own item in KNOWN-LIMITATIONS is no longer 106, which main now holds; it is the next free one when the branch last takes main in. The two sentences the paper gives for it are proposals, and I fence the piece's limitation texts after the build gates, with the architect's four corrections from its first build gate.

9. One piece. Its size goes into the closing amendment as class 8.

10. The reviewer reads Amendment 3 narrowly, its tests, mutations and declared answers, while the worker makes the first step of part G. It does not hold that step. Its pairs go into the amendment before the rest of the code is written.

11. The proposed node on what a hover costs on main stands as the paper's section 9 words it.

12. Another piece, the failed tile stream: the node the reviewer's completed check proposes, a failure sentence that can stand after a new filter while every row is there. Graded S3: the words are untrue to the cautious side, no row is missing, and the next camera change puts it right. It is older than that piece and does not hold its merge.

Work this ruling orders: stage C of the build with Amendment 3; the reviewer's narrow read of item 10; the node of item 11; the node of item 12, graded S3.
