VERDICT: PASS WITH NOTES - the complete sentence goes at the first report onto ground not known to be whole, no order of events I tried or read breaks that, and no finding blocks.

Head read: cut/a-complete-sentence-goes-with-a-move-onto-new-ground @ 4d371da6444924d8ecf8a5b8e31714ec52ac24b4 (detached in D:/wt/gate-p11-r). Base 17d7f2abe.

REPORT PATH: state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-build-gate-reviewer.md

**My own trial, used below.** Sixty seeded random walks on the real session and the real canvas, 40 steps each: drags, fits, changes of size, Cancel, a new filter, failed and half-loaded tiles, an end of the session, a third of them under a lowered vertex ceiling. After each step I asked whether the complete sentence stood while a feature of the scene in the window was not held. Base: 790 times. Head: never. The probe is removed; the checkout's status is empty.

**ANSWERS**

1. **Over ground that no test calls whole: no.**
   - Running fill: no complete sentence stands, and a report sends nothing.
   - Plan that asked for nothing: its box becomes the last plan, and the next report is judged against it.
   - Filter and Colour by: the new first look ends the sentence in the same turn and cancels the wait.
   - Self-fit: its batch belongs to a running load, so nothing complete stands.
   - Change of size: reported, judged by the new branch; not reported, judged at once by `viewShown`, as before.
   - Refusal with its mark, and end of the session: nothing is sent.
   - Back to whole ground inside the wait: the line stays empty, and the plan brings it back.
   - Earlier look: it counts only if it asked for no area, ended clean under its limit, let no row go, and its rows are still whole; a new filter resets this.

2. **The other way: no.** In the walks no single report took the sentence away where the plan then asked for nothing (290 withdrawals). The line was never empty at rest. Never two withdrawals in one wait: after the first both records are false, and only a judgement with no waiting view sets them again.

3. **W2, its mark and the sentences of 2.3: untouched before the plan.** C6, C11 and the walks. The new branch neither reads nor writes the two marks of a refused or failed look.

4. **Requests: the same.** In all 60 walks the list of requests (box, limit, filter, order) is equal at base and head. By reading: the branch sends one status event, and only `emitResidencyStatus` reads the record it clears.

5. **Callers:** `isFillComplete` and `viewShown` pass nothing and read `shownBox` as before; `isBoxWhole` alone passes a box. The list of tiles is bounded at 65,536, is made only while the sentence stands and the view has left the last plan, and not again after the withdrawal. What `isTileWhole` walks has no bound of its own, as section 2.5 says.

6. **Tests.** With the product files of `acbca4633`: C1, C5, C7 (both), C9, C10, C12 and C13 red by assertion, C2, C3, C4, C6, C8 and C11 green. Head: 107 of 107 in the four files. I made all twelve mutations again; each turned its named test red. M7 reddens two of C6's four cases, as the test says.
   My own:
   - Cancelled or failed tiles not asked: C5 red.
   - New record not reset in `emitResidencyStatus`: C6 red.
   - Only the new record cleared: C1 red.
   - Only the first tile of the view asked: **all 107 green** (finding 1).
   - `!stopped` alone left out: all green; App drops such late events, so no fault follows.
   No older test line is removed or changed.

7. **Main taken in:** nothing lost. The piece's changed lines before and after the merge are the same 538, and main's are the same too, but for the walkthrough part renamed from AS to AT. `residency/` and `canvas/` have no difference between 3af4bb813 and this head.

8. **The note of ADR-028:** each clause is true of the code. The 86,981 bytes before it are main's, byte for byte. The heading names the delegation; the ruling's number stands in the text. One reference is short (finding 3).

9. **Limitation 130's comment,** clause by clause:
   - Withdrawn at a report that reaches ground not known to be loaded: true.
   - A click before the redraw can find nothing: true. The same holds for the moment after a growth that is not reported; that lies inside one redraw, and the comment in `residencyStatus.ts` names it.
   - Otherwise a click does not miss a feature for not being loaded yet: true. Rows that could not be read have their own sentence.
   No pair. The visible words of items 7, 90, 126, 127 and 130 stay true. No limitation is owed.

10. **The comments in App.tsx.** `notAppliedMark`: no. `endMarkIssued`: no. Wiring of `onTileRequestIssued`: no. The missing case, a first look asked again, is written at the callback's declaration in the session. This piece adds no case to them: it sends a status event, not a request.

11. **AT1 can be done but does not tell old from new** (finding 2). The README's line is true.

