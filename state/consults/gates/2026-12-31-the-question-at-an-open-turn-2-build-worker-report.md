THE QUESTION AT AN OPEN, TURN 2, at 47df49fd3 on b638665dc: unit tests green 17 of 17, mutations red as named 0 of 22 (none run); the files run at the end 59 of 65; E3 to E8 written, not run; lines 1,340 of 1,534, files 20 of 34.

REPORT PATH: state/consults/gates/2026-12-31-the-question-at-an-open-turn-2-build-worker-report.md

STOPPED, form section 5, stop 7: an existing assertion would have to change.

**1. The stop.** Test "N-1's fix: while the start offer's Recover is opening, a project's offer cannot start Recover", in frontends/shell/src/App.recover.test.tsx (line 621; the assertion is at line 632). Failing line, also when run by name:
`AssertionError: the start offer's entry and the project's offer both show Recover: expected 1 to be 2 // Object.is equality`
Why: the test starts the start list's Recover, holds it, then presses Open project and expects a second offer. Section 2.5 disables Open project while the list's run holds the place (C15 too), so the reopen cannot start and no build that follows the form passes this assertion. Its point (the project's Recover is disabled meanwhile) may be reachable with the two presses in the other order; I did not try it.

**2. Further existing tests that meet the question** (not edited; an amendment comes first). Each fails when run by name. The reasons are read from the tests' steps.
- App.conditions.test.tsx, "C-A3: a successful open clears everything, and Problems says so" (line 444). A style drag, then a second open (line 451). `Error: Test timed out in 5000ms.`
- App.reopenNotApplied.test.tsx, "T-R4 (candidate arm): after a refused first look, Clear, a valid Apply and a card change each leave no not-applied line" (line 326). Clear, Apply or a card change, then the next reopen. `AssertionError: the reopen's first look was issued: expected 2 to be 3 // Object.is equality`
- Same file, "T-R6 (both arms), the falsification's mirror: ..." (line 381). `AssertionError: the reopen's first look was issued: expected 3 to be 4 // Object.is equality`
- App.recover.test.tsx, "a_tile_request_under_another_filter_object_or_for_a_dataset_no_longer_admitted_ends_nothing" (line 522). A project's Recover applies a filter and writes no baseline, so the second reopen asks. `Error: no element matches .recovery-recover`

The four that the form names (RA1, RA2, PB-R5, A1) also fail; their clicks are not written yet. The other ten failures in that run (A2, A3, A4, C-A3's reopen-notice test, C-A4, C-A6, C-A8, A-A1, C-A7, C-A5) follow a hung test in their file and pass alone. RB12a to RB12g, UB13 and both RC8 did not fail.

Those three test files are not in the second table of section 7, so the amendment also needs files (up to 37) and some lines. My estimate, not a measurement: what is left comes to about 1,515 of 1,534 lines.

**3. A question for the form. Please have it answered before a gate.** What does an answer about changes count for, if the filter or style is edited while that question stands? Step 2 of 2.4 says "this call has no answer for these very values". The events table says "the question stays; its words and answers hold".
- In the code now: the answer counts for the values read when the question was asked, so after "Open anyway" the edit is asked about again. I left this one in because it cannot lose a change unasked. It is not a settled reading.
- The other reading: "Open anyway" covers the edit too. That is one line in `confirmOpen` in App.tsx (`agreed` read after the answer), and its comment.
No test pins either.

WHAT IS COMMITTED (not published; the tree is clean)
- f3ee73b64 `test: shell:` Q1 to Q17 and E3 to E8, no product line.
- 47df49fd3 `feat: shell:` sections 2.3 to 2.5, the follower rule, and the new row in App.selection.test.tsx. Its message says it is unfinished and what is red.

THE CHECKS
- Red at base, with the tests alone: savedView.test.ts and openPlace.test.ts failed on the missing import; 17 tests in the other six files failed at their own new lines (log red-at-base.log).
- `npm run typecheck` exit 0 on the content committed as 47df49fd3.
- src/App.*, src/console, src/workspace, src/admission, src/project, src/layout on the same content: 697 passed, 19 failed; 59 files passed, 6 failed (log step3b.log). All Q tests passed.
- `node --check` on open-over-changes.mjs passed. The shell has no lint script.
- Logs are in D:/wt-data/ask-t2-1231/logs.

TESTS AND MUTATIONS
Each mutation stands as a comment beside its test. None was applied, so there is no changed line or failing line to give, and the green results do not show that any test catches its mutation.

HOW IT IS BUILT
1. `runAdmitPath` makes its cancel key, passes it to `confirmOpen`, and after a yes calls `releaseOpen` with it in a `finally`.
2. `confirmOpen` drops the open (note S6) if the place blocks its side, else answers a standing question no.
3. Its loop reads the drawn view and the standing exports after each answer, asks about changes first and then about an export that this call has not marked, and takes the place.
4. openPlace.ts holds one run by token; `settle` frees it for that token only, and `cancel` frees it at the press but keeps the token against its own side until it settles.
5. The panel reads the holder to disable its opening controls while the list's run holds, and the start offer to disable Recover while the panel's does.
6. A dismissed re-link picker sets nothing while a run of the panel holds the place or has not settled.
7. `ViewState.saved` is absent (no cards, default style), values, or `null`.
8. `admit` writes it on a rebind, `handleReopened` from values it builds itself, a resolved save from the values it sent (`saved` in `ProjectSaverDeps`), and a start's Recover as `null`.
9. `view.saved` changes nothing when the drawn view shows another resource.
10. The follower rule is wholly in PanelQuestion.tsx: it keeps the answered block's end, height and pressed button's box, and sets `aria-disabled` and blocks clicks until the pointer leaves that box or a key.

STRINGS
S1 to S4 (question, two buttons, group label) and S6 (note) are in feature/OpenOverChangesAsk.tsx; S5 is the new row in console/surfaceRegistry.ts. The words are section 2.6's. S7 to S10 are not placed yet.

DEPARTURES AND MY OWN CHOICES
- I put "[P6 placeholder] " before S1 to S6 in the app, buttons included.
- The dev-only text of a dropped `openPath` is my sentence: "The open was dropped before it began: an answer kept what is on the map, another open had not ended, or a later open replaced this one."
- Section 2.6 says the source comment of OpenDuringExportAsk.tsx changes. The file is not in the table and I found no sentence in it made untrue, so it is untouched.
- A question answered no by another open or by Discard writes no Console row, as today.
- S6 goes through the question's slot, so it takes the focus as a question does. The form does not say.
- The new question uses the export question's text and choices classes, since look.css and styles.css get no line.
- openPlace.ts also holds the small React hook that reads the holder.
- P5 of PanelQuestion.test.tsx ("a question that follows an answered one has live buttons") stays green only because in jsdom the click point lies outside the zero-size button box. In the app such a follower is off, so the message now reads wider than what holds. Not edited.
- No unit test holds: the dismissed re-link picker; the disabled re-link, forms and copy question; S6 going at the next press or key.

WHAT THE APP-WINDOW RUNS MUST LOOK AT FIRST
- E3 to E8 are written from reading and have never run; their selectors and waits are unproven.
- E8 and E2: the following question's end and height, the covered spot, the dead second click.
- E6: the slow open can end before the reading (inconclusive, never a pass).
- S1 is long: at 200 px, whether the text scrolls and both buttons stay in the window.
- Where the focus goes when S6 comes and goes.

NUMSTAT from BASE (added, removed), under frontends/shell
e2e/open-over-changes.mjs 161, 6. In src: App.openOverChanges.test.tsx 451, 0; App.selection.test.tsx 1, 1; App.tsx 112, 22; admission/AdmissionPanel.test.ts 31, 0; admission/AdmissionPanel.tsx 45, 26; admission/openPlace.test.ts 37, 0; admission/openPlace.ts 72, 0; console/surfaceRegistry.ts 6, 0; feature/OpenOverChangesAsk.tsx 40, 0; layout/PanelQuestion.test.tsx 44, 1; layout/PanelQuestion.tsx 68, 8; project/RecoveryOffer.test.tsx 22, 0; project/RecoveryOffer.tsx 24, 5; project/saveProject.test.ts 28, 0; project/saveProject.ts 3, 0; workspace/savedView.test.ts 52, 0; workspace/savedView.ts 31, 0; workspace/workspaceState.test.ts 27, 0; workspace/workspaceState.ts 14, 2.

NOT DONE
- The clicks in RA1, RA2, PB-R5 and A1.
- S7 to S10, item 76's and the other items' source comments, the walkthrough row and Prerequisites sentence, e2e/README.md.
- All 22 mutation runs.
- `openOverChanges` in e2e/lib.mjs, the six suites, selection.mjs.
- The end run and the three verify scripts.
- No app, app-window suite, build or full vitest run.

Model: Sonnet 5.6, no override. My context was compacted once during the work; I continued from its summary and the files. Times (date -u): started 12:59 UTC, last commit by 13:26 UTC, 31 December.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
