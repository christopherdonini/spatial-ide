THE QUESTION AT AN OPEN, TURN 2, AMENDMENT DRAFT: the design holds yes: no test shows a question over an untouched project, and the stopped assertion can stand; tests to change 6; new tests 3; a gate again no.

REPORT PATH: state/consults/2026-12-31-the-question-at-an-open-turn-2-amendment-draft-architect.md

Read at 47df49fd3. I ran nothing: every colour below is a prediction.

**First: no design fault.** An untouched reopened project is not asked about: Q6 holds it, T-R1 to T-R3 reopen untouched projects and passed, and T-R6 passed its own untouched reopen before it failed.

**1. The stopped assertion.** The form's rule comes first: two opens must not run side by side. The assertion can stay; one step is missing.
- **Change:** add `await click(".recovery-cancel")` before the press on Open project. The list's Cancel frees the panel at once. The list's run has not settled, so its offer still reports "opening". The project opens, two Recover buttons stand, and the project's is off. Ordinary use can still reach this state.
- **What it still catches:** its three recorded mutations, M2, M4 and M6, by reading.
- **The other order** (project first, then the list's Recover) reaches the state too, but loses M6: the project's offer mounts before the list's run, so its report no longer overwrites a true one.

**2. The further tests.** In each, the view differs from what was saved or opened, so a click is enough.

| Test | What was changed | Edit |
|---|---|---|
| C-A3 | the opacity was dragged (case 8) | start the second open without awaiting it, press Open anyway, then await |
| T-R4 | Clear and Apply changed the project's cards before the second and third reopen | two clicks |
| T-R6 | the project has two cards, one off; Apply leaves one, so the off card is gone (case 5) | one click in each arm |
| Line 522 | the project's Recover brought a filter that its file does not hold; by 2.3 it writes no baseline | one click |

For T-R4 and T-R6, `reopenTo` gets a second argument, "over changes". With it, the click fails if no question comes. Without it, an unexpected question leaves the request count short and the test red.

**3. An edit while the question stands.** Keep the reading as built: the answer counts for the values read when the question came up.

| | As built | "Open anyway" covers the edit |
|---|---|---|
| Can be lost | nothing unasked | the edit, or a filter whose check came back meanwhile. This is outside L1 to L10, so it meets the form's falsification |
| The user sees | the question a second time, its buttons off until the pointer has left the spot | the open goes on |
| S1 | true: "When this question came up" | true, but it did not speak of the edit |

An edit set back, or a save of these values, brings no second question. S10 needs no change. Test: Q18.

**Which one wins:** the run that holds the place; over a standing question, the later open; a standing question over S6. A project's Recover that lands while the question stands counts as an edit and is asked about.

**4. Departures and choices**

| Item | Ruling |
|---|---|
| P6 mark; dev-only `openPath` text (true); no row for a question answered by another open or by Discard; the shared classes; the hook in `openPlace.ts` | inside the form |
| `OpenDuringExportAsk.tsx` not changed | needs a line. I read it whole: nothing in it becomes untrue |
| **S6 takes the focus** | **change it.** S6 asks nothing. It can come from an old picker while the user types; it takes the focus, and the next key removes it and leaves the focus on the page's body. It keeps `role="status"` |
| P5's message | correct the words. Q14's last case holds the true rule |
| S6 going at a key | already held by Q11, contrary to the report. The press is not held: Q19 |
| Dismissed re-link picker; re-link and copy question off | Q20 |
| Forms off | stays without a unit test. If that broke, the place would still drop the open with S6 and nothing would be lost |

**Stop 6:** I read the steps of `recover.mjs` and `reopen.mjs`. Neither meets the question: each open there follows a save or an untouched view. I did not read the other suites again.

**5. Section 7.** The ceiling does not hold.
- **Files:** three more, so 37.
- **Lines:** 1,515 (the worker's estimate of the end) + 20 (five existing tests) + 18 (Q18) + 24 (S6 rule and Q19) + 35 (Q20) + 2 (P5) = 1,614. About 45 more are for the mutations' observed lines and for repairs after the first runs of E3 to E8. **New stop: 1,660.**
- **Not in the report:** three files have already passed their line by more than a third: `openPlace.ts` 72 (declared 40), `PanelQuestion.tsx` 76 (35), `AdmissionPanel.tsx` 71 (48). `App.openOverChanges.test.tsx`, now 451 (355), will do so with the new tests.

---

**TEXT TO APPEND UNDER SECTION 10**

### Amendment 1 (turn 2)

*Class 1: written after the build's first unit run was seen (697 passed, 19 failed, at 47df49fd3). Item 5 is class 3. Item 6 prepares a class 8 record.* No sentence above is edited; where this amendment differs, it holds. No word that the user reads changes.

**1. What the run showed.** The build stopped at section 5, stop 7. The assertion stays and a step is added (item 4), so stop 7 is not used up and stands for the rest of the build. No prediction of section 3 is invalidated.

**2. An edit while the question stands** (2.4, events table).
OLD: "| an edit, a resolved save, the session's end | the question stays; its words and answers hold |"
NEW: "| an edit, a resolved save, the session's end | the question stays and its words hold. Its answer counts for the values read when it came up: after Open anyway, step 2 reads the view again and asks again if it now holds other unsaved changes |"

**3. Two further sentences.**
2.5, OLD: "| S6 | shown at the question's place; it never replaces a standing question; gone after the next press or key |"
NEW: "| S6 | shown at the question's place; it never replaces a standing question; it takes no focus, since it asks nothing; gone after the next press or key |"
2.6, OLD: "The source comments of these items, of `confirmOpen` and of `OpenDuringExportAsk.tsx`, and the dev-only text of a dropped `openPath`, change too."
NEW: "The source comments of these items and of `confirmOpen`, and the dev-only text of a dropped `openPath`, change too."

**4. Existing tests, named before their edit** (section 4). Names and assertions stay.

| Test | Step added | Prediction |
|---|---|---|
| `App.recover.test.tsx`, "N-1's fix: while the start offer's Recover is opening, a project's offer cannot start Recover" | the list's Cancel before Open project; one comment line says why | green; red at its disabled assertion under each of its recorded mutations M2, M4 and M6, observed anew |
| same file, "a_tile_request_under_another_filter_object_or_for_a_dataset_no_longer_admitted_ends_nothing" | Open anyway after the second Open project | green |
| `App.conditions.test.tsx`, C-A3 "a successful open clears everything, and Problems says so" | the second open is started, answered, then awaited | green |
| `App.reopenNotApplied.test.tsx`, T-R4 | Open anyway at the second and third reopen | green |
| same file, T-R6 | Open anyway at the third reopen, both arms | green |

In the last file `reopenTo` is told when a question is expected, and the click fails if none comes. The ten failures that followed a hung test in their file are predicted green.

**New tests,** all in `App.openOverChanges.test.tsx`:

| Test | Holds | Mutation |
|---|---|---|
| Q18 | a filter is applied and an open asks; the outline is changed while the question stands; Open anyway: asked again, no further open reached the host; Open anyway: it opens | in `confirmOpen`, `agreed` is read after the answer |
| Q19 | the focus is in a text field when S6 comes and stays there; S6 goes at a press | S6 takes the focus as a question does; second: no listener for the press |
| Q20 | while the list's run holds the place, re-link and the copy question's buttons are off; a re-link picker dismissed while a run of the panel holds leaves that run's Cancel button | the list's hold is not read there; second: the dismissed picker writes its note always |

Predictions: each green; each red by name under each of its mutations. The forms' disabled state has no unit test.

**5. Test text (class 3).** `PanelQuestion.test.tsx`, P5's last message, line 132 at 47df49fd3. OLD: "a question that follows an answered one has live buttons". NEW: "a question that follows an answered one has live buttons when the pointer is not on the pressed spot". The assertion stays.

**6. Section 7.** Its table is not edited. Added files: the three test files of item 4. Turn 2 now stops at **1,660 lines and 37 files**, by the same count. At 47df49fd3 it stands at 1,340 lines and 20 files. Past their line by more than a third: `openPlace.ts` 72 of 40 (it also holds the hook that reads the holder), `PanelQuestion.tsx` 76 of 35 (the whole follower rule), `AdmissionPanel.tsx` 71 of 48 (the run's key and the disabled controls). `App.openOverChanges.test.tsx`, 451 of 355, will pass it too, and `PanelQuestion.tsx` grows by about 6. At the final commit a class 8 record gives the measured figures.

---

**For the advisor**
- **Class.** Section 10 of the template has no class for a small rule found while building (S6 and the focus). I put it under class 1, since it answers a result of the build. If that is not accepted, take the S6 sentence and Q19's focus half out; the rest stands.
- **A form gate again: no.** What is asked, compared, dropped or freed does not change. Item 2 settles two sentences in favour of the one that loses nothing. The S6 rule touches only the focus. The advisor's ruling is enough, and both build gates read the amendment.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
