THE QUESTION AT AN OPEN, TURN 1, THE WHOLE SUITE AND THE MUTATED RUNS at b638665dc: E1 26 of 26; E2 passed; mutations red 2 of 2; unit tests 52 of 52; lines 786 of 797, files 18 of 18.

REPORT PATH: state/consults/gates/2026-12-31-the-question-at-an-open-turn-1-the-whole-suite-and-the-mutated-runs-worker-report.md

**The count.** `rows` read class A headers and class B lines only. The answer's row is class C, drawn as its sentence alone, so the suite counted 0 whatever happened. Commit b638665dc (`test: shell: the open-over suite counts the answer to the question`): `rows` also counts class C lines that hold `answering the question asked when a dataset is opened while an export runs`, with one comment line saying why; E2 reads the counts three times; its failure names each condition that did not hold, with the readings. No other file. `node --check` and type check, exit 0. Before the commit, `rows` and `stepE2` ran on a stand-in document: the right rows pass; no row, a second answer and a recovery each fail by name.

**Section 1, done before the runs.** Lines at b638665dc. No further value that the code cannot give.

| E2 wants | Given by |
|---|---|
| 3 enabled Recover buttons | project/RecoveryOffer.tsx, line 257 |
| the record_step row (makeRecords) | console/surfaceRegistry.ts, line 91; ConsolePanel.tsx, line 166 |
| sizes read back | layout/regionParts.tsx, line 154 |
| open admitted | admission/AdmissionPanel.tsx, line 557 |
| render-trace lines at rest | diagnostics/renderTrace.ts, line 17 |
| export summary, export running | publish/PublishPanel.tsx, lines 498 to 500 |
| a question stands | AdmissionPanel.tsx, line 337; App.tsx, lines 1416 to 1426; feature/OpenDuringExportAsk.tsx, line 40 |
| 0 answers before Keep | the one writer, App.tsx, line 1436, is in the answer |
| block over the spot after Keep | layout/PanelQuestion.tsx, lines 55 and 140 |
| no question; button off | OpenDuringExportAsk.tsx, lines 40 and 47 |
| 1 answer after Keep | App.tsx, line 1436; surfaceRegistry.ts, line 401; ConsolePanel.tsx, line 197 |
| 0 recoveries | AdmissionPanel.tsx, line 337, returns before the admit; skp/client.ts, line 208, is the call |
| second click does nothing | OpenDuringExportAsk.tsx, line 47 |
| block goes as the pointer leaves | PanelQuestion.tsx, lines 113 to 127 |

`working: false` would also hold with no button at the spot; the spot is the middle of Keep as read, and the block keeps its size when answered (look.css), so no finding. Named beforehand: E1's mutation turns red the button check of the first cell; E2's turns red the check after Keep.

**E2, passed,** spot [74,337.5]:
- before Keep: 0 answers, 0 recoveries
- after Keep: 1 answers, 0 recoveries; block true, working false, question false
- after the second click: 1 answers, 0 recoveries; block true, working false, question false

The block then went when the pointer left it.

**Mutated runs,** same head; each file taken back by `git checkout --`, status empty after each.
- E1 (the PanelQuestion element of StudioLayout.tsx moved inside the Layers aside, directly after the region.layers slot): exit 1, `FAIL (E1): E1 entries=1, 200 px, 1366x420, Open: a button of the question is not inside the window` (block from y 508, buttons at y 831 and 860, window 420 high).
- E2 (PanelQuestion.tsx, line 55, made `const spec = question;`): exit 1, `FAIL (E2): E2: after Keep the block does not stand over the spot with its buttons off: {"block":false,"working":false,"question":false}`

**Unit tests,** outside any hold: type check exit 0; 52 of 52 (App.selection.test.tsx 33, PanelQuestion.test.tsx 4, StudioLayout.test.tsx 14, placeQuestion.test.ts 1).

**The hold,** 05:26:22Z to 05:36:42Z, asked 90. Whole run exit 0; `window stayed: true` all 10 times; app.log 0 bytes at all 13 launches; fixtures' sha256 unchanged.

**Exports' ends.** E1, 26 presses: 23 cancelled; 2 success (no Cancel button, waited for); 1 with Cancel pressed ended `refused: publish.cancelled` (no bundle under the destination name). E2: cancelled.

**Lines.** The suite's file 256 added, 0 removed (12 more than before; it was past its own line of the form already); sum 786 of 797, 18 files.

**E1, all 26 cells,** each reading as in my last report. B or T: the block at the panel's bottom or top end; then text scroll/client. Bar 15 in every cell.

| entries, panel, window | Open | Recover 1 | Recover 2 | Recover 3 |
|---|---|---|---|---|
| 1, 200, 1366x420 | B 270/172 | T 270/93 | none | none |
| 1, 200, 1366x768 | B 270/270 | T 270/252 | none | none |
| 1, 200, 1280x800 | B 270/270 | T 270/252 | none | none |
| 1, 260, 1366x768 | B 180/180 | B 180/180 | none | none |
| 1, 260, 1280x800 | B 180/180 | B 180/180 | none | none |
| 3, 200, 1366x768 | B 270/270 | T 270/270 | T 270/270 | T 270/270 |
| 3, 200, 1280x800 | B 270/270 | T 270/270 | T 270/270 | T 270/270 |
| 3, 260, 1366x768 | B 180/180 | B 180/180 | T 180/180 | T 180/180 |
| 3, 260, 1280x800 | B 180/180 | B 180/180 | T 180/180 | T 180/180 |

**Self-check.** Each claim is a run or a line at b638665dc; no product code and no user-facing message changed in this order; each required test reached its assertion. Model claude-sonnet-5-6, no override; my context was compacted during the turn. Not published.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
