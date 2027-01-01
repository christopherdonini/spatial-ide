VERDICT: PASS WITH NOTES — the second draft, form 8d6ceb58, read at main 6d760972c: both blocking faults of the first draft are cured and the design can be built as written; the reviewer's six notes are right and should be entered, and I add one small one.

REPORT PATH: state/consults/gates/2026-12-31-the-map-comes-back-after-a-filter-change-refused-twice-form-narrow-read-architect.md

All by reading; nothing was run. I made my own reading before I opened the reviewer's report. I have no tool that computes a size or a hash, so I checked neither.

## 1. My own findings

- F1 (no usable box column): closed. Sections 1, 2.4, 2.5 and 11 now agree, and T9 with M11 holds it.
- F2 (C4 and the first block on sight): closed. The plan after a fitted camera, and what a granted load starts, no longer falsify C4 or stop the piece.
- F3 (four predictions): closed, in M2, R0, R4, the held tickets and VOID.
- F4 (the mark, and the term on a planned view): closed. The mark has its row in 2.5; M13 holds the term.
- F5 (section 2.3): closed.
- F6 (C3's falsifier): closed.
- F7 (limitations 126, 101 and 68): closed for this form. The words are ruled later; one of them is too wide, see answer 2, place 34.
- F8 (ceilings): closed.
- F9 (ADR-028): closed.

## 2. The 34 places of diff.txt, in order

1 C4: right, except that Zoom to layer does nothing on the emptied map. `resetFitForNewGeneration` clears its anchor, and `fitToBounds` then returns without a report. It is a harmless entry in a list.
2 box column: right.
3 Colour by, Recover, open: right.
4 row 1: right.
5 row 10: right.
6 the human is shown the occasion: right.
7 clause of W2: right.
8 the two cases of 2.5: right.
9 what ends the mark: right. The row on a third refusal beside it conflicts with 2.4, which sends the event whenever its four conditions hold.
10 "when the look is issued": right.
11 ADR-028: right.
12 and 13 comments, U-FL2 (d): right.
14 green at the base: right for T10. For T5 and T6 it is right only without a grid.
15 M2 and S-1: right.
16 M5: right.
17 T9 and T10: right; T10's assertion can be sharper (F1 below).
18 both falsifiers: right.
19 held tickets: right.
20 R0: right.
21 R4: right.
22 VOID: right.
23 to 26 sizes: right.
27 first block: right.
28 order: right.
29 the gap: right.
30 to 32 limitation 126: nothing untrue. "Apply the change again" is true in both cases, because an Apply asks with no area.
33 limitation 56: right.
34 limitation 101: "after a change refused twice" is too wide. A map moved before the change gets the other code, and a pan then brings nothing. 95, 113 and 68: right.

## 3. Row 5, clause by clause

- **Its own request, once issued:** can be built. `issueUntiledQuery` returns "issued" only after the ticket, the attach and the start of the stream. No batch or end can come between that return and the clearing that awaits it.
- **Not in `issueUntiledQuery`:** right. Cleared there, the second request of `applyFilter` would clear the mark too, and M9 would stay green.
- **A plan:** can be built, beside the clearing of `firstLookFailureStanding`. The plan at a granted look's end comes after the mark is gone, so it is a plan and not another look.
- **A new change:** can be built, with the other resets of `reissueUnrestricted`.
- **`stop` and the session's end:** can be built. `handleViewportChange` tests only `stopped` today, so the end of the session must clear the mark or be tested in the new branch. The row says that it ends the mark; that is enough for a worker.
- **M9 still turns T6 red,** on a map with no grid: the mark of the first refusal outlives the granted second request, and the later pan asks.
- **A failed attach leaves the mark:** yes. `endRefusedLook` runs with the code "unknown", sends nothing and frees the ticket mark, so the next move asks again.
- With a grid and no usable box column, a move during the repeated look's ticket neither plans nor asks, because the mark still stands. That agrees with 2.5.

## 4. The tests

- M1 to M13 each turn the named test red, by reading, if T4, T5 and T6 run without a grid.
- At the base T5, T6 and T10 are green and the seven others red, as the text says, on the same condition.
- All ten let through: a mark cleared at the ticket's grant, or by a third refusal with another code (the reviewer's F1 closes both); the path of Colour by or a Recover, where one refusal is enough (the session's code is the same, so this is small); a session's end that does not clear the mark (the kernel then refuses; harmless).

## 5. The whole

Counts, section numbers, cross-references, section 5 against section 1, and section 8 against 2.4 and 2.5 agree. Section 10's step 3 fits section 4. One contradiction: 2.4 against the row on a third refusal. One omission: item 1 of the ruling wants the form to say how the first draft's gates ended, and it does not. "Granted" in T3 and in the row on Cancel is looser than "issued" in 2.5; it misleads nobody.

I looked for a ruled choice that makes a sentence untrue and found none that needs a ruling. The nearest is the row on a third refusal with another code: W2 then stays although the new code may not pass with time. Its words stay true, because a pan or zoom does try again.

## 6. The size table

11 files, 525 lines and 705 are right as sums. No figure is plainly too low. The reviewer's additions fit under the refusal test's ceiling.

## 7. Security posture

- What the app exposes: changes nothing.
- How the data plane admits a consumer: changes nothing.
- What the page may call: changes nothing; the suite uses a command the page already calls.

## 8. The two texts of the ruling

Both stand word for word, compared by eye: the first in section 2.4 directly after the sentence on one more occasion, the second as the paragraph on limitation 56 in section 11.

## The reviewer's six notes

- **F1 (T4 and M14):** true, and it fits. The refusal test already replaces the attach call, so a failing attach can be made there. Enter both.
- **F2 (Zoom to selection for Zoom to layer):** true. `fitToBbox` reports its view, and `resetFitForNewGeneration` also clears the last reported view, so "after the change" is right. Enter.
- **F3 (the third refusal):** true, and it ends the contradiction with 2.4. The repeated event gives the same status. Block 4 still holds. Enter.
- **F4 (no grid in T5 and T6):** true and needed: with a grid a pan plans tiles. Enter both.
- **F5 (limitation 101):** true, and it fits 126. The words of 101 are ruled later; as a starting point these are better.
- **F6 (how the first draft's gates ended):** true, and item 1 of the ruling asks for it. Enter before the commit.

## Findings

**F1. Does not block. Evidence.** T10's second half says "no W2". After a plan, `endRefusedLook` goes on to `emitResidencyStatus`, which can replace the sentence in the same step once the view is settled. A test that reads only the status left standing could then stay green under M13. It must read the events sent.

OLD:
```
a look refused after a view was planned: no W2 in either |
```
NEW:
```
a look refused after a view was planned: in neither is `candidate-first-look-failed` sent at any moment |
```

I add no finding for the third refusal, the grid of T5 and T6, Zoom to layer or limitation 101. I had found the same four, and the reviewer's words cure them. The omission of its F6 I had not found myself.

## Not established

- Whether every old test stays green, and which mutations turn red: by reading only.
- Whether a stopped look's connection is back before the next request: R4 counts it.
- Whether the suite can read the dataset's handle from the Console: the tester's first step.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
