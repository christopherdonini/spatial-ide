CHANGES TO THE FORM: replacements 28; notes taken 14 of 14; turn 1 18 files, 797 lines; turn 2 34 files, 1,534 lines; files in all 42; doubts 6

By reading only, in form-3.md, the two reports, ADV-2026-12-30-40 and the checkout at a711ade4a. Nothing was run. Each old text is one whole line. I did not compare them with the file by a script, so the applying script is the first check of "exactly once".

### 1. the order (header line), header

````old
- **Drafted by:** the architect agent on the custodian's brief, by reading main at a711ade4a; draft 2 after both form gates; draft 3 is draft 2 with the words of ADV-2026-12-30-40. Nothing was run.
````
````new
- **Drafted by:** the architect agent on the custodian's brief, by reading main at a711ade4a; draft 2 after both form gates; draft 3 is draft 2 with the words of ADV-2026-12-30-40; the form: draft 3 with the notes of both second reads. Nothing was run.
````

### 2. the order (count of the gates), section 0

````old
**The stopped piece.** The form of the question before a second Recover got four FAIL, filed as `state/consults/gates/2026-12-30-a-second-recover-keeps-the-first-ones-changes-` with the endings `form-gate-reviewer.md`, `form-gate-architect.md`, `form-second-read-reviewer.md` and `form-second-read-architect.md`. ADV-2026-12-30-30 ordered this redesign. It is a new piece: its count began at none and it stops at three. Both form gates of draft 1 ended FAIL, so the count is two.
````
````new
**The stopped piece.** The form of the question before a second Recover got four FAIL, filed as `state/consults/gates/2026-12-30-a-second-recover-keeps-the-first-ones-changes-` with the endings `form-gate-reviewer.md`, `form-gate-architect.md`, `form-second-read-reviewer.md` and `form-second-read-architect.md`. ADV-2026-12-30-30 ordered this redesign. It is a new piece: its count began at none and it stops at three. Both form gates of draft 1 ended FAIL, so the count is two. Both second reads, of draft 3, ended PASS WITH NOTES.
````

### 3. R4, section 2.1

````old
| Last press | Read by `pointerdown` on panel and block; forgotten at a key or a press outside the panel |
````
````new
| Last press | Read by `pointerdown` on the panel; forgotten at a key or a press outside the panel. A press inside the block changes nothing of it: side and height are measured from the control pressed before the question came |
````

### 4. R5, N1, section 2.1

````old
| Layers closed | The question opens it, with its toggle's Console row, and it stays open after the answer |
````
````new
| Layers closed | The question opens it, with its toggle's Console row, and it stays open after the answer. S6 (turn 2) opens it the same way, because S6 is the only word that the chosen file was not opened. If the user closes Layers while a question or S6 stands, it is hidden with the panel and comes back with it |
````

### 5. R3, section 2.1

````old
**When an answered block goes.** After an answer with the pointer the block stays, with its buttons off and without the class `open-during-export-ask`, which goes on to mean "a question stands". It goes when the pointer has left the block, by a move or a press outside it, or at a key. This is heard on the document. The buttons are off by `aria-disabled` and a handler that does nothing, since a disabled button may report no move. There is no timer. After an answer by keyboard it goes at once.
````
````new
**When an answered block goes.** After an answer with the pointer the block stays, with its buttons off and without the class `open-during-export-ask`, which goes on to mean "a question stands". The box keeps its size when answered: its look stands on the new block's own class. It goes when the pointer has left the block, by a move or a press outside it, or at a key. This is heard on the document. The buttons are off by `aria-disabled` and a handler that does nothing, since a disabled button may report no move. There is no timer. After an answer by keyboard it goes at once.
````

### 6. N4, section 2.1

````old
**A slot for Open.** A dev-only hook, `e2eSupplyOpenFile`, puts one path in a slot of `AdmissionPanel`; the next real press on Open takes it once through `takeSlot`, as the project folder's slot is taken. It is always empty in a plain build.
````
````new
**A slot for Open.** A dev-only hook, `e2eSupplyOpenFile`, puts one path in a slot of `AdmissionPanel`; the next real press on Open takes it once through `takeSlot`, as the project folder's slot is taken. It is always empty in a plain build. The comment in `console/surfaceRegistry.ts` that says Open's own pick has no slot changes with it.
````

### 7. R1, section 2.4

