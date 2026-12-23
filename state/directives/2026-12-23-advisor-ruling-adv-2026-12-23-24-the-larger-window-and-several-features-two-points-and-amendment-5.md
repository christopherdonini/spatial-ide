Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-23-24. Part A: the larger window after an automatic fit. Part B: several features under the pointer, the architect's F3 and F2, and Amendment 5 of ADR-028 once more. Part B item 3 replaces the fence of ADV-2026-12-23-15 item 3.

Read by me: item 39 of the known limitations on main; in the canvas at 09bf4cf1470ebda8759ad1df485472cc9546189e, the lines of the automatic fit; my own fence of ADV-2026-12-23-15. Not read: the report of the run on the larger window and the architect's message on several features, neither of which is on main. Both parts rest on the custodian's account of them, and I read them on main when they are filed.

Part A. The larger window.

1. No grade today. ADV-2026-12-23-13 said that I grade from the filed report, and the run did not show the complete sentence over features not drawn. I grade when the report is on main and the paper of item 3 is in. Until then it is handled, in the order of work, as a fault of the first grade would be.

2. What is established, by the custodian's account: after an Apply whose fit nobody moved, a larger window sends no request, in 5 of 5 tries. That is what item 39 says in the human's words: after the map fits itself to the data, a change of size asks for nothing new until the next pan or zoom. So the missing request is the declared behaviour. The open question is the sentence over it. From the code I read: the fit is made once, at the first batch, to the extent the map holds then. Whether a feature that passes the filter can then lie in the margin, not drawn, under the complete sentence, I did not trace.

3. No second run of its own. The architect writes a short paper, by reading alone, when its second message on several features is done. It answers three things:
- by the code, can the complete sentence stand while a feature that passes the filter lies in the margin and is not drawn, and by which path;
- the repairs, each with what it changes. One of them must leave every sentence of item 39 true: no new request, and the line stops saying that all is shown while the map shows ground outside what was asked for, with a sentence the app already has. A repair that asks for the margin on a change of size makes the human's sentence in item 39 untrue and would need their word first; the paper says so beside it;
- how the app shows the fault on the base: which made file and which filter leave features in the margin. If no column by place exists, the lead-data names the file's order or a made file that does it.

4. The repair's own app run is made on the base first, then on the head. That try is the evidence in the app.

5. The minimised window keeps its size and is fitted as usual. The node on a map with no size at the fit (ADV-2026-12-23-16 item 7) stays proposed, not reached, with that one fact.

6. Nothing goes to the human now. If the paper says yes, I grade, and what the release branch and item 39 owe goes to them once, in one draft.

Part B. Several features.

1. F3: the code line, as the custodian recommends. The pending settle is marked as the camera's only when the camera armed it. One case in SF28 shows it: the wheel over empty ground on a polygon file zoomed far out, a move at once, a rest on empty ground, and the readout says nothing, as on main. The sentence on pick resolution is shown as before wherever main shows it; this line only takes away a place where the piece newly showed it. The closing amendment records it as a finding of the build gate repaired in the piece.

2. F2: no code. The architect's two sentences take the place of one sentence of Amendment 5. With a button held and the pointer moved away, an id already confirmed stands unmarked until the release; by both readings main does the same. A proposed node records it, graded S3: an id shown unmarked for a place the pointer has left, while a button is held. Whether a known limitation says it is decided with the fences of items 36, 38, 52 and the new item.

3. Amendment 5 of ADR-028, again: the text between the two lines of three backticks below, with no line break at its end, 4684 bytes, sha256 485585f605f7c62288464c8f4983f1783a85e0e689a15c9632f870b26288d3f6. Against the fence of ADV-2026-12-23-15 it changes in that one sentence, which becomes two, and its heading names this ruling too.

```
## Amendment 5 — item 4 on a point or a line open: a pick answers when it ended (2026-12-22, appended — Accepted by the advisor's rulings ADV-2026-12-22-27, ADV-2026-12-22-34, ADV-2026-12-23-10, ADV-2026-12-23-15 and ADV-2026-12-23-24 under the delegation of 2026-11-13)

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
- A hover answers when the pointer moves over the map and comes to rest, and after a click on the map; after a drag of the map it answers once the pointer has moved again. While the pointer moves with no button held no look is made; the answer given last may stand, marked as not confirmed. While a button is held an answer already confirmed can stand unmarked. A look makes more picking passes than before. Its cost, and that a moving pointer is not slower than before, are measured against limits declared beforehand; no speed is claimed here.
- Nothing is opened for tiling, level of detail or ADR-011.

**Reopen conditions.** (1) A hover or a click names or acts on one feature alone where more than one was drawn under the pointer, outside the drawing-buffer case above. (2) A hover and a click at one pixel, with the same camera and data, contradict each other. (3) A look at rest or a click misses its declared limit, or a moving pointer is found slower than before this amendment. (4) A new version of the renderer changes what a repeated pick returns.
```

4. The amendment is ADR text. The reviewer's gate reads every clause of it at the final head, the two new sentences among them, and a clause found untrue there is closed only by that gate's own later verdict.

5. The registered mutation of E-SF-SAME-PLACE from the form's Amendment 3 part E is made and seen red in the same round, and the suite records it in place of the old one.

6. The architect's corrections to source comments, the picking document, the end-to-end README and the walkthrough go in as the architect's words. If one of them touches a row of the human's sitting or one of the strings they read there, it comes to me before the commit.

7. The order: one worker round with items 1 to 6; the second cost run at that head; then the reviewer's gate and the architect's second message on that same head. The reviewer reads the final code once.

Work this ruling orders: the architect's short paper of part A item 3, after its second message on several features; the worker round of part B at once; the second cost run at its head; the reviewer's build gate and the architect's second message; the proposed node of part B item 2.
