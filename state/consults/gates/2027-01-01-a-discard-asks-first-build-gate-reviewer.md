VERDICT: PASS WITH NOTES - in every order of events I tried or read, a record goes only after an answer to the question that named it; no Correctness or Evidence finding blocks, and five Documentation findings are to be put right before the merge.

cut/a-discard-asks-first @ 96a148ab4de8aae72f74188c02ac4c2a6f102ef2

**1. Can a record go without an answer to a question that named it? No.**
`discardEntry` is the only caller of `discardRecoverable`, and `discard` in `RecoveryOffer.tsx` reaches it only after `discardQuestion.ask` answers true. Only `answerDiscard(id, true)` gives true. "Probe" is a test of mine, taken back.
- Press in the task in which an open ends: the project's question goes with its list, nothing removed (probe).
- Double press: asks anew, nothing removed (T5; the app, 20 of 20).
- Press on the other list: replaces the question, no row, nothing removed (probe).
- A Recover: the project's own answers its question no (T7). A start's Recover does so through `confirmOpen` (probe). A start's question outlives a project's Recover and is then answered for its own record (probe).
- Export reported: the question stands; the answer cancels nothing (T10).
- Another project takes the place: question gone (T6). An open that is refused leaves the question standing, same record (probe).
- List read anew: only at a new mount, and the unmount drops the question. Double effects of a development build: one answer, one discard (probe).
- Layers closed and opened, window resized: same question, same record (T2, probe).

What remains is a click made without reading it: after a key with the pointer resting, after a press from memory, or after a change of size. The form tells all three.

**2. Can an answer remove another record? No.** The answer knows its record by `entry.record`, held in the call of the press. Words and places are only shown. T2 and T9 turn red when the record is read at the answer. An answered entry keeps its place, so the number stays true.

**3. Ruling 29's three things.**
- Reused id: not found. Every question takes `++askSeqRef.current`; T5 is red with the number used again.
- Answered entries not counted: not found. `listed.entries` is counted whole; T2 is red otherwise; the app showed "Entry 2 of 2" after a Recover.
- Entry's words scrolled out of sight: not found. They come before Q2, the text begins at its top, and a second question begins there even when the first was scrolled (probe). In all 20 trials nothing was cut. By reading: at 200 px the block wants 323 px and may have 314 when the pressed Discard stands at the middle of the panel. Then, or with a long file name, the end of the text scrolls; the place and the start of the entry stay in sight.

**4. One question.** No second state: `askRef` and `asking` only, one `PanelQuestion`. A Discard answers an open's question no and that open is dropped. An open answers a Discard's question no and nothing is removed.
`answerOpenAsk`'s return: I found one path. In one task, before the page is drawn again, a script presses the list's Discard and then the old "Open anyway". Without the line the record is then removed and a false export row written; with it, neither. A person cannot do this, since the page is drawn between two events. The line is right to have.

**5. Press begun on one question, ended on the next.** Pointer: the old button is no longer in the page, so the click falls on the block and answers nothing (probe). Key, by reading: the focus moves to the block, so the key's release meets no button.

**6. Turn 2's rules: unchanged.** `handleExportRunning`, `dropOpen`, `openPlace.ts` and `PanelQuestion.tsx` are untouched, and the tests of `App.openOverChanges.test.tsx` are green. The header of `PanelQuestion.tsx`: no, it misleads into no fault. It is narrower than the code, and what it says of a new question, live at once, is also true here.

**7. Tests.** With the product code of before the change, T1 to T10 are red (11 cases), each at "nothing before the answer", because a record went; T11 and T12 are green. At the head 187 tests in the touched and related files are green.
- The form's mutations made again, each red by name and for its reason: T1, T2 (both), T3 (both), T5 (all three), T6, T7, T8, T9, T9 second case, T10 (both), T11, T12. T4's three I did not make.
- My own: Escape sent to `answerOpenAsk` is red (T3). Four stay green: no list compared in `drop`; no number compared in `answerDiscard`; no return in `answerOpenAsk`; an answered block's Discard still wired (harmless, no question stands then). See E1.
- No older assertion is changed or weakened; the removed test lines are renders and mock set-up.

**8. The suite.** DISCARD and A1 judge what the form says. DISCARD needs the question, a wait and the folder still there. A1's second press must take the focus to the list's button and a new question must take it back; one question and two folders must then stand. I found no way for a step to pass without its event. The added check is right: without it, a press on the block's own ground would pass the focus reading.

**9. The run and the merge.** I recounted the facts by my own script: 20 of 20 trials meet every condition. Both presses went down and up on the list's Discard; the group label was Q5; the second question had another button element; the block never covered the point; the buttons were in the window and on; the sizes were equal at every reading; both folders stood before any answer. None was uncounted or inconclusive. The two answered trials removed the named record. The window stayed in all seven launches.
- Two second presses of D3 came late (563 and 233 ms after the first): still a second press at the point, hardly a double click.
- K: with no earlier question, Enter and Space each brought the question under the resting pointer, and the click removed the named record. This is item 3, and it settles the half of the pending sentence for item 136 that had only been read.
- Not shown in the app: the row `recovery.discardAsked` by name. T3, T5 and T10 hold it.
- The merge, by script: the tree made again from both parents equals the head's; main's files not touched by the piece are main's bytes; in all 13 files the piece's lines are its own. Main brought the residency sentence on a move, its tests and `e2e/lib.mjs`'s words for a port that never answers. None touches the lists, the question or the panel. The run holds at this head, by reading; nobody has run the app here.

