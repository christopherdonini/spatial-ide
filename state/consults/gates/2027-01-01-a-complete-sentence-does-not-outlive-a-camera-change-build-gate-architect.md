VERDICT: PASS WITH NOTES - the code does what the form says and no order of events I walked ends untrue; four findings of wording remain, and none blocks.

Head read: cut/a-complete-sentence-goes-with-a-move-onto-new-ground @ 4d371da6444924d8ecf8a5b8e31714ec52ac24b4. Everything here is by reading. I ran nothing. "The session" is `candidateArmSession.ts`.

REPORT PATH: state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-build-gate-architect.md

**THE THIRTEEN ANSWERS**

1. **Who owns "complete".** `completeSentenceStands` is a record of what was sent, not a second truth. `isFillComplete` and the settled state still decide whether the view is complete.
   - **Written** in the three places needed: false at the start of `emitResidencyStatus`, true at its complete end, false at the withdrawal.
   - **Read** only in `onViewportChanged`, always with `standingWithinBudgetComplete`. The pair cannot be true under another sentence: each place that sets the older record true first resets the new one, and each sender of another sentence finds or leaves the older one false.
   - **The next builder** who puts another sentence on the line without `emitResidencyStatus` must set `standingWithinBudgetComplete` to false, or the next move takes that sentence away. The code does not say so there (N1).

2. **Orders the form did not name.** All end true or empty.
   - The map grows during the wait, after the withdrawal: `viewShown` makes `emitResidencyStatus` run; it is not settled, the older record is false, nothing is sent.
   - It grows during the wait, before a withdrawal: the clearing branch withdraws once, and the move finds both records false.
   - Apply or Clear in the wait: the wait is cancelled and `query-issued` clears the line.
   - Cancel in the wait: its own sentence stands, and a later move leaves it.
   - A refused Apply after a complete view: the older record is false, so the refusal's sentence stays.
   - The session ends or stops in the wait: the guard sends nothing, and App hides the line.
   - No tile frame, or no canvas: `isBoxWhole` is true, nothing is withdrawn. So each withdrawal has a frame, and its wait ends in a plan unless one of the events above ends it.
   - A first look, a tile or the unplaced-rows statement still running: the complete sentence cannot stand then.

3. **Reuse of the event.** No other reader learns anything untrue. Outside tests, `App.tsx`, `residencyStatus.ts` and the session alone name it; no file of `e2e` and not `recorder.ts` does. The strip is fed by `onLoadFailed`. The plain look goes with the element. The bar has a fixed height, so an empty line moves nothing. The render trace gets no line for a withdrawal, as the form says. `unplaced-rows-timing.mjs` notes the line's last change, so that figure is not comparable across the two builds; the form declares it.

4. **The note of ADR-028.** True of the code; rightly last in the file, with only text appended. It says what it allows (the withdrawal before the plan) and what it does not (new words, a request, a timer, other sentences). The note of 2026-12-24 on the view shown still says the earlier sentence stays during a move. A reader who stops there is misled, but the new note supersedes it by name, and an accepted ADR is only appended to.

5. **The contracts.** ADR-028 Amendment 2 part (c) is better kept: the claim goes at the gesture, not at the plan. Amendment 3's protection is untouched. ADR-010 rule 5 and docs/01 principle 8 are better kept. Staleness still not told: during a move and its wait, the not-loaded, failed and over-budget sentences speak of the earlier view; an over-budget sentence can stand through a fill (own node); the one render between the report and the line; the baseline arm; limitation 90.

6. **Limitation 130's comment.** True, clause by clause, with the joined sentence as ruled. No limitation is owed that nobody has written.

7. **The three comments in App.tsx.**
   - `notAppliedMark`: no.
   - `endMarkIssued`: no.
   - The wiring of `onTileRequestIssued`: no.

   Each leaves out the first look that `askRefusedLookAgain` issues. The worst case is a builder who takes the callback for tiles only and drops that call, so that the mark stays. The callback's own doc in the session names that look. I find no case that this piece adds to them; that agrees with ruling-62 item 4.

8. **The next pieces.** Nothing here stands in their way.
   - **A larger map's form must say:** whether growth goes through `onViewportChanged` (then the three tests of `isBoxWhole` and this withdrawal apply) or keeps `viewShown` (two tests, and the not-loaded sentence), and which rule holds if both remain; what the line says between the growth and the plan; and that an ask through `handleViewportChange` while `refusedLookStanding` is true can ask for a whole first look.
   - **The click's form must say:** it reads neither the status line nor `completeSentenceStands`. An empty line means "not known", never "nothing there". It asks the session whether the clicked place is whole, and gives "no feature there" only then; limitation 90 stays.

