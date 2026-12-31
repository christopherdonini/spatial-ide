VERDICT: PASS WITH NOTES — an open over changes in no project asks first, second read, reviewer: own findings closed 6 of 6; architect's findings taken rightly 2 of 2; new faults brought in 6; blocking turn 1 0, turn 2 0; notes on words 1; posture (a) unchanged (b) unchanged (c) unchanged

Read at a711ade4a9600e4394c14fdf2d61250266b058d8; form draft 3, sha256 checked equal. By reading only, nothing run. What I say of the form is paraphrase, except in the fences.

None of the notes R1 to R8 lets a user lose changes unasked, so none blocks. R1 and R8 should be in the form before turn 2's code. R8 will turn existing suites red; R1 leaves a fault that no test sees.

**1. My findings**
- F1 closed: 2.1 (following question), C14, Q14, E8, stop 7 of section 8.
- F2 closed: 2.3 case 14, L10, C12, S7, S10, the falsification.
- F3 closed: 2.4 steps 1 and 4, 2.5, C13, Q12, Q15, Q16. R1 is a rest in the tests.
- F4 closed: 2.1 (slot for Open), E1, section 7.
- F5 closed: Q8's second case.
- F6 closed: `openPlace.ts`, Q12, Q16, Q17, C15.

**2. The architect's findings**
F1 and F2 are taken rightly. N1, N2 and N4 to N9 are too, as far as they touch the code I read. N3 I leave as settled.

**3. What draft 2 brought in**
These hold:
- The token through both pickers: it is made before the picker, and the place is taken only after the yes.
- A refused form sent again is a new run and asks again.
- Unmount: the `finally` frees by run, not by component.
- A late settle does not free a later run.
- The question's id: a press on the pressed control gives a new one. A key, or an export that ends under the question, does not.

These do not hold fully:

- **R1, evidence, turn 2, weak test.** The wait of the same side after a Cancel stands in 2.5 and is tested only on the object (Q12). Step 1 of 2.4 speaks only of a run that holds the place. A `confirmOpen` that looks at the holder alone passes every test.
  Change: step 1 adds "or a cancelled run of the same side has not settled". Q15 gets a second case: the panel's first run is cancelled and unsettled, a second pick returns, and it is dropped with S6. Its mutation: only the holder is looked at.

- **R2, correctness, turn 2, missing case.** In `AdmissionPanel.tsx`, `handleRelink` writes the idle state with the note "Open cancelled" when its picker is dismissed, without looking for a run in flight. If a slow open began while that picker stood, its Cancel button vanishes while the place stays held. Every open is then dropped with S6 until that run settles, and "Cancel frees it" is untrue there. It needs a window that takes input under a picker, which is not established. No change is lost.
  Change: the dismissal writes its note only when no run of the panel is unsettled.

- **R3, correctness, turn 1, missing case.** The answered block drops the class `open-during-export-ask`. In `styles.css` that class carries margin, padding, width limit and font size; in `look.css` it carries the background. The box can shrink and uncover the pressed spot, and jsdom does not see it.
  Change: 2.1 says the box keeps its size when answered, with its look on the new block's own class. E2 also reads that the block still stands and still covers the spot at the second click. "Meets no button" alone passes where no button lies beneath.

- **R4, correctness, turn 1, missing case.** A press inside the block (to scroll its text) becomes the last press. A later resize then measures the room from inside the block.
  Change: side and height are measured from the control pressed before the question came.

- **R5, documentation, turn 1.** Draft 1 said what happens when a user closes Layers while the question stands: it is hidden and comes back with the panel. Draft 3 does not. Put it back.

- **R6, correctness, turn 2, missing case.** S6 is shown at the question's place, but a question of the other side can stand there: the panel's run is cancelled and unsettled, the list's Recover asks, and an older picker of the panel returns.
  Change: one clause, S6 never replaces a standing question.

**4. The tests**
Each is red on its own mutation, apart from R1 (passes with the fault in) and R3 (E2 can pass with it in). Two more:

