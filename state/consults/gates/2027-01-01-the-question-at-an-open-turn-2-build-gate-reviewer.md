VERDICT: PASS WITH NOTES - I found no way for a change to be lost unasked beyond what item 135 and item 89 say or §31 lets stand, and nothing blocks; two sentences and three small test gaps are noted. `cut/the-question-at-an-open-turn-2 @ bb509440b40fc77a2854ef9dae7c41fd4aa66965`

REPORT PATH: state/consults/gates/2027-01-01-the-question-at-an-open-turn-2-build-gate-reviewer.md

**Head read:** the one above, against 7c23e5d35. My runs: the piece's tests unchanged (36 files, 364 passed), 34 changed-line runs and 7 probes through the real `App`. Status empty at the end, HEAD unchanged.

## The fifteen answers

**1. Can a change be lost unasked?** Not in the orders you name, within the limits the record already states. `confirmOpen` reads view and exports again after every answer and compares with the values read when the question came up.
- Filter check back while the question stands: asked again, nothing sent (probe).
- A project's Recover landing while it stands: asked again (probe). One still in flight when the open begins is L6, in item 89 and a source comment.
- An edit while it stands, or between two questions: asked again (Q18, both Q8 cases; each red when mutated).
- A save resolving while it stands: the question stays. By reading, no second one follows if nothing else changed. An edit made after Save was pressed is asked about (probe).
- A cancelled open settling late: it frees nothing of the other side's run (probe). If it is admitted after all, it replaces the view: L1/L9, a §31 timing case named in the comment in `confirmOpen`.
- Panel and list at once: the second open answers the standing question no. The first returns `open.dropped` with nothing sent, and the second asks (probe). If a run already holds the place, the second is dropped with S6.
- One doubt, by reading only: `settle` frees the place just before React renders the admitted view, and `workspaceRef` is written at that render. A picker result landing in that gap would be compared with the old view. It needs timing inside one turn of the event loop, so it does not block (§31). Name it in the comment in `confirmOpen`.

**2. The baseline.** A start's Recover writes `null` (always asks), a rebind writes no cards plus the kept style, a reopen the values applied, a save the values sent. An edit writes none, and the resource is compared. I found no wrong path in either direction. A just-reopened, untouched project is not asked: probed by Open project, the copy answer and re-link, with three cards, one of them off, and with no filter. By reading, the row, same-project and command routes share `reopenPath`.

**3. The place.** `settle` and `cancel` compare the run's token. It is freed in `runAdmitPath`'s `finally` on success, refusal and throw, independent of mounting. A dropped call frees nothing (Q16 mutated: red). I found no path that keeps it for ever or frees it for another. A host call that never settles keeps it until Cancel, and that side still waits afterwards, as designed.

**4. Amendment 4's rule,** read in this code:
- Where: placed from the box kept from before the answered question. Holds.
- Height: at least the answered block's while off, capped by the greatest height. Holds.
- Alive: at a pointer move or press outside the spot, or a key. Holds.
- Dead spot: a document listener stops clicks there, also when the question has gone. Holds.
- The note: same rule. Holds.
I found no press, key, scroll, size change or order that meets item 10. Scrolling moves the text, but a click on the spot stays stopped.

