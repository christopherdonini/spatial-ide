VERDICT: PASS WITH NOTES - a press on Discard sends nothing, the answer removes the record of that press and no other, and what is left is three comments and the text of the pull request.

Read: branch cut/a-discard-asks-first @ 96a148ab4de8aae72f74188c02ac4c2a6f102ef2, against main at b73d5386cbfa5bc96f32d064c4ef68a6fa541c56. By reading only; I ran nothing.

**1. Who owns the question.** One state. `askRef` in `App.tsx` holds the question that can be answered, and `asking` holds what is drawn. Every writer writes both in one turn, and the new ones (`ask`, `drop`, `answerDiscard`) do too. The list keeps no copy. A fourth kind needs its own branch in `answerOpenAsk` and in the `question` prop, because both take every kind they do not name for the export's question; there "go on" cancels exports. The compiler would not object, and the code does not say it (F3).

**2. Orders the form did not name.**
- A panel open is cancelled but not settled, Discard is pressed, then a file is picked. `confirmOpen` drops the open and the Discard's question stays. Note S6 is not shown, because a question stands, so nothing tells the user that the file was not opened. Turn 2 ruled that the note never replaces a question, but this piece makes the case easier to reach. Nothing is lost (F2).
- A project's Recover while a start's question stands: the question stays, as the form says. Its entry is another one.
- A yes, then an open while the discard is in flight: the same as before this piece.
- Discard pressed while the note stands: the press or key removes the note first, then the question comes.
- An open's question is set but not yet drawn, and the old Discard button is clicked: the kinds or numbers differ, so nothing happens.
- An export ends under the question and its statement changes the panel's size: the block is placed anew. This is the known rest.
- A list read anew is a new mount; the unmount answers no.

**3. Record and words.** They cannot part. `discard` takes place, words and record from one `entry` of one render, and the same `entry` goes to `discardEntry` after the yes. The record's content can change through another window; the comment at `discard` says so.

**4. The three things of ruling 29.**
- Reused id: no. `askSeqRef` rises for each question, and it is also the `key`. T5 and 20 of 20 trials show a new button.
- Answered entries not counted: no. The count is the length of `listed.entries`. T2 and the A1 trials read "Entry 2 of 2".
- The entry's words scrolled away: not at the two measured widths, where nothing was cut. A new question starts at the top of its text, place and entry first, so in a low window Q2 is hidden first.

**5. The return in `answerOpenAsk`.** Worth its line. I too find no path to it. Without it, an open's "go on" that met a Discard's question would run the export branch and then answer yes, which removes a record. It fails to the safe side. The handlers share one slot, as they should.

**6. What stays open.** Live buttons are told at `discardQuestion`. The block being clear of the button and not of the point, in a window of any size, is told only in the form and the pull request; the limitations' comments have the small window alone. F1 puts it where the next builder looks. No user sentence is owed at the merge: none of the present ones denies this rest. The sentence of ruling 76, item 5, is enough if it lands before any version that holds this piece.

**7. ADR-006 and ADR-036.** Both kept. The question is the explicit approval, and "The app has no Undo for that" declares the act irreversible. ADR-006 also asks for an audit log; there is none, before or after, and the form says so and names the node. ADR-036 section 9, "declining clears the record", stays true: declining is now the answer. I found no document that says more or less than the app does.

**8. Turn 2's contract.** Kept: one question, the same placing, focus, Escape and off state; `PanelQuestion.tsx` and `placeQuestion.ts` are unchanged. Its form is overtaken in the places this form lists. Limitation 136 does not mislead: its last sentences speak of a question that follows an answer. The header of `PanelQuestion.tsx` names only a returning picker as what replaces a live question. That is now too narrow (F5).

**9. Claims, and the merge.** The limitations, walkthrough and suite README say no more than code, tests and run show. The pull request's text is out of date in two places (F4). The closing amendment should claim the app's behaviour only for the six rows that ran; D4, A2, A3 and D3 at 260 px did not. The Console row `recovery.discardAsked` was not seen by name in the app; T3 holds it.
The merge: main's only product change is in the residency session, where the status line goes sooner at a move. By its form it changes nothing in `App.tsx`, and the status bar has a fixed height, so the Layers panel keeps its size. The launcher changes how a port is asked and what an error says. Neither touches the lists, the question or its placing, so the run at e858ae128 holds here by reading. `recover.mjs` has not run with the new launcher.