````old
1. If any run holds the place (section 2.5), drop the open with note S6. Else answer a standing question no.
````
````new
1. If any run holds the place, or a cancelled run of the same side has not settled (section 2.5), drop the open with note S6. Else answer a standing question no.
````

### 8. R6, N1, section 2.5

````old
| S6 | shown at the question's place, gone after the next press or key |
````
````new
| S6 | shown at the question's place; it never replaces a standing question; gone after the next press or key other than the one that closes Layers |
````

### 9. R2, N2, section 2.5

````old
A hang does not lock the other side for good: Cancel frees it. **Crossing opens** (a slow open that lands over a Recover unasked) become impossible but for L9. A project's Recover is no part of the place.
````
````new
A hang does not lock the other side for good: Cancel frees it. So that the Cancel button stays, a dismissed re-link picker sets nothing while a run of the panel holds the place or has not settled. **Crossing opens** (a slow open that lands over a Recover unasked) become impossible but for L9. A project's Recover is no part of the place.
````

### 10. S1 and S7 (whose words), section 2.6

````old
Ruled by ADV-2026-12-30-40 items 1 to 3; all stay marked for the human's sight. Turn 1 shows no new string. The export's question keeps the human's words.
````
````new
Ruled by ADV-2026-12-30-40 items 1 to 3, but for two changes from the second reads: S1's first sentence is draft 2's again, for the case that item 2 foresees (a save while the question stands), and S7 says "at a start". All stay marked for the human's sight. Turn 1 shows no new string. The export's question keeps the human's words.
````

### 11. S1, section 2.6

````old
| S1 | question | "The filter or the style of the data on the map may hold changes that are not saved in a project. If the new data opens, the filter and the Colour by of the data now on the map are gone, and the app has no Undo for that. The other style values stay unless what you open sets them. To keep the changes, choose Keep this view and save a project while the file is still open." | "may": the comparison, `null` and a lost reply too. "gone": `admit`. No Undo: `viewTransitions.ts`. "stay unless": `admit`, `handleReopened`, `handleRecovered`. "while the file is still open": a save needs the file's session (L5) |
````
````new
| S1 | question | "When this question came up, the filter or the style of the data on the map could hold changes that are not saved in a project. If the new data opens, the filter and the Colour by of the data now on the map are gone, and the app has no Undo for that. The other style values stay unless what you open sets them. To keep the changes, choose Keep this view and save a project while the file is still open." | "When this question came up", "could": the comparison at that moment, `null` and a lost reply too. "gone": `admit`. No Undo: `viewTransitions.ts`. "stay unless": `admit`, `handleReopened`, `handleRecovered`. "while the file is still open": a save needs the file's session (L5) |
````

### 12. S7 (the architect's W2), section 2.6

````old
| S7 | item 76, bullet 11 | "Recover asks first when the data on the map may hold changes that are not saved in a project (item N says when it does not). If you go on, that session's data and changes take their place. A style value that the new session did not set stays, unless it is Colour by. Changes that an earlier Recover brought back are not offered again once the app has been closed normally." | `null`; L10; `handleRecovered`; `admit`; `end_session` |
````
````new
| S7 | item 76, bullet 11 | "Recover at a start asks first when the data on the map may hold changes that are not saved in a project (item N says when it does not). If you go on, that session's data and changes take their place. A style value that the new session did not set stays, unless it is Colour by. Changes that an earlier Recover brought back are not offered again once the app has been closed normally." | "at a start": `recover` calls `runAdmitPath` only without a project's dataset; `null`; L10; `handleRecovered`; `admit`; `end_session` |
````

### 13. R7, section 3

````old
**Fixtures:** `filter-zoned.parquet`, `100k-happy-path.parquet`, and `slow-filter-scan.parquet` for the slow open, all under `target/fixtures/manual-walkthrough/`. The new suite reads each one's sha256 before and after and fails on a difference. No timing is measured.
````
````new
**Fixtures:** `filter-zoned.parquet`, `100k-happy-path.parquet`, and `slow-filter-scan.parquet` for the slow open, all under `target/fixtures/manual-walkthrough/`. The new suite reads each one's sha256 before and after and fails on a difference. No timing is measured. E1, E6 and E8 need an export or a slow open that still runs: if it ended before the reading, the step is inconclusive and never a pass, as `startExportThenOpen` in `e2e/selection.mjs` has it. The slow open declares its identity column, as `stepCancelOpen` in `e2e/admission-remediation.mjs` does.
````