**10. The sentences.** Each NEW of section 2.8 stands byte for byte once (row 9 twice), each OLD is gone; row 18 has Amendment 1's words. I read each against the code: true.
- AI8's own sentence: true in each clause, and a person would read it right.
- The source comments' small-window case: true, and it does not say "only", so it does not mislead into a fault. It is narrower than item 4; see D2.

**11. The walkthrough.** Yes. AI2, AI4 and AI6 can be done as written; "in the question" tells the two Discard buttons apart. No other row presses Discard.

**12. What a person will see.** After a press on Discard, a dark box lies over the top or the bottom of the Layers panel, away from the button. It says which entry of how many, then the file's name and the time of its last change, then that Discard removes the changes the app keeps on this computer for this entry and that the app has no Undo for that. Below are Keep, then Discard. The list stays visible beside it, with its own Discard of the same name. At 260 and 200 px all of it is in sight; at 200 the Discard label takes two lines. The focus is on the box, not on a button; Tab reaches Keep first; Escape keeps and returns to the pressed button. Every string carries the placeholder mark, which makes the box longer than it will be.

**13. Stops and bounds.** Worker's stops, none met: no file outside the table but the allowed thirteenth; no old assertion changed; 534 is on main; turn 2 took the third kind; the ceiling is not reached; no suite is red. Tester's four: none met. By my script: 13 files, 538 lines (492 and 46), under 720. Over their rows of section 7: `App.tsx` 68 for 50, `App.recover.test.tsx` 264 for 255, `DiscardAsk.tsx` 46 for 45. All others are under.

**14. CI.** By `ci.txt`, every listed run at e858ae128 ended in success. At this head the shell's check, the packaging build and the plan check were still running when it was written; I do not rest on them. They must be read before the merge. My own at this head: `tsc --noEmit` clean, and the tests named under 7.

**15. The three rules.**
- Records named: the question names the one entry above the button that discards it.
- Scrolling: only the question's text scrolls, it holds no control, and nothing reacts to it.
- Opening a tool: the box lies over the panel, changes no region's size and never moves the map.

**16. Posture.**
(a) docs/09: changes nothing. It adds the approval that a class 3 act requires, before a call that exists.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
(c) What the page may call: changes nothing. No command and no permission is added.

**FINDINGS**

Correctness: none.

Architecture: none.

**E1, Evidence, does not block.** Three guards of Amendment 1, item 2, have no test that turns red without them: the list in `drop`, the number in `answerDiscard`, the return in `answerOpenAsk`. Only the first can be met in ordinary use, and its loss would drop a start's question and remove nothing. My probes turn red for each. Described change: one test for the first, in `App.recover.test.tsx`: both lists on the page, a start's Discard asks, the project's Recover runs, the question still stands and its answer discards the start's record. It can follow in a later piece.

**D1, Documentation, wording alone.** The pull request's text is out of date.
OLD: "**Draft.** The run in the app's window comes first, then both build gates. Nothing of this has been seen in the running app yet."
NEW: "The run in the app's window was made at e858ae128, before main was taken in: 20 of 20 trials gave a question at each press, and no record went without an answer."
OLD: "`e2e/recover.mjs` is changed and has not been run."
NEW: "`e2e/recover.mjs` is changed; every step passed in its one run at e858ae128."

**D2, Documentation, wording alone; a worker's comment, not the human's words.** `App.tsx`, the comment at `discardQuestion`, leaves out item 4's case.
OLD: "or a mouse click where the pointer rested while a key pressed the Discard, can answer Discard."
NEW: "or a mouse click where the pointer rested while a key pressed the Discard, can answer Discard. So can a click where the pointer rests after the window's or the panel's inner size changed, or Layers was closed and opened, when the list has moved too: the block is then placed anew, clear of the pressed button and not of the point of the press."
Clause check: `read()` in `PanelQuestion.tsx` places the block from the button's box as it then is; my trial of Amendment 1 saw this for the window, the panel, and Layers closed and opened.

**D3, Documentation, the form.** Section 5 says that the act's record is a session log line "only when it is refused". `discard_and_log` in `src-tauri/src/commands.rs` writes `recovery-discarded kind=unsaved` or `kind=project` on success as well. Nothing in this piece changes that. Described change: the closing amendment corrects it in one sentence.

**D4, Documentation, owed.** The class 8 record with the final figure and the three rows over, as item 9 of Amendment 1 asks.

**D5, Documentation, wording alone.** In the form on main, section 10 holds a stray line "No call was refused." Described change: the closing amendment names it as no part of the form.

For the words' pull request that follows, not this one: the header of `PanelQuestion.tsx` may say "when a picker returns or a Discard of the recovery list is pressed".

**NOT ESTABLISHED**
- The app at this head; the checks still running there.
- A hand's double click, touch, other window sizes, a release build, macOS and Linux.
- In the app: a press after a size change, and a press held from one question to the next.
- T4's mutations, and the suite's own recorded mutation.
- The reading at 200 px with the Discard at mid-panel: arithmetic from the run's boxes, not seen.

The checkout is at the head with an empty status; nothing of mine runs.

REPORT PATH: state/consults/gates/2027-01-01-a-discard-asks-first-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