- **R7, evidence, both turns.** E1, E6 and E8 depend on an export or slow open that still runs.
  Change: if it ended before the reading, the step is inconclusive and never a pass, as `startExportThenOpen` in `e2e/selection.mjs` has it. The slow open declares its identity column, as `stepCancelOpen` in `e2e/admission-remediation.mjs` does.

- **R8, evidence, turn 2, missing case.** The rule for a following question makes existing steps hang. `stepAsk` in `e2e/selection.mjs` answers Keep with `page.click`. It then opens again through the hook with no pointer move between, and presses Cancel with `page.click`. The pointer still rests in the answered block, so the second question comes with `aria-disabled` buttons. The lockfile has playwright-core 1.62.1. As I know that tool (not run), its click waits for an enabled button before it moves the pointer, so it times out.
  The helper `openOverChanges` has the same fault when used twice: `e2e/table.mjs` (PC-E2, then PC-E3) has no real pointer move at all.
  Change: `openOverChanges` moves the real pointer out of the block after its answer. `stepAsk` gets the same one line after Keep. `e2e/selection.mjs` joins turn 2's files if it is not there. No assertion and no product rule changes.

**5. The words**
S2 to S10 are true clause by clause against the code. S1 has one case in which "may hold" is untrue and draft 2's sentence is not. While the question stands, a save resolves, or an edit is set back by hand. By 2.4 the question stays, though the view then holds nothing unsaved. By the order, draft 2's sentence returns, as a note:

OLD
```
The filter or the style of the data on the map may hold changes that are not saved in a project.
```
NEW
```
When this question came up, the filter or the style of the data on the map could hold changes that are not saved in a project.
```
Clause check:
- "When this question came up": the comparison runs in step 2, before the question, and is not repeated while it stands.
- "could hold": covers a real difference, a baseline of `null` and a lost reply.
- "not saved in a project": the baseline is written by a save and by a reopen.

S1's other sentences are true as they stand:
- `admit` in `workspaceState.ts` sets the filter to null and ends Colour by.
- It keeps the other style values.
- `handleReopened` and `handleRecovered` set what the project or session holds.

One small rest for the source comment only: a project whose saved style cannot be shown sets the default style.

**6. Posture**
- Turn 1: (a) changes nothing, (b) changes nothing, (c) changes nothing.
- Turn 2: (a) changes nothing, (b) changes nothing, (c) changes nothing. No new command and no new capability; S5 is a console row of the window.

I did not read ADR-019, ADR-020 or docs/09 again for this read.

**7. What a build could still get wrong, worst first**
1. `confirmOpen` looks at the holder only and misses the wait of the same side (R1). No test sees it.
2. The answered block changes its box and uncovers a Discard under a double click (R3).
3. A dismissed re-link picker takes the Cancel button from a run that holds the place (R2).

**8. The wait after a Cancel**
The fault is real: the cancelled branch of `runAdmitPath` writes "Open cancelled" over whatever state is present, a later run's among them. The wait changes nothing in what that side's buttons do today, and a user can see one difference: a file chosen in a picker of that side that already stood when the cancelled open began is not opened and gets S6, where today it opens and its state is then written over.

**9. Fewer tests**
Hardly: Q15 could become a case of Q11 without losing a mutation, while P5, P6, Q12, Q14, Q16 and Q17 each hold one that nothing else holds and E8 is the only one that reads real boxes, so I ask for no cut.

**Not established**
- Anything by a run.
- Whether the window takes input under a native picker.
- Whether WebView2 reports pointer moves over the answered block.
- Real heights of the question.
- The form's statements on pull requests 469, 477 and 528.

**Reading not done**
- Draft 2 outside its five parts was not compared with draft 3 line by line.
- My own first report and addendum were used from my working summary, not opened again.

The floor check was the first and the last command, exit 0 both times. Nothing was changed in the read checkout.

REPORT PATH: state/consults/gates/2026-12-30-an-open-over-changes-in-no-project-asks-first-form-second-read-reviewer.md

No call was refused.