**10. The next pieces.** Nothing stands in their way. The height cap belongs in `placeQuestion`, which is untouched. A lasting audit record belongs in the kernel behind `discard_recoverable`. The re-link shares only `confirmOpen`.

**11. What the human will see.** You press Discard beside a session's changes, and nothing is removed. A framed box lies over the top or bottom of the Layers panel, away from your pointer. It says which entry it means ("Entry 1 of 2 in this list:"), repeats the file name and time, and says that Discard removes the changes kept on this computer and that there is no Undo. Below are Keep and Discard. At 260 px it covers the list's heading, and both entries stay in sight. At 200 px Discard runs over two lines.
It does not say what the changes are or how many, that Recover is the other way, or that your data file and saved project stay untouched.
Reasons against the words: the list shows no numbers, so you must count, answered entries included. The list's button and the question's button have the same name. On a project's entry, "removes the changes" could be feared to mean the saved project. None blocks; they are for the human's sight.

**12. The stops of section 8.** Worker: none met. 538 lines and 13 files are under 720 and 13; no existing unit assertion changed; no file outside the table as amended. Tester: none of the four met in 20 counted trials. The falsifier was not met.

**13. The three rules.**
- An operation says what it uses: one entry, named above the button that discards it.
- Scrolling: only the question's text can scroll, and it holds no control.
- Opening a tool never moves the map: the box lies over the panel and changes no region's size.

**14. Posture.**
(a) docs/09: changes nothing; a question now stands before a call that existed.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing; no stream, ticket or origin is touched.
(c) What the page may call: changes nothing; no command and no permission is added.

**FINDINGS.** None blocks. None touches the human's words; all are the project's own text. Words only: F1 to F4 go in before the merge with no re-gate. Each OLD text is in `App.tsx`, in the named comment.

**F1, Documentation, wording only.** Comment at `discardQuestion`.
OLD: `while a key pressed the Discard, can answer Discard.`
NEW: `while a key pressed the Discard, can answer Discard. Nor is a change of the window's or the panel's inner size, or Layers closed and opened again, while it stands: the block is then placed anew, clear of a Discard pressed by pointer as it is then and not of the point of the press, so if the list has moved too, a button can come under a resting pointer, in a window of any size.`
Checked: `read` in `PanelQuestion` runs at a resize, at the panel's observer and when `hidden` changes; `pressedSpan` takes the button's box now; a key leaves no pressed button.

**F2, Documentation, wording only.** Comment at `confirmOpen`.
OLD: `An open is dropped while another holds the place.`
NEW: `An open is dropped while another holds the place or a cancelled one of its side has not settled, with the note S6 only when no question stands: beside a standing question, a Discard's too, nothing says that it was dropped.`
Checked: `blocks` in `openPlace.ts`; the test of `askRef.current` before the note. Whether that open should get a word is a small question for the plan, not for this piece.

**F3, Documentation, wording only.** Comment at `OpenAsk`.
OLD: `it is for no run, and holds its number and its list.`
NEW: `it is for no run, and holds its number and its list. A further kind needs its own branch in answerOpenAsk and in the question prop: both take a kind they do not name for the export's question.`
Checked: the last branch of each is the export's.

**F4, Documentation, wording only.** The pull request's text.
OLD: `**Draft.** The run in the app's window comes first, then both build gates. Nothing of this has been seen in the running app yet.`
NEW: `**Seen in the app** at e858ae128, on Windows, in a window of 1366 x 768 with Layers at 260 and 200 px: 20 of 20 timed double presses brought a question, and no record went without an answer.`
OLD: `is changed and has not been run.`
NEW: `is changed and passed once at e858ae128.`
Checked against the tester's report; the custodian adds the gates' results.

**F5, Documentation, for the next piece.** The header of `PanelQuestion.tsx`: "when a picker returns" should also name a press on a Discard. Section 8 stops this piece if that file changes, so it goes with the height cap's node. It is narrow, not untrue.

**Owed by the closing amendment:** the class 8 record of the final figures (`App.tsx` 68 lines against 50), and the six rows by name.

**NOT ESTABLISHED**
- The end of the checks at 96a148ab4: three kinds of job were still running in the list I was given.
- That the merge resolved nothing by hand: I read the result, not the history.
- Any behaviour by a run of mine; the mutations are the builder's account and the reviewer's to try.
- The pictures: I know them from the tester's account.
- The tester's report behind "272 of 360", which lies outside the order's list: I compared the figure with the form only.
- Other window sizes, touch, a release build, macOS, Linux.

REPORT PATH: state/consults/gates/2027-01-01-a-discard-asks-first-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
