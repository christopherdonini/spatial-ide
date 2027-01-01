THE QUESTION AT AN OPEN, TURN 2, AMENDMENT 4, at bcc429ce3 with main at 7c23e5d35: readings on the merged code as named 9 of 9; the tests green 9 of 9; mutations red as named 15 of 15, earlier ones again 11 of 11; the files run at the end 68 of 68; lines 1,846 of 1,850, files 37 of 37.

ONE QUESTION FOR YOU, Q14's first record. Run as "mark no button off, stop no click", it reads "off under the pointer", as named. The earlier part's edit (never set the off state) is also red, but first at "at least the same height", since `off` now holds the least height. I counted the first, made the comment say which edit it is, and did not stop. Yours to overrule.
SIZE: 4 lines of room (item 8 forecast 1,818 at most); a fix after the gates will likely meet the stop.

COMMITS on 58114a101: e89969e0c merge; 11174b878 tests; 3d00e77f1 code; 1d11802e5 one comment; 73f29050b words; bcc429ce3 suite.

THE MERGE
- Form: main's file whole; all 42 lines the branch had added stand in it.
- PanelQuestion.tsx: main's read line, my third argument gone; main lost nothing.
- PanelQuestion.test.tsx: main's header line, P7 to P9, then Q14; main lost nothing.
- open-over-changes.mjs: headers, fixtures and steps joined; main's lines rewritten where both changed them.
- e2e/README.md: synopsis and paragraph joined; main's heading lost "turn 1".
- KNOWN-LIMITATIONS.md: main's items 130, 133, 134 and item 76's later bullet stay; in its source comment bullet 11 is the branch's, 12 and 13 main's; my copy of turn 1's item gone; S10 is 135 with its column-0 comment, both references follow. S7, S8, S9 replace main's lines, as item 6 has it.
- Self-merged files diffed against main: only branch lines differ. Walkthrough part stays AS.
Right after: typecheck 0; 144 of 145 green, the red one Q14 at "bottom", as item 3 names. A first run started no test (vitest's pool timed out); rerun.

ITEM 3: merged reading / built / mutation comment -> read. Each comment begins "RECORDED MUTATION(S) for <test>:"; that, and "in PanelQuestion.tsx", left out.
- Q14 (test as built): red, bottom / green / (Amendment 4, item 3) `let a following question take its place from the button's box as it is now. Expected failure: the other end, bottom.` -> bottom
- Q14 second: red, bottom 597 / green / `place a following question from the last press. Expected failure: bottom, 597 px.` -> bottom 597
- Q14 third: red, none after resize / green / `(a) keep the least height in `place`. Expected failure: none after the `resize`. (b) keep it when the buttons are live. Expected failure: 212 px at the end.` -> none after resize; 212 at the end
- Q22: red, no least height after first change / green / `(a) do not hold the least height to the greatest. Expected failure: 242 px where the panel ends at 300. (b) stop no click on the document. Expected failure: the panel's button is pressed once. (c) set no `justifyContent`. Expected failure: it is empty.` -> 242; pressed once; empty
- Q23: green / green / `let `pressedSpan` always read the box now. Expected failure: bottom, 672 px.` -> bottom 672
- Q24: red, bottom 597, none, live / green / `(a) let a question that follows no answer end the off state. Expected failure: no least height, and live buttons. (b) place that question from the last press. Expected failure: bottom, 597 px. (c) do not run the off effect again for a new question. Expected failure: live buttons. (d) hold the spot only while a question stands. Expected failure: the panel's button is pressed once too early.` -> none and live; bottom 597; live; pressed once
- Q24 second: red, bottom 597 / green / `set no off state for a note. Expected failure: no least height.` -> no least height
- P11: green / green / `take out `onPointerDown`'s early return for the block. Expected failure: bottom, 672 px.` -> bottom 672
- Q21: green / green / `in `confirmOpen` (App.tsx) set the note whatever stands. Expected failure: the question is gone.` -> gone
EARLIER, on 3d00e77f1, all red as recorded: P1 (room is the whole panel, 672 for 597); P10 (528 for 384); P3 (no block); P5 (top 528 for bottom 597); P6 (top 528 for bottom 672); P7 both (bottom 0; bottom 672); P9 both (bottom 66px, first one written anew at the two listeners; bottom 354); Q14 (above); Q19(a) (focus leaves the text field). Mutations of other files not run again; their lines still match once. Logs: my logs/three.

THE CODE, item 2
(a) Third argument gone; `placedRef` also keeps the box last used, and a follower takes it with no element. (b) The answered height lives in `off`, drawn only while it is set, capped at `place.maxHeight`. (c) A size change works end and height out anew; every click in the spot is stopped on the document, capture phase. (d) A follower asks nothing of the button. (e) `justifyContent: "flex-end"` at the bottom end only. (f) `off` has no question's number, ends only at a pointer seen outside the spot or a key; its effect runs again per `id`. (g) Limit: comment only. (h) Focus untouched.

MY SENTENCES IN COMMENTS (beside the mutations above)
PanelQuestion.tsx, header: "A question that follows while an answered block stands, the note among them, stands where that one stood: it is placed from the same box, that of the button pressed before the answered question. If the pointer then stands in the box of the button that answered, the buttons are off and a click there presses nothing until the pointer is seen outside that box, or a key is pressed, so that the second click of a double click answers nothing. Until then the block is also at least as high as the answered one was, within its greatest height (Amendment 4). A live question that nobody has answered and that another replaces when a picker returns is another matter: the new one is live at once."
Doc comments: "A press in the panel: the control, its box then, and where the panel began then. With no control: the box a question was last placed from, for the one that follows it." "An answer given with the pointer, for what may follow: the answered block's height then, and the box of the button that answered." "The pressed control's box now; if it is gone or out of the panel's view, or there is no control to ask, where the box stood under the panel's top." "The question that is placed, the press it was placed from, and the box last used for it, with the panel's top then." "The spot the pointer has to leave and the answered block's height, until the pointer is seen outside the spot or a key is pressed. It carries no question's number: it belongs to the spot." "One that follows an answered block, or comes while the spot is still off, takes the box last used; any other, the last press."
Off effect: "While the spot is off, the buttons of whatever question stands are off, and every click on the spot is stopped on the document, whatever lies there: a change of size can uncover it, and its question can go. It ends when the page sees the pointer outside the spot, or a key. Limit (Amendment 4, item 2 (g)): a click that a script or an assistive tool sends, with no pointer and no key before it, does not end it; nor does a second tap of a finger on the same spot, or the pointer going from the spot straight out of the window, or a picker coming up under it, and coming back with no move seen outside it. Once the question has gone, nothing shows that the spot is still dead. Nothing is pressed by it, and a move or a tap outside the spot, or any key, ends it. Run again for each question, since its buttons can be new elements."
Style: "The least height holds only while the spot is off. At the bottom end the block then shrinks from above, so its content lies at its lower edge: going live moves no button."
Tests: "Turn 2: Q14, and Amendment 4, item 3 (a question that follows, and P11), also with the question about changes and the note." "Clicks that reached a button of the panel." "Puts a question up, or takes it away: the export's, unless `kind` says the one about changes or the note of a dropped open." "The block's least height, and where its content lies." "A pointer event at `y`, in the buttons' width." "Runs `body` with `added` laid out beside the boxes above, and puts every box back." "A block 212 px high, and the spot of its first button from 640 to 660." "the app takes the note away at a press" "the panel's run is cancelled and has not settled"; App test header now names "Amendment 4's Q21".
Suite: "A launch with at least `count` entries in the start's list; [rest as before]" "C14 and Amendment 4, item 6: the question that follows, in two cells, each with an export that still runs at its readings. Open: the bottom end; the follower's buttons stand at the same place before and after they go live. The first Recover with Layers at 200 px: the top end; the least height covers the spot. Mutations: a following question is live at once. Open: no `justifyContent`, and the buttons move. Recover: no least height, and the block is lower than the answered one and the spot lies open." "read and put back in one turn of the page: nothing is painted between" "E8 takes `withApp`, since it exports, once for each of its two cells."

TEXTS OF ITEM 6, by place
- KNOWN-LIMITATIONS.md, end of item 135: the three sentences, byte for byte as in the form and ADV-2027-01-01-32.
- Its source comment gains: "Its last three sentences are the reviewer's, ruled in ADV-2027-01-01-32 (item 4) and entered by Amendment 4, item 6, of that form: the off state in frontends/shell/src/layout/PanelQuestion.tsx. The third of these sentences is read in the code and was not tried on a touch screen."
- Walkthrough, row AS1, now: "While the picker stands, click once on the map; then do the row again and click once on the empty part of the Layers panel instead." and "the question about changes stands at the bottom of the Layers panel, its text and both its buttons in the window, neither over the button nor over the map, and nothing below it has answered." ("about changes" is the row's own.)
- e2e/README.md: "E9a and E9b run first, since each needs exactly one entry in the start's list." "It has two cells: Open (the bottom end), where its buttons stand at the same place before and after they go live, and the first Recover with Layers at 200 px (the top end), where the block's least height covers the pressed spot. A cell in which the least height plays no part is inconclusive, never a pass."
- Suite: the wait and E8's two cells built; E9a/E9b order and E1's own count stood already.

END, bcc429ce3, tree clean (07:37:42Z to 07:48:12Z): typecheck 0; 68 files, 755 tests green; T-R6 4196 ms of 5000; node --check 0; verify-test-claims PASS; verify-cites PASS on the three; verify-quotes PASS on limitations and form, FAIL on the walkthrough (20 not found; main's, run in the reader, has the same 20 texts, none in Part AS). The check was not touched.

NUMSTAT against 7c23e5d35 without the form (added/removed; under frontends/shell unless KL): KNOWN-LIMITATIONS.md 10/6; MANUAL-WALKTHROUGH.md 11/0; e2e: README.md 12/3, console 5/3, jobs 4/4, lib 21/0, open-over-changes 198/8, regression 3/1, selection 1/0, table 5/4, unplaced-rows-timing 8/1, unplaced-rows 4/4; src: App.colour.test 5/1, App.conditions.test 7/1, App.openOverChanges.test 546/0, App.recording.test 5/1, App.recover.test 3/0, App.reopenNotApplied.test 7/6, App.selection.test 1/1, App.tsx 112/22, App.workspace.test 11/3, AdmissionPanel.test 31/0, AdmissionPanel 46/27, openPlace.test 37/0, openPlace 72/0, surfaceRegistry 6/0, OpenOverChangesAsk 40/0, PanelQuestion.test 200/9, PanelQuestion 101/21, RecoveryOffer.test 22/0, RecoveryOffer 24/5, saveProject.test 28/0, saveProject 3/0, savedView.test 52/0, savedView 31/0, workspaceState.test 27/0, workspaceState 14/2. Total 1,713 + 133.

DEPARTURES (with Q14's record, above)
1. Q22 asserts `justifyContent` after the first size change, so that on the merged code it fails first as named.
2. Against the order: three times I opened the saved output file of my own background command after its notice (last: step 2's run). Since then only my logs.
3. Vitest with --maxWorkers=3, mutations with 1.
4. E8's Recover cell clears and restores the least height in one evaluation to read the block without it.

THE RUNS IN THE APP, look first (the suite is parsed, never run)
- E8 Recover: top end at 200 px? follower by itself lower than the answered block? A spot left open is item 9's stop.
- E8 Open: higher while off than live (else inconclusive)? no button moved?
- Both mutated runs; E1, E2, E9a, E9b again.

NOT DONE: the app, any suite in its window, npm run build, cargo, the whole unit run, a hold, a publish, the class 8 record, CI.

REPORT PATH: state/consults/gates/2027-01-01-the-question-at-an-open-turn-2-build-worker-report-3.md

No hook, permission or check refused a call. One Write failed on the tool's own precondition ("File has not been read yet", its first words) on an old script of mine; I wrote into a new folder instead.

---

*Filed by the custodian as the worker gave it, unchanged.*
