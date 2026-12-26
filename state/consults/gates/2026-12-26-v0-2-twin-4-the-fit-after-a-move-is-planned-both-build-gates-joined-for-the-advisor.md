V0.2, THE FOURTH TWIN: both build gates joined

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-4-the-fit-after-a-move-is-planned-both-build-gates-joined-for-the-advisor.md

Both build gates end PASS WITH NOTES at 18036c1ea63847358e701efe11908581c5249877, blocking findings 0, on the whole range from 319db2a22f071ae56935af4712faaacaab6e36de. By both: every product line is the piece's or one of the two ruled comments; no shown string changes; no harm that main does not have; the note for ADR-028 is signed with no clause untrue; posture (a), (b) and (c) change nothing. The reviewer ran the tests on the base (eight red as named), seven mutations (each as named) and the whole suite (127 files, 1613 passed, no time-out). The architect left one thing open, a read of the runs in the app by one gate (E1); the reviewer has read them, with their logs, in its check 7: the fault in 12 of 12 on the base, the fitted view filled in 24 of 24 at the head, 20 of them planned and 4 waiting, three suites green, the window there to the last check of every run it judges.

The reports, in state/consults/gates: 2026-12-25-v0-2-twin-4-the-fit-after-a-move-is-planned-build-gate-architect.md, 2026-12-25-v0-2-twin-4-the-fit-after-a-move-is-planned-build-gate-reviewer.md, 2026-12-25-v0-2-twin-4-the-fit-after-a-move-is-planned-the-app-tester-report.md.

## 1. For your ruling: item 64 of the branch, its source comment

Both gates sign main's bracket for the branch, every clause true. It goes after the words "after which no plan runs until the next pan or zoom", which stand once. No shown word changes. 219 bytes, sha256 0764143218de1001f88beb71789ce53a7f6d6edc7af67c29cef49c5fca37656b:

```
(the exception: a Cancel pressed while a view waits to be planned, a move's or the fitted view that replaced it, leaves that wait running, and the view it then holds is planned when it ends, if a tile frame then exists)
```

Main's item 64 is about to take other words, by ADV-2026-12-26-01, with main's piece on a Cancel. That piece is not on the branch, where a Cancel inside the wait still does not hold. So this text is the true one there.

## 2. For your ruling: item 68 of the branch

Both gates sign the form's title and paragraph, every clause true. By neither are the words the human's.

**Title.** Old, once:

```
**A filter change made while the previous data load is finishing can leave the new view unfilled until you pan or zoom, and the status line can still say that all features in view are shown.**
```

New, 182 bytes, sha256 ce02b31ab5ae208c805927d8da63f4425737f18ea597d76fd5aa45c6695d43c7:

```
**A filter change made while the previous data load is finishing can leave part of the new view unfilled, and the status line then does not say that all features in view are shown.**
```

**Paragraph.** Old, once:

```
When the previous load completes inside that moment, the map can ask for tiles of the view it shows at that instant, under the filter the new load carries, as it does when a first data load of a view completes (item 64). If it does, then when the new load itself completes the map asks for no tiles of the view it shows; it asks for them at your next pan or zoom. Until then the map can show only part of what that view holds, and the status line can say that it is showing all the features in view. This has been reached only in a test that puts the two events in that order by hand; it has not been seen in the running app.
```

New, 286 bytes, sha256 64218447855e9485bec0e1798e13b91e2dd9dea2508e8770d3c5c8c35cee1e57:

```
When the previous load completes inside that moment, the map can ask for tiles of the view it shows at that instant, under the filter the new load carries. When the new load's data then makes the map fit itself, the map asks for the tiles of the view it then shows, with no pan or zoom.
```

And "This second effect was met once" becomes "This effect of the grid was met once".

**The source comment: the gates give two texts for one place.** The form says what the comment must hold and gives no words.

The architect changes the untrue clause where it stands and adds a text at the comment's end. Old clause, once: "the next plan is handleViewportChange at a camera change (onViewportChanged)." New, 421 bytes, sha256 c6652331964792f5796ab552676ab929e541cae0ef8d9c546d0d70295f6a60d6:

```
the next plan is the one the block in ingestAndMaybeEstablishFrame asks for when the new look's data makes the map fit itself (cameraFitted, answered by pushTileBatch in frontends/shell/src/canvas/WorkingCanvas.tsx): it marks a change pending and gives the shown box to the session's ordinary wait, so settledState answers no settled state between that fit and that plan; a pan or a zoom inside that wait takes its place.
```

Added at the end, 930 bytes, sha256 6adc9e97454f122888a181d9fc039ee1b3e15d08c66dfa0ab922460ff2e0f137; the ruling's number is to be added to it:

```
The title, the third and fourth sentences of the paragraph and the words "This effect of the grid" replace earlier words that the fit after a move made untrue (governance/forms/frontends/V0-2-TWIN-THE-FIT-AFTER-A-MOVE-IS-PLANNED-PREREGISTRATION.md, section 2.4, on main). The probe told under "What was seen" is of the code before that change. The order is shown repaired by test P9 of frontends/shell/src/residency/candidateArmSession.fitAfterMove.test.tsx, in one process, and not by a run of the app. Two cases need the same moment inside one request round trip, so they are named here under governance/AUTONOMY.md §31 and not in the item: a Cancel pressed before that fit with no view waiting, after which the fitted view waits for the next pan or zoom and the line says that filling stopped; and the pause of item 97, in which the fitted view's plan can ask for nothing and the line does not say that all features are shown.
```

The reviewer gives one text, 791 bytes, sha256 2da4d68703ee6ddf55fc867696acca284012de5b4d2d5cb81da868a394d1752c:

```
For this twin the title is replaced, and so are the paragraph's sentences from "When the previous load completes inside that moment" to "it has not been seen in the running app." (section 2.4 of the twin's form; test P9 in candidateArmSession.fitAfterMove.test.tsx). The next plan after the earlier look's is no longer the one at a camera change: the block in ingestAndMaybeEstablishFrame asks for the shown view when the new look's data fits the map. Two cases need the same moment and are not in the item (governance/AUTONOMY.md section 31): a Cancel pressed before that fit, after which the fitted view waits for the next pan or zoom and the line says that filling stopped; and item 97's pause, in which that plan can ask for nothing and the line does not say that all features are shown.
```

They agree in what they say of the block, of test P9 and of the two cases left out. **Advice: the architect's two texts.** They put the untrue clause right where a reader meets it, they say that the old probe is of the code before, and they are more exact on the first case: a Cancel before that fit "with no view waiting". By the reviewer's own table of orders the block still acts when a move was waiting.

**One pair of words of mine for the ruling's number,** after "replace earlier words that the fit after a move made untrue": ", by ADV-2026-12-26-__". Give another place if you want it elsewhere.

## 3. The note for ADR-028

Signed by both, 14 clauses by the reviewer's count and 17 by the architect's, none untrue. As you fenced it: heading 156 bytes, note 1793 bytes. With it at the end the branch's file has the blob the form names. It goes in as its own commit after the words, as ADV-2026-12-24-47 orders. No ruling is asked.

## 4. The pull request's body

Both read the part on what is left as true but for one line. The architect's draft of it stands in its report, under the heading "Corrected words". The reviewer finds this line of it, which is the form's, not quite true, since a second Cancel inside the same wait does not stop the filling either:

```
- A Cancel pressed in the short wait after such a fit does not stop the filling; a second Cancel does.
```

**Advice:** the reviewer's words:

```
- A Cancel pressed in the short wait after such a fit does not stop the filling; a Cancel pressed once that filling has begun does.
```

## 5. For the closing amendment, unless you say otherwise

- **Class 8:** the new test file has 528 lines against at most 520. The tests in all are 555 of 555, the product 37 of 54, code and tests 592.
- **Two notice tests** ran past their own limit in the worker's first whole run, at 27658cb65: duckdbAmalgamation.test.ts and noticeByteIdentity.test.ts, no assertion failed. Both are among the five of ADV-2026-12-25-14. None did in the reviewer's run at the head.
- The type-check error of the worker's run at 27658cb65 is repaired in 18036c1ea.
- For the suites selection and open-fills-fit-view the window is shown by the last check that used it, not by a line on the window.

## 6. Two things that are not this twin's

- **Row AC12 of the branch's walkthrough** says that after a new Colour by the map shows at most the first 10,000 rows until a pan or a zoom. By the reviewer's reading that was already untrue before this twin, since the first load's end asks for the parts of the view. Both gates leave it to you; the architect says that it is on your own list. The row belongs to a human's sitting, so nothing is changed by me.
- **For twin 5's gates:** the fit tells the canvas's onViewShown before the block marks the change as pending. When twin 5 makes that call reach the session, a status can be sent there. By the architect's reading it cannot say complete. It goes into both of twin 5's gate briefs.

## 7. What follows

After your ruling: one commit of words (items 64 and 68), the reviewer's narrow read of it, the note of ADR-028 as its own commit, the closing amendment on main, the pull request into release/v0.2. No Rust file is in the twin, so no macOS job is owed. Then twin 5.

---

**The custodian's paper for the advisor's ruling on the words of items 64 and 68 of the release branch. It decides nothing.**