9. **Claims.** The form, the note, the limitation, the README and the code's comments hold, but for N1's words. Wider than the evidence, or stale: row AT1 (N2), the pull request's text (N3), any use of the picture as proof (N4). In the app, step A shows the change by the order of console lines: at the base the line goes after the last view-state line, at the head before it. Not exercised in the app, so unit tests or reading only: the plain look's going, the other sentences during a move, the painting order.

10. **What the human will see.**
    - **When it goes:** while they drag or zoom out, "Showing all features in view." goes at the first reported view that reaches past ground known to be whole.
    - **How long:** for the rest of the move, then 120 ms after the last report, then until every tile the view needs has ended. The code sets no upper limit on that last part. If nothing was missing, the words are back at the plan.
    - **When not:** on a zoom in, on a move inside planned or whole ground, and in a small file whose first load held every row. No other sentence goes this way.
    - **An honest reason against it:** an empty line does not say why it is empty. It can read as "nothing to report", it also comes over ground that holds no features, and a short move out and back blinks once. The draft should name this. In its favour: the line was already empty during each fill.

11. **Stops and block-on-sight.** None met, as far as reading shows: 11 files and 542 lines against 13 and 680; step D agrees at base and head. C6 under M7 and C13 under M12 stay green in part, and the tests' comments disclose it. Every sender has a product caller; the seam from the session to App uses an event App already reads.

12. **The human's three rules.**
    - An operation says which records it uses: no operation is added or changed.
    - Scrolling changes no control that is not open: a wheel turn can empty one line of text; no control changes.
    - Opening a tool never moves the map: no tool is opened and no camera is written.

13. **Posture.**
    (a) docs/09: changes nothing.
    (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
    (c) What the page may call: changes nothing.

**FINDINGS**

None is the human's wording. Each is to be fixed before the merge, with no new gate.

**N1. Documentation, wording alone. Does not block.** Session, the comment at `completeSentenceStands`. "Writes neither" can be read as "neither record", but a Cancel and a new look do clear the older one. The duty from answer 1 is missing.
- OLD: `A Cancel, a new first look or a refused one writes neither, so it can stay`
- NEW: `A Cancel, a new first look or a refused one does not write this one, so it can stay`
- OLD: `which is ``false`` then. */` (the word false in single backticks, as in the file)
- NEW: the same words, then before the closing mark: `A new sender that puts another sentence on the line without emitResidencyStatus must set standingWithinBudgetComplete to false, or the next move takes that sentence away.`
- Clauses checked: `relinquishFill` and `reissueUnrestricted` write only the older record; the condition in `onViewportChanged` reads both and does not ask which sentence stands.

**N2. Documentation, wording alone. Does not block.** `MANUAL-WALKTHROUGH.md`, row AT1. If the hand pauses with the button down, the 120 ms wait ends and the old build's line goes too while the button is held. So the row as written cannot tell the old build from the new.
- OLD: `holding the button for a moment before you let go.`
- NEW: `and keep the map moving while you watch the status bar; then let go.`
- OLD: `the sentence and its plain look go while the button is held, once the view reaches new ground, and the sentence is back when the map is still.`
- NEW: `the sentence and its plain look go while the map is still moving, once the view reaches new ground, and the sentence is back once the new ground is drawn.`
- OLD: `the sentence stands while the new ground is still empty.`
- NEW: `the sentence stands while the map still moves over new ground that is empty.`
- Clauses checked: each report restarts the wait, so without this change the sentence stands through an unbroken move; the withdrawal comes at the report itself; the complete sentence returns only when the fill is at rest.

**N3. Documentation. Does not block.** The pull request's text, `body.md`. It is stale: the runs and the ADR-028 note are in, and the size is 542 lines in 11 files. One sentence makes the empty time sound shorter than it is.
- OLD: `Nothing takes its place until the map has worked out the new view; then the usual words come.`
- NEW: `Nothing takes its place until the new view is planned and, where it needs tiles, until they have all ended or the render budget is reached; then the usual words come.`
- Clauses checked: after the plan, `emitResidencyStatus` stays silent while the fill is not settled, except over budget.

**N4. Documentation, words still to be written. Does not block.** The picture of step A is the same at base and head, and neither shows the sentence. The closing amendment, the pull request's text and the draft to the human must not offer it as proof. They name the order of the console lines instead. The closing amendment also owes the one line of ruling-54 item 5 on the three comments and their batch.

**WHAT I DID NOT ESTABLISH**
- That the tests and mutations give the recorded results; the reviewer runs them. `ci.txt` shows all jobs as success but names no head.
- The painting order on a real screen, and anything on macOS.
- Whether a person finds the empty line good; row AT1 asks that.

I needed no place beyond the order's.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