**5. Tests.**
- *Item 3's table on e89969e0c* (its `PanelQuestion.tsx` put back, equal to the commit's file, under today's tests): Q14 and its second and third cases, Q22, Q24 and its second case are red at the named readings. Q23, P11 and Q21 are green. As named.
- *Mutations made again:* Q14 (first, second, both of the third), Q22 a to c, Q24 a to d and its second case: all red as named. Earlier ones: Q5, Q6, Q7, Q8 a and b, Q11, Q12 a, Q13, Q15 b, Q16 b, Q18, Q20 b, Q21: all red as named.
- *The builder's question on Q14's first mutation:* the builder is right. "Mark no button off, and stop no click on the spot" goes red at "off under the pointer", as the comment says. Never setting the off state goes red earlier, at the height, and is another mutation.
- *My own, five green:* (i) no `pointerdown` listener for leaving the spot; (ii) the block's own click stop gone, harmless beside the document's; (iii) a rebind's baseline that keeps Colour by; (iv) the `null` write removed rather than replaced; (v) Q5 with the view read in a timer, a fault of my edit, since made rightly and red. Two others were red: the cards of a reopened project left out, and `releaseOpen` missing from the list's run.
- *Wrong reason:* none found. *Older assertions:* none weakened; the changes are the `asks` argument and ordered clicks.
- *The four small rules* (I take them from worker-report-1, not from the ruling's own list): dismissed re-link picker, now Q20; controls off, now Q17 and Q20, except the forms' disabled state, which Amendment 1 states; the note going at the next press or key, now Q11 and Q19; no note over a question, now Q21. No test is owed for these.

**6. The merge.** By my script, for every file both sides changed: no line of main's outside a conflict is lost, and files only main changed equal main's. In `PanelQuestion.tsx` and its test, each of turn 1's missing lines is replaced by turn 2's form of it. `placeQuestion.ts` and its test are unchanged.

**7. The third button.** Right and whole. All three buttons of the copy question are off while the list holds the place and live again at its Cancel. Left live, the third would clear a question whose two answers are off.

**8. The words.** By script, S1 to S9 stand byte for byte in their places, and item 135 is S10 plus its three sentences, whole. Items 76, 89 and 113 point to 135. Source comments, walkthrough row, Prerequisites sentence and README match the code. I found no sentence of the human's changed or made untrue, and the export's question keeps its words. S10 on "after the open has begun" is true if "begun" means sent, and open to the other reading: finding D1.

**9. The runs in the app.** They show what section 4 and Amendment 4 ask, with these limits.
- E3 to E8 each have a mutated run that is red. E8 "live at once" was inconclusive twice at bcc429ce3, which is no pass, and red by its own reading at 7b8ccd352.
- I found no E step that passes without its event.
- No button moved when it came alive in E8's Open cell; the mutated run without `justifyContent` is red there. The pressed spot stayed covered.
- The follower was shorter than the question in both cells: 256 against 310, and 361 against 364. The second margin is 3 px, so that cell is a weak witness.
- All runs hold at this head: bcc429ce3 to HEAD changes `e2e/open-over-changes.mjs` and one line of `e2e/README.md`, nothing else.

**10. T-R6.** 1,901 ms in the whole run (2,097 of 2,097 passed), under the default 5,000 ms. No limit is set in the config or the test. Its text changed only for the ordered click.

**11. The stops.**
- Section 5: 1, 2, 3, 4, 5, 7, 8 and 9 not met. 6: not met in the suites that ran; for the timing suite it is not shown whether the question came.
- Amendment 1: not met. Amendment 2 (size and end), as Amendment 4 item 4 reads it: not met.
- Amendment 4: table as named; no line past the stop, no 38th file; E8's Recover cell did not leave the spot open. Not met.
- Section 8, 1 to 11: none met.

**12. The bounds.** 1,714 added and 133 removed, 1,847 in 37 files, form not in the diff. No line of `styles.css`, `look.css`, kernel, engine or `protocol/`. Added plus removed, with section 7's figure in brackets where it has one:
- Product: savedView 31 (45), openPlace 72 (40), OpenOverChangesAsk 40 (45), workspaceState 16 (45), saveProject 3 (12), App 134 (140), AdmissionPanel 73 (48), RecoveryOffer 29 (25), PanelQuestion 122 (35), surfaceRegistry 6 (5).
- Tests: savedView 52 (90), openPlace 37 (50), App.openOverChanges 546 (355), workspaceState 27 (60), saveProject 28 (30), AdmissionPanel 31 (40), RecoveryOffer 22 (30), PanelQuestion 209 (40), App.selection 2 (5), App.workspace 14 (12), App.colour 6 (6), App.recording 6 (6), App.recover 3, App.conditions 8, App.reopenNotApplied 13.
- e2e: open-over-changes 207 (242), lib 21 (42), console 8 (8), jobs 8 (6), regression 4 (4), table 9 (8), unplaced-rows 8 (4), unplaced-rows-timing 9 (10), selection 1 (2), README 15 (10).
- Documents: KNOWN-LIMITATIONS 16 (22), walkthrough 11 (12).
Ten files with a figure are over it; Amendments 1 and 4 cover the total. The class 8 record is still owed (N2).

**13. CI.** By ci.txt, which the custodian read: three checks succeeded at this head, 8 rows at 7b8ccd352, 14 at bcc429ce3. I did not ask GitHub. I rest on it for the tauri build, the whole unit run and cargo at this head, not for the missing checks. By my own count all 14 non-merge commits carry a sign-off.

**14. The human's three rules,** kept: the question shows no count; no control sits inside the text that scrolls; nothing here moves the map or its scale.

**15. Posture.**
(a) docs/09: changes nothing. No new trust boundary, file or secret.
(b) How the data plane admits a consumer: changes nothing. The place is state of the page; no ticket, limit or consumer is touched.
(c) What the page may call: changes nothing. No command or capability is added.

## Amendment 5, sentence by sentence
- Head and class: true. "No line of product code changes with it" holds by the diff.
- Item 1: true, except that its sentence on the unit tests says more than they hold (D2).
- Item 2: true (364 and 385), rightly left open.
- Item 3: true. The suite judges the first reading whole before it asks at the second. No check is weaker.
- Item 4: true.
- Item 5: true of the tester's report; the cause is rightly called unverified.
- Item 6: true (three mutated runs red, heights as stated, two files in the comparison).
- Item 7: true by my count.
- Posture line: true.

## Findings. None blocks.

**D1, Documentation, must be settled before the merge; the pair goes to the advisor.** Item 135 (S10, the advisor's wording, not the human's). A reader can take "begun" as the press of Open, yet an edit made while the question stands is asked about. Not blocking: the sentence is true in its other reading and errs towards caution.
OLD: "about a change made after the open has begun"
NEW: "about a change made while the new data is being opened"
Clause check: while the picker or a question stands nothing is sent, and the loop reads again. Once the place is taken the open is sent, and later edits are not asked about.

**D2, Documentation, before Amendment 5 goes on main.** Item 1. The tests hold end and height in numbers; the covering follows from these, and no run needed the height for it.
OLD: "That the least height covers the spot rests on the unit tests that hold it in numbers, Q14, Q22 and Q24 of Amendment 4, item 3."
NEW: "That the spot stays covered follows from the end and the least height, which Q14, Q22 and Q24 of Amendment 4, item 3, hold in numbers; no run has shown a case in which the least height was needed for it."

**N1, Evidence, a test owed, not blocking.** Item 135 says "On a touch screen, tap somewhere else first." That rests on the `pointerdown` listener `left` in `PanelQuestion.tsx`, and no test goes red without it. Not blocking because the code does it: my probe on unchanged code shows a tap on the spot leaves the buttons off and a tap elsewhere makes them live. Change: in Q14, after "a move inside the pressed spot", send those two `pointerdown` events and assert both states, with the listener's removal as recorded mutation. This may not fit in the 3 lines left under the stop; the advisor decides whether it comes now or in a later piece.

**N2, Documentation, before the merge.** The class 8 record of the final figures (Amendment 1 item 6, Amendment 4 item 8) is not written. Taking main in again, which KNOWN-LIMITATIONS.md needs, can pass the stop of 1,850.

**N3, Evidence, suggestion, not blocking.** Two behaviours are right but untested. A rebind's baseline leaves Colour by out; a fault there asks too often and loses nothing. The `null` write after a start's Recover matters beyond the rebind's baseline only when the recovered values equal it; Q5 does not reach that.

**N4, Documentation, suggestion.** Name the gap between `settle` and the render (answer 1) in the source comment of `confirmOpen`.

Architecture: no finding.

## Not established
- The gap between `settle` and the render: by reading, not provoked.
- Whether the question came in the timing suite.
- Touch on a real screen, a release build, and how the block looks.
- A case in the app in which the least height is what covers the spot.
- CI beyond ci.txt.
- `handleReopened` together with pull request 553.
- I needed no place beyond the order's.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
