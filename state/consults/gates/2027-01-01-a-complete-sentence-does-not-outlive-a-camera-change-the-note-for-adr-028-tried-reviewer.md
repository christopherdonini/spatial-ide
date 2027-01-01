TRIED - the note for ADR-028 on the complete sentence during a move: 5 pairs

Read at 3af4bb813ece (detached), base 58de8efac. No clause is plainly untrue. One lacks a condition (pair 3), and the reopen line is met by today's code if read literally (pair 4). Pairs 1 and 2 are form, pair 5 is an addition. "S" is `residency/candidateArmSession.ts`; N1 to N8 are my probe tests, one file, 8 passed, removed since.

## 1. Each clause

**Heading, "the complete sentence goes when a reported view reaches beyond ground known to be whole".** True. C1, C7, C12, C13.

**"Amendment 2, part (c), asks that a stale completeness claim is cleared on the gesture that makes it stale."** True paraphrase.

**"The note of 2026-12-24 on the view shown left the time of a move open."** True: its "What is left".

**"When the map reports a view, the session withdraws a standing complete sentence, also the one with counted rows, in that call,"** True.
- The event is sent before `onViewportChanged` returns (N1). From `reportViewport` through App to the session there is no timer. The element goes at the page's next render; the note claims only the session's act.
- Counted rows: C10.
- No canvas, no plan, no tile frame: no complete sentence can stand, so nothing is sent (N8 for no plan and no frame; no canvas by reading).
- Session ended: nothing is sent (C8) and App hides the line. Stopped: by reading.
- First look refused and asked for again: its sentence stays (C11).

**"unless the view lies in the last plan's cover,"** True. C2.

**"or the first look held every row,"** True only with a condition it does not name: its rows must still be whole on the map (`shownViewIsPlanned`). N2: a look that held every row, its entry let go since; the report takes the sentence away. I let the entry go by a direct call, as V8 does. By reading, use can reach it: a move during an Apply's first look lets a tile own rows, and that tile is then let go. A look with no row keeps the sentence (N3). Pair 3.

**"or every tile of the view is whole."** True, also for a tile outside the cover (C3). A stopped tile that holds a row is not whole (C5). Past 65,536 tiles the code answers "not whole" without looking (C13). The sentence would then go although true, but only if all those tiles were loaded; one plan queues at most 512. No pair.

**"It does so at most once in one wait."** True, a wait being from the first report to its plan. C1, C9. Nothing can send the complete sentence again inside the wait: `pendingViewportChange` makes `settledState` answer not settled.
- N4: after the withdrawal, three changes of size and two more reports sent nothing.
- N6: a Cancel inside the wait gives the stopped sentence, and a further report leaves it. Cancel before: C6. After: a plan must come first.
- N5: where an unreported change of size took the sentence first, a later report sent no second withdrawal.

**"No other sentence takes its place at that moment."** True. The line is empty until the plan. The plan gives the complete sentence again if all is whole, the not-loaded or budget sentence if that holds, else nothing until the fill rests. An Apply, a Cancel or the session's end can come first. The item on attributes not held has its own element and stays.

**"In the note of 2026-12-24 on the view shown, the statement that the earlier sentence stays during a move and its wait."** True; see 2.

**"It still holds for the other sentences,"** True.
- Not loaded, failed, over budget, stopped: C6.
- First look refused: C11.
- First look failed, and rows cut at the budget: by reading. In each, one of the two records is false.

**"and for a complete sentence that one of the three conditions keeps."** True. Its exception for a change of size still applies (N5).

**"No request, plan, cover, protection or wording changes."** True by my reading of the diff. The wait is started as before, and the new lines touch two records that only the status reads. No string changed. C9: no request added. Not measured in the app.

**"A view that changes without a report is judged as before, without the third condition."** True, both halves. The ways: the automatic fit; a saved view at a reopen or a Recover; a change of size before any report; a change of size inside the box last reported. N5: back on loaded ground outside the last plan, the report keeps the sentence; then a smaller map, unreported, inside the wait, takes it away. The base does the same, by reading.

**"The order in which the map and the line are painted is not shown."** True.

**"No claim of performance is made."** True.

**"Reopen if a complete sentence stands after a reported view that none of the three conditions covers."** See 3.

## 2. "Supersedes"

