THE CUSTODIAN'S PAPER: a Cancel pressed just after a move or an automatic fit holds — both form gates joined, for the advisor's ruling.

The form was drafted by an architect who had no other part in it, and read by a second architect and by the reviewer, each apart from the other. Both gates end PASS WITH NOTES. Nobody ran anything: every outcome in the form and in the gates is a prediction from reading.

- The architect's draft: `state/drafts/2026-12-24-a-cancel-inside-the-wait-after-a-move-or-a-fit-holds-the-form-an-architects-draft.md`
- The architect's gate: `state/consults/gates/2026-12-24-a-cancel-inside-the-wait-after-a-move-or-a-fit-holds-form-gate-architect.md`
- The reviewer's gate: `state/consults/gates/2026-12-24-a-cancel-inside-the-wait-after-a-move-or-a-fit-holds-form-gate-reviewer.md`
- The joined draft, on which I ask your word: `state/drafts/2026-12-24-a-cancel-inside-the-wait-after-a-move-or-a-fit-holds-the-joined-draft.md`

## What the piece does

After a pan, a zoom or the automatic fit the app waits 120 ms before it asks for the new view. A Cancel pressed inside that wait shows "Filling stopped …", and then filling starts again by itself. One line of code drops the waiting view when Cancel is pressed. No sentence of the app changes. Both gates say the design, the place and the helper are right.

## Where both gates touch one place

| Place | Architect | Reviewer | Taken |
|---|---|---|---|
| Claim C4 | A1 | R1, the same meaning | A1 |
| The row of the fit in the table of what can start filling | A3 | R2, the same meaning | A3, which names both orders |
| Comment 2 in the session | A5: false "until the next move" | R3: false "until the next change of the view or the next plan" | R3, since a plan can also come from a new load |
| Order 17 | A6: an earlier load must still run; untrue until the next act | R4: the press reaches the earlier load; a waiting move is dropped too | one row with both; **read by neither gate** |
| A 23rd order | A7: a fit inside the wait of a later move | R5: the first load fails after the press | both; the reviewer's is order 24 |
| The note for ADR-028 | A8: the fit clause, the reading said openly, and the clause on a move with no frame | R6: the fit clause alone | A8 |
| Test H2 | A9 | R7, the same | A9 |
| Mutation MC | A10 | R9, the same, and that the four mutations are run on the one test file | R9 |
| The proof that the press fell inside the wait | A11 | R10, with a test in time for the first request after the click | R10 |

Only one gate touches the others: A2, A4, A12 and A13, and R8, R11 and R12. All are taken in. Two lines follow from the pairs and are mine: order 24 is added to the list of what is left, and section 5 names the 118 ms of the new proof beside the 120 ms.

## What I ask of you

1. **The reading of Amendment 2 (a) of ADR-028.** It says "future planning is unaffected". The note reads that as the plans of later changes of the view, not of a view reported before the Cancel. The architect: it is a reading, docs/01 principle 7 outranks an ADR, and your grant of 2026-11-13 covers the note. The reviewer: the code bears it, and asks whether a note may narrow a sentence of an accepted amendment, or whether it needs the human's words.
2. **The order against the piece in which a larger map asks by itself.** Both gates: this piece first. That form's test G5, its order 10, its mutation L10, its fact 4 and its clause on the comment of `relinquishFill` are then turned round before it is committed. That form still waits for the human's word on ADV-2026-12-24-39.
3. **Order 22.** The view shown was already whole, and the line still says that the rest was not loaded, until the next move. Both gates: keep the human's words, since the error never claims completeness.
4. **The over-budget line after a Cancel (order 11).** Cancel while a part has brought rows, then pan: the next plan can say that the render budget is the reason and hold the queue. Both gates by reading: a fault of its own, reached with no timing. The architect grades it S2, and both want one run of the app before any design. I ask for the node, its grade and your word on the run. The plan already holds a node on the over-budget sentence, `over-budget-sentence-stays-up-through-a-fill`; I have not judged whether they are one matter.
5. **Order 8.** On a first open, a move made after Cancel and before the first load ends is not filled; the next move is. The architect: a node of its own, S3, since it needs no timing. The reviewer: a line on this node is enough.
6. **The runs in the app.** The architect takes out the case of the automatic fit and two of the three suites, since neither suite presses Cancel (A12, A13). The reviewer finds the case can be met and the suites decidable, and does not ask for them to go. The joined draft follows the architect.
7. **A larger map after a Cancel.** After a pan and a Cancel a larger map asks for the added ground; after a fit and a Cancel it does not, and no user can see why. The architect asks for one line on it in the larger map's form.
8. **v0.2.** The fourth twin will carry the same fault to the line of v0.2, by its own form's text. I propose nothing there: what v0.2 holds is the human's.

## What follows your word

The form is committed with its node's gate line. R1 is run at the base: main after pull request 485 has merged. Only then does a worker write the tests and the line. The piece changes the session file, so it is never beside repair B, the larger map's piece or the shell half of the covering fix.

REPORT PATH: state/consults/2026-12-24-a-cancel-inside-the-wait-after-a-move-or-a-fit-holds-both-form-gates-joined-for-the-advisor.md

---

*Written by the custodian, (5698 bytes, sha256 11055fce15e5442090a2b5d61324970a595de474c1965ba7397a62df9d31ff51).*