### 14. the architect's section 7 item 2, section 4

````old
| Q11 same | C9, C10, S6 | **the place is not looked at** |
````
````new
| Q11 same | C9, C10, S6; Recover is enabled after a refused open | **the place is not looked at** |
````

### 15. R1, N3, section 4

````old
| Q15 `App.openOverChanges.test.tsx` | C13: the start's Recover stays disabled until the first run ends | only the other side is looked at |
````
````new
| Q15 `App.openOverChanges.test.tsx` | C13: one open reached the host, S6 shows, and the start's Recover stays disabled until the first run ends; second case: the panel's first run is cancelled and has not settled, a second pick returns, and it is dropped with S6 | only the other side is looked at; second: only the holder is looked at |
````

### 16. R3, section 4

````old
| E2, turn 1 | a second click after Keep meets no button; the block goes when the pointer leaves it | removed at the answer |
````
````new
| E2, turn 1 | at a second click after Keep the block still stands and still covers the spot, and the click meets no button; the block goes when the pointer leaves it | removed at the answer |
````

### 17. the architect's section 7 item 1, section 4

````old
| E8 | C14 | live at once |
````
````new
| E8 | C14; straight after the first click both buttons are off and the block lies under the pointer | live at once |
````

### 18. R8, section 4

````old
Each uses one helper in `e2e/lib.mjs`, `openOverChanges`: it starts the open, waits for the question, presses "Open anyway" with a real click and **fails if no question comes**. Only the timing suite may pass "it may not come", with the reason beside it. A comment at each step says that it opens over changes. No assertion changes and no hook answers for the app.
````
````new
Each uses one helper in `e2e/lib.mjs`, `openOverChanges`: it starts the open, waits for the question, presses "Open anyway" with a real click, moves the real pointer out of the block and **fails if no question comes**. Only the timing suite may pass "it may not come", with the reason beside it. A comment at each step says that it opens over changes. No assertion changes and no hook answers for the app. In `e2e/selection.mjs`, which meets the export's question more than once, `startExportThenOpen` begins with the same move of the pointer, so that no question there follows an answered block.
````

### 19. R3 (lines), section 7

````old
| `layout/StudioLayout.tsx`, `App.tsx`, `feature/OpenDuringExportAsk.tsx`, `look.css` | 35, 27, 10, 40 |
````
````new
| `layout/StudioLayout.tsx`, `App.tsx`, `feature/OpenDuringExportAsk.tsx`, `look.css` | 35, 27, 10, 45 |
````

### 20. N4 (file and lines), section 7

````old
| `admission/AdmissionPanel.tsx`, `e2e-test-surface.ts` | 12, 8 |
````
````new
| `admission/AdmissionPanel.tsx`, `e2e-test-surface.ts`, `console/surfaceRegistry.ts` | 12, 8, 2 |
````

### 21. R3, R7 (lines), section 7

````old
| `e2e/open-over-changes.mjs`, new; `package.json`; `e2e/README.md` | 160, 2, 8 |
````
````new
| `e2e/open-over-changes.mjs`, new; `package.json`; `e2e/README.md` | 170, 2, 8 |
````

### 22. the sum of turn 1, section 7

````old
| **17 files** | **780** |
````
````new
| **18 files** | **797** |
````

### 23. R2, N2 (lines), section 7

````old
| `AdmissionPanel.tsx`, `RecoveryOffer.tsx`, `PanelQuestion.tsx`, `console/surfaceRegistry.ts` | 45, 25, 35, 5 |
````
````new
| `AdmissionPanel.tsx`, `RecoveryOffer.tsx`, `PanelQuestion.tsx`, `console/surfaceRegistry.ts` | 48, 25, 35, 5 |
````

### 24. R1, N3, the architect's section 7 item 2 (lines), section 7

````old
| `savedView.test.ts`, `openPlace.test.ts`, `App.openOverChanges.test.tsx`, new | 90, 50, 330 |
````
````new
| `savedView.test.ts`, `openPlace.test.ts`, `App.openOverChanges.test.tsx`, new | 90, 50, 355 |
````

### 25. R7, R8, the architect's section 7 item 1 (lines), section 7

````old
| `open-over-changes.mjs`, `lib.mjs`, `console.mjs`, `jobs.mjs`, `regression.mjs` | 230, 40, 8, 6, 4 |
````
````new
| `open-over-changes.mjs`, `lib.mjs`, `console.mjs`, `jobs.mjs`, `regression.mjs` | 242, 42, 8, 6, 4 |
````

