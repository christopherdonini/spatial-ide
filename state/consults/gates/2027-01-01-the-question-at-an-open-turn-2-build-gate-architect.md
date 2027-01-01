VERDICT: PASS WITH NOTES - turn 2 is built as the form and Amendments 1, 2 and 4 have it; I found no fault of Correctness or Evidence that blocks, and four Documentation notes, none of them in words of the human.

**Head read:** draft pull request 555, detached @ bb509440b40fc77a2854ef9dae7c41fd4aa66965, in D:/wt/gate-p11-a. Base 7c23e5d35. By reading only; nothing was run.

## The fourteen answers

**1. Who owns what.**
- The question: `askRef` in App.tsx. `asking` is its drawn mirror, and S6 lives in `asking` alone. Both are written only in `confirmOpen`, `dropOpen`, `answerOpenAsk`, the note's own listener and the note's Escape.
- The run that opens: `held` in openPlace.ts, by token. `askingRef` in RecoveryOffer only remembers which token to drop.
- The baseline: the view's `saved` in the workspace, written only by the reducer (`admit`, and the action `view.saved`). Reopen, save and a start's Recover send that action; `baselineOf` reads it.
- `confirmOpen` is the one door. `resource.admitted` is sent only by `handleAdmitted`. It is reached through `runAdmitPath`, and every product caller passes `confirmOpen`: panel, project, re-link, copy or same, forms, row position, the start's list. A project's Recover opens nothing and is no part of it.

**2. A change lost unasked.** Not through an open, outside L1 to L10, but for one instant named below.
- A filter whose check came back while the question stands: it changes the view, the loop reads the view again after Open anyway, and asks again. If it comes back after the place is taken, it is lost: L2, told.
- A project's Recover that lands while the question stands: it writes no baseline, so the view differs from `agreed` and is asked about. If it is still in flight when the open takes the place: L6, told in `recover` and in item 89.
- Not named by the design: `confirmOpen` reads `workspaceRef`, which is written at a render. A reply that changed the workspace just before the press on Open anyway, and is not yet rendered, is not seen. This is shorter than one round trip, so it does not block; it belongs in the source comment (F2).

**3. Two things at once.**
- Panel open and list Recover: the one that holds the place wins; the other side's buttons are off; a late arrival is dropped with S6. Told in openPlace.ts. While only a question stands, the newcomer wins and the older open is dropped with no note. The form says so, the comment of `confirmOpen` does not (F2).
- The look at the place and the taking of it are one turn of the page, except while a question stands, and a newcomer ends that question. So no second run slips between.
- Question and export: changes first, then the export; no cancel before both answers. Told.
- A save that resolves late: the values sent count, and only if the same data is on the map. Told at `view.saved`. That the question stays up is told only in the form (F2).
- A session that ends: the question stands; going on still opens. Item 135 tells the consequence, no comment at the door does (F2).
- Page loaded again: question and open go, nothing was sent. Told in item 135 and ADR-037.

**4. Amendment 4 as built.** One rule: any follower, the note among them, takes the box last used. The off state carries the spot and no question's number. The stop is one capture listener for clicks, set and removed in one effect, whose cleanup runs at change, end and unmount. No height is set but by this block; no style sheet changes. My four rows of what is given up are all told above the off effect (script or assistive click; second tap; pointer gone unseen; spot open after a size change). The later row, item 2 (h) on Escape, is not told (F3).

**5. The live question that is replaced.** It is in the header comment of PanelQuestion.tsx. The behaviour is the same as before; what hangs on a wrong press is new, since the newcomer can now be the question about changes. Timing only; no block.

**6. The next pieces.** Nothing here stands in their way.
- The Discard piece must know: `confirmOpen` answers any standing `askRef` no, S6 keeps back only for `askRef`, and `answerOpenAsk` has two kinds. A Discard's question must say whether an open may replace it. The plan node already asks this.
- The very small window is a matter of `placeQuestion` and the panel's layout. The stop on the document already holds where a follower's block no longer covers the spot; it does not help a first question.

**7. The third button of the copy question.** Right. Section 2.5 disables the copy question, not two of its buttons. Nothing is lost: the list's Cancel frees all three at the press. Q20 holds all three.

**8. S10's sentence.** Open to the other reading. True if the open begins when the place is taken; untrue if it begins at the press on Open. The pair: apply a filter, press Open, change the outline while the question stands, Open anyway: it asks again (Q18). Words in F1.

**9. Documents.** None owed is missing and none is there unowed. docs/09 needs no line. ADR-036: no sentence becomes untrue; the comparison is the page's and enters neither project file nor record, and the record's life is unchanged. ADR-037's "nothing asks first" at a reload stays true. ADR-006: the question says there is no Undo.

**10. The four small rules.** The ruling does not name them, nor does the form by that name. Amendment 4 item 5 lists four owed cases, now held by Q20, Q21 and Q24. Of what I still find without a test:
- the forms are disabled while the list holds: not owed, since an open that got through would still be dropped at the door (Q11);
- S6 opens a closed Layers: not owed, same path as a question, held by P4.

No further test is owed for what I can see.

**11. The claims.** None says more than is shown, with S10 as in 8. The form's "two opens do not run side by side but for L9" must be read with section 2.5: after a Cancel the cancelled run can still be ending in the kernel while the other side works. The timing suite is not a pass for stop 6, and Amendment 5 says so. The touch sentence is marked as read and not tried.