The sentence meant, whole: "During a move and the wait after it, the sentence that stood before stays, as before, unless the size of the map changes in that time and brings the view shown out of that cover or back into it: a sentence within the render budget can then be withdrawn, and nothing takes its place until the fill comes to rest or another status is sent."

It is the right one, the only one, and no more: the draft ends its first half, for the complete sentence alone. I read Amendments 2, 3 and 4, the clarifications and every later note, and found no other sentence made untrue. Nearest: the two notes of 2026-12-22 say that a sentence is cleared when a plan leaves tiles to fetch, as the complete one is. That holds for a complete sentence still standing at the plan (C4). The rest of the 2026-12-24 note speaks of a map at rest.

## 3. "Reopen if"

Read literally, today's code meets it in ordinary use. C9: a view none of the conditions covers is reported, the map goes back within the wait, and the plan rightly gives the complete sentence. That stands "after" the first view, not over it. Pair 4, one word. With it I found no case in today's code.

Missing: the clearing event empties any sentence, also a stopped or refused one. Two records alone keep a report from doing that, and the note promises that it does not. Pair 5. Today's code does not meet it (C6, C11).

## 4. Its form

Besides the pairs: the lead words bold, all in one paragraph. Each OLD was counted once in the draft by a script.

1. OLD: `Appended note, <date>: the`
   NEW: `Appended note, 2027-01-01 (the advisor's ruling under the delegation of 2026-11-13): the`
2. OLD: `left the time of a move open.`
   NEW: the same words, then the sentence that names the form and the ruling, as below. The other notes name their piece.
3. OLD: `the first look held every row,`
   NEW: `the first look held every row and its rows are still whole,`
4. OLD: `stands after a reported view`
   NEW: `stands over a reported view`
5. OLD: `three conditions covers.`
   NEW: `three conditions covers, or if the report of a view itself takes away any other sentence.`

The note, 4 lines with the blank line before the heading:

```
## Appended note, 2027-01-01 (the advisor's ruling under the delegation of 2026-11-13): the complete sentence goes when a reported view reaches beyond ground known to be whole

**Context.** Amendment 2, part (c), asks that a stale completeness claim is cleared on the gesture that makes it stale. The note of 2026-12-24 on the view shown left the time of a move open. The piece of the form `governance/forms/frontends/A-COMPLETE-SENTENCE-DOES-NOT-OUTLIVE-A-CAMERA-CHANGE-FULL-PREREGISTRATION.md` is the answer; these words are ruled in ADV-2027-01-01-<number>. **Decision.** When the map reports a view, the session withdraws a standing complete sentence, also the one with counted rows, in that call, unless the view lies in the last plan's cover, or the first look held every row and its rows are still whole, or every tile of the view is whole. It does so at most once in one wait. No other sentence takes its place at that moment. **Supersedes.** In the note of 2026-12-24 on the view shown, the statement that the earlier sentence stays during a move and its wait. It still holds for the other sentences, and for a complete sentence that one of the three conditions keeps. **Consequences.** No request, plan, cover, protection or wording changes. A view that changes without a report is judged as before, without the third condition. The order in which the map and the line are painted is not shown. No claim of performance is made. **Reopen if** a complete sentence stands over a reported view that none of the three conditions covers, or if the report of a view itself takes away any other sentence.
```

For the advisor, no pair: most other notes also say "ADR-006 class 1; no wire change" and that a later comparison of arms declares the change. The draft does not.

## 5. The three comments in App.tsx

The builder is right. App.tsx is the same file at base and head, and at the base `askRefusedLookAgain` already calls `onTileRequestIssued`. This piece makes none of the three untrue; they already lacked that case.

None leads to a fault by itself. The likeliest slip is at the wiring: it says that untiled requests end the mark by `reissue`, so a builder could take the session's call for a look as surplus and remove it. The filter would then stay marked as not applied. Two things stop that: the session's own comment on the callback names the case, and the test `a_map_that_never_drew_asks_for_the_look_again_after_a_pan` expects that call. They can wait for the light batch.

## Not established

- Anything in the running app, the order of painting, a screen reader.
- The use that leads to pair 3's case: read, not run.
- The recorded mutations were not repeated.
- I needed no place beyond the order's.

Checkout: HEAD 3af4bb813ece, `git status --short` empty after the probe was removed. Nothing of mine runs. Floor held, first and last.

REPORT PATH: state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-the-note-for-adr-028-tried-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