### 26. R8 (file and lines), section 7

````old
| `table.mjs`, `unplaced-rows.mjs`, `unplaced-rows-timing.mjs`, `e2e/README.md` | 8, 4, 10, 10 |
````
````new
| `table.mjs`, `unplaced-rows.mjs`, `unplaced-rows-timing.mjs`, `selection.mjs`, `e2e/README.md` | 8, 4, 10, 2, 10 |
````

### 27. the sum of turn 2, section 7

````old
| **33 files, nine of them also in turn 1** | **1,490** |
````
````new
| **34 files, ten of them also in turn 1** | **1,534** |
````

### 28. the order (section 9's first sentence), section 9

````old
Both form gates, then both build gates for each turn. Turn 1 alone is whole: it cures the export's question and claims nothing about changes. Until both turns have merged, a request for a version goes to the advisor first.
````
````new
The form has had its gates (section 0); both build gates follow for each turn. Turn 1 alone is whole: it cures the export's question and claims nothing about changes. Until both turns have merged, a request for a version goes to the advisor first.
````

**The notes and the numbers that take them**

| Note | Numbers |
|---|---|
| R1 | 7, 15, 24 |
| R2 with N2 | 9, 23 |
| R3 | 5, 16, 19, 21 |
| R4 | 3 |
| R5 with N1 | 4, 8 |
| R6 | 8 |
| R7 | 13, 21, 25 |
| R8 | 18, 25, 26 |
| N3 | 15, 24 |
| N4 | 6, 20 |
| Architect's section 7 item 1 | 17, 25 |
| Architect's section 7 item 2 | 14, 24 |
| S1, S7 | 10, 11, 12 |
| Header, count of the gates, section 9, sums | 1, 2, 28, 22, 27 |

**N1's open question: yes, S6 opens a closed Layers.** S6 is the only word that the chosen file was not opened. Behind a closed panel the open would be dropped in silence.

**R2 and N2 in one text.** N2 says "a run", R2 "no run of the panel". I took R2's bound: the state that the picker would overwrite is the panel's own, and only the panel's Cancel button hangs on it.

**Sums and counts**

| | Draft 3 | The form | Added |
|---|---|---|---|
| Turn 1 | 17 files, 780 | 18 files, 797 | 17: `look.css` 5, new suite 10, `surfaceRegistry.ts` 2 |
| Turn 2 | 33 files, 1,490 | 34 files, 1,534 | 44: `AdmissionPanel.tsx` 3, `App.openOverChanges.test.tsx` 25, new suite 12, `lib.mjs` 2, `selection.mjs` 2 |
| Files in both turns | nine | ten | `surfaceRegistry.ts` |
| Files in all | 41 | 42 | `selection.mjs` |
| Lines in all | 2,270 | 2,331 | 61 |

The form's own length in lines does not change.

**Doubts**

1. **N1 against the form as it stood, S6 only.** S6 goes at the next press or key, and closing Layers is one, so S6 could never "come back with it". I took the note and gave S6's row the exception (number 8). Simpler, if the advisor prefers it: S6 ends at that press too. Then "or S6" leaves number 4 and "other than the one that closes Layers" leaves number 8.
2. **R6 leaves one dropped open without a word.** While a question of the other side stands, S6 is not shown. It does not come later either, since the press that answers would end it. No change is lost.
3. **R8's place in `selection.mjs`.** The note puts the pointer's move after Keep in `stepAsk`. That is not enough: E-ASK-STATEMENT and E-ASK-TWO each follow a real click on "Cancel the export and go on" with no pointer move between, so they would hang the same way. One line at the start of `startExportThenOpen` covers all of them, the case after Keep included.
4. **Four rules have no test of their own:** the dismissed re-link picker (R2), a press inside the block (R4), S6 beside a standing question (R6), and closing or opening Layers under a question or S6 (N1). No note asks for one, so none is added and no line is counted for one. A build gate may ask.
5. **Not taken, because it has no number:** the reviewer's section 5 asks for a source comment that a project whose saved style cannot be shown sets the default style. It fits beside S1's strings in turn 2.
6. **The added lines are my estimate** by reading, apart from N4's two, which the architect's report gives.

REPORT PATH: state/drafts/2026-12-30-an-open-over-changes-in-no-project-asks-first-changes-from-draft-3-to-the-form-architect.md

No call was refused.