**12. The stops, as far as reading shows.**
- Section 5: 1, 2, 3 not met by the runs' reports; 4, 5, 9 not met; 6 not met in the suites that ended with a verdict, not shown for the timing suite; 7 used once and recorded in Amendment 1; 8 not met.
- Amendment 1: its size was replaced by rulings. Amendment 2: not met by reading. Amendment 4: 1,847 of 1,850 lines and 37 of 37 files by the worker's count; E8's spot was covered in every run.
- Section 8: nothing on sight. Its point 7, on uncovering the spot, is replaced by Amendment 4's stop on the document.

**13. The human's three rules.**
- Which records: an open uses no record of the map; the question says beside its buttons what is at stake and gives no count.
- Scrolling: only the question's text scrolls and it holds no control.
- Opening a tool: the block lies over Layers; no line sets the map's centre or scale. A closed Layers that opens narrows the map, as its own toggle does.

**14. Posture.**
- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, which is only Proposed, and ADR-020): changes nothing.
- (c) What the page may call: changes nothing.

## Amendment 5, each sentence
- **Preamble:** true. Class 1 is right; no product line follows bcc429ce3.
- **1:** all true. The old words stand once in Amendment 4 item 6, and "the least height covers the spot" in the sentence before. 364 and 361 px are the report's. Q14, Q22 and Q24 hold end and heights in numbers over stand-in boxes, which is what it says. The stop was not met.
- **2:** true: 364 and 385 px, reason open.
- **3:** true. The old check asked for the end at both readings first; the new order weakens none. Both commits are as described.
- **4:** true. "All its opens were admitted" follows because the helper's caller throws otherwise. The panic line and its open origin are as reported. No kernel, engine or protocol file changes.
- **5:** true, and careful about the unverified reason.
- **6:** true: ten of ten, three mutated runs red by their own reading, 364 with 364 and 361, and the comparison of the two heads.
- **7:** agrees with the worker's count, 1,714 and 133; I did not count myself.
- **Posture line:** true.

**diff-since-runs.txt** shows the suite's file (two comment lines, one check split in two) and one README line, and nothing else. So the runs at bcc429ce3 stand for this head.

**The builder's question on Q14:** the count is right, not overruled. "Mark no button off, stop no click" is the edit whose failure is the recorded one, and the test's comment now names it. Leaving the off state unset is also red, but at the least height, so it proves another clause, which Q14's third case holds.

## Findings
**F1, Documentation, does not block.** KNOWN-LIMITATIONS.md item 135. Why not: in its intended reading it is true, and the other reading promises less than the app does.
OLD: `It does not ask about a change made after the open has begun,`
NEW: `It does not ask about a change made after its questions are answered and the open has begun,`
Clause check: after each answer `confirmOpen` reads the view again; after `openPlace.take` nothing reads it until `admit`. The advisor's wording, not the human's: applied with no new gate (AUTONOMY section 31) and listed in the pull request's text. S10 in the form follows by reference.

**F2, Documentation, does not block** (one clause is a case inside one round trip). App.tsx, comment of `confirmOpen`, three pairs on lines this turn already changes:
- OLD: `An open is dropped while another holds the place. Else it asks` NEW: `An open is dropped while another holds the place. Else a standing question is answered no, its open dropped with no note, and this one asks`
- OLD: `and other unsaved changes are asked about again.` NEW: `and other unsaved changes are asked about again. A save that resolves or a session that ends leaves the question standing.`
- OLD: `Not covered, AUTONOMY section 31: after a Cancel` NEW: `Not covered, AUTONOMY section 31: a change whose reply came so shortly before the answer that the page had not rendered it is not seen and is lost; after a Cancel`

Clause check: `askRef.current?.answer(false)` before the loop; no save or session handler touches `askRef`; `workspaceRef` is written in the render.

**F3, Documentation, does not block.** PanelQuestion.tsx, header comment; Amendment 4 item 2 (h) is told nowhere in the source.
OLD: `the new one is live at once.`
NEW: `the new one is live at once. After an answer by pointer, a following question of the other kind has new buttons, so Escape at it gives the focus to the map (Amendment 4, item 2 (h)).`
Clause check: the two kinds are different components, so the pressed button is gone when `heldRef` is read.

**F4, Documentation, does not block.** StudioLayout.tsx, doc comment of `question`: `Consumer: App, with the ask of an open during an export.` is no longer the whole. NEW: `Consumer: App, with the questions an open asks and the note of a dropped open.` The file is not in this turn and would be the 38th, which meets the stop. So it goes with the Discard piece or a light batch, by the advisor's word.

F1 to F3 change lines this turn already adds, so they should add none to the 1,847. No Correctness, Evidence or Architecture finding.

## What I did not establish
- Tests, mutations and runs: the reports' word, and the reviewer's.
- The unrendered change of answer 2, and F3's focus: by reading, not tried.
- Which four rules ADV-2026-12-30-42 means: their names would be in the form's second reads under state/consults/gates, outside my places; I did not look.
- That a project's Recover is refused after a recorded change: from item 76's comment, not the kernel.
- Anything on a release build, on macOS or on a touch screen.
- The state after main and pull request 553 are taken in.

REPORT PATH: state/consults/gates/2027-01-01-the-question-at-an-open-turn-2-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