12. **The runs show what section 6 asks,** and were made at this head.
   - A: at the base the line goes after the last report and the first tile request; at the head after the third of eleven reports.
   - B could pass if the wheel did nothing; the log has its one view-state line, so it happened.
   - C: eleven reports, no request. D: 2 and 2, printed, not judged. No VOID.
   - The three older suites passed. The logs show no closed page.
   - **The differing counts in E: the code explains them.** deck's `OrthographicController` gives a double click and a key a transition of 300 ms, and `TransitionManager` reports the view at each frame it draws. So the count is the number of frames drawn then, and can differ between two runs of one build. This piece cannot cause it: in E the not-loaded sentence stands, so the branch ends at its first condition. That the frames did differ is not measured.

13. **Flicker: one new case,** out and back to whole ground inside one wait: off once, on once.
   **What a person sees in step A:** they pull the map down. As soon as empty ground that is not loaded comes into the window, "Showing all features in view." disappears, while the map still moves. The left end of the status bar is then empty. The parcels arrive, and the sentence comes back. Before this piece it stayed until the map had paused.
   **The picture.** The suite makes its last step, waits 100 ms and then starts the capture. The plan runs 120 ms after the last report, and no report comes while the pointer is still. At the base the plan had therefore most likely taken the line away before the frame was captured; the two files are equal. So no still of a resting map can show the change.
   **What can:** the printed order of step A (answer 12) shows the difference honestly and is enough as evidence. A picture could only do so if the capture is begun while the steps go on, and the console shows no tile request before it ends; otherwise it is VOID. That needs a changed suite and two runs; I do not ask for it. The present picture may go to the human as "how the empty moment looks", never as before and after. Row AT1, with finding 2's words, shows it live.

14. **Stops of section 7:** none met. **Block on sight:** none met. **By my script:** 11 files, 542 lines; product code 22 of 45, comments 17 and one blank of 40, unit tests 292 of 330, suite and README 194 of 235, documents 16 of 30.

15. **CI:** I do not rest on it. ci.txt lists passes but carries no commit, so I cannot say from it that the runs are of this head.

16. **The three rules.** No operation is added, so there are no records to name. Turning the wheel over the map changes a line of text and no control, open or closed. No tool is opened, and nothing here moves the map.

17. **Posture**
   (a) docs/09: changes nothing. Nothing new is read, kept or sent.
   (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. No stream, ticket or consumer is added.
   (c) What the page may call: changes nothing. No command or permission is added.

**FINDINGS** (none blocks)

**1. Evidence: no unit test has a view that is partly whole.** Does not block. In `isBoxWhole` I let only the first tile be asked; all 107 tests stayed green, while 24 of my 60 walks went red. It is the commonest drag, half old ground and half new. The code is right, and the walks show it. Change, described: one test in `candidateArmSession.viewShown.test.tsx`; the set-up asserts that the first tile in the list of the new view is whole and a later one is not, and that the view leaves the last plan; the line goes before the wait ends. The share for unit tests has 38 lines left.

**2. Documentation, wording alone: AT1.** Does not block. A pause with the button held lets the wait end, and then the old build takes the line away too.

OLD:
```
holding the button for a moment before you let go. When the map is still
```
NEW:
```
without a pause, for about half the height of the map, then let go. When the map is still
```
OLD:
```
the sentence and its plain look go while the button is held, once the view reaches new ground,
```
NEW:
```
the sentence and its plain look go while the map still moves, once the view reaches new ground,
```

**3. Documentation, wording alone: the note of ADR-028.** Does not block. Its consequences were ruled later. For the advisor.

OLD:
```
these words are ruled in ADV-2027-01-01-62.
```
NEW:
```
these words are ruled in ADV-2027-01-01-62, those of the consequences in ADV-2027-01-01-66.
```

**4. Documentation, wording alone: the comment at `completeSentenceStands`.** Does not block. "Writes neither" can be read as neither record, but each of the three leaves the other one false. It is a comment line of the product file.

OLD:
```
A Cancel, a new first look or a refused one writes neither, so it can stay
```
NEW:
```
A Cancel, a new first look or a refused one need not write it, so it can stay
```

**5. Documentation: the pull request's text and the form's end.** Does not block; before the merge request. The text still names the size at 3af4bb813 and says that the note and the runs are to come. The form has no closing amendment yet: it owes the line on the three comments (ADV-2027-01-01-54 item 5), since section 3 still gives them to this piece. The plan's line on them is on main.

**NOT ESTABLISHED**
The app: I started none and read the tester's logs and picture. The order of painting, a screen reader, macOS and Linux. Colour by is read, not tried apart from a new filter. The checks' commit (answer 15). The whole unit run at this head.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
