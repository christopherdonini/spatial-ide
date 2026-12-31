THE QUESTION AT AN OPEN, TURN 2, SECOND PART, at 58114a101: Q1 to Q20 green 20 of 20; mutations red as named 27 of 27, "N-1's fix" red under 3 of 3; the ten followers green 10 of 10; lines 1,586 of 1,660, files 37 of 37.
REPORT PATH: state/consults/gates/2026-12-31-the-question-at-an-open-turn-2-build-worker-report-2.md

ONE CHECK AT THE HEAD IS RED. The step 7 vitest run (src/App. console workspace admission project layout feature, one run): 67 of 68 files, 736 of 737 tests. Failing: T-R6 in App.reopenNotApplied.test.tsx, "Error: Test timed out in 5000ms." It is not one of the ten followers. I did not change that test file after step 1.
- Run alone at the same head: the same line, 5 of 6 pass.
- A diagnostic, not a pass: T-R6 alone with --testTimeout=60000 on the command line (no file edited) passed with all its assertions. So it is not a hang.
- It passed at the 5000 ms default in the three-file run of step 1 (38 of 38, at the content of 33bd6d587). Product changes since are the note taking no focus, one `disabled`, and comments; I see none of them on T-R6's path (read, not measured). The cause is not established. I did not repeat the full run.

FINDINGS
1. A product line beyond the order, in 5e0de3f25: the copy question's own cancel button (AdmissionPanel.tsx, `admission-reopen-cancel`) was still enabled while the list's run held. Q20 was red on it ("expected [ true, true, false ] to deeply equal [ true, true, true ]"); it now has `disabled={listHolds}`.
2. S10, entered byte for byte, for the advisor's eye: "It does not ask about a change made after the open has begun". That is true if "begun" means the open was sent. A reader who takes it as the press of Open would find it untrue, since an edit made while a question stands is asked about.
3. Files are at the ceiling, 37 of 37: a further file needs an amendment.

COMMITS on cut/the-question-at-an-open-turn-2
- f3ee73b64 first part: tests, red at base
- 47df49fd3 first part: the question and one open at a time
- 19233c95a Amendment 1 (the custodian's)
- 33bd6d587 step 1: the five existing tests, only the named steps
- 6db172eed step 3: confirmOpen's comment; S6 takes no focus and keeps role="status" (PanelQuestionSpec has a new member `note`); P5's message
- 5e0de3f25 step 4: Q18 to Q20, and finding 1
- 58114a101 step 5: clicks in RA1, RA2, PB-R5, A1; S7 to S10 (new item 131) with source comments; walkthrough Prerequisites sentence and Part AS (AS1, blank log); e2e README; `openOverChanges` in e2e/lib.mjs, the six suites, selection.mjs

MUTATIONS, one at a time, each file restored by checkout, tree clean after. N-1 ran at 33bd6d587, Q18 to Q20 at 5e0de3f25, Q1 to Q17 at 58114a101. Line numbers are of the mutated file. Logs: D:/wt-data/ask-t2-1231/logs/mut.

"N-1's fix: while the start offer's Recover is opening, a project's offer cannot start Recover" was red each time with "the project's Recover cannot be clicked while the start offer's open is in flight: expected false to be true":
- M2: RecoveryOffer.tsx 213 `if (openInFlight) return;` deleted, and at 276 the `openInFlight` term taken out of `disabled` (two sibling N-1 tests red too)
- M4: RecoveryOffer.tsx 190, the effect that reports `ownOpenInFlight` deleted
- M6: App.tsx 2588, the project offer's `onOpenInFlightChange` given `setStartOfferOpenInFlight`

mutation | changed line | failing line
Q1a | savedView.ts 29, cards compared sorted by text | case 6: expected false to be true
Q1b | savedView.ts 27, `base` set to no cards and default style | case 2: expected false to be true (also cases 1, 7, 10, 12, 13, 14)
Q2 | workspaceState.ts 198, resource not compared | another resource: expected { views: ... } to be { views: ... }
Q3 | workspaceState.ts 165, no `saved` on rebind | expected undefined to deeply equal { cards: [], style: ... }
Q4 | saveProject.ts 123, `saved` called before the await | nothing before the reply: expected "vi.fn()" to not be called at all
Q5 | App.tsx 1360, recovered values in place of `null` | the second Recover asks: expected null not to be null
Q6 | App.tsx 1328, `view.saved` deleted | no question: expected [ <div>, +0 ] to deeply equal [ null, 1 ]
Q7 | App.tsx 964, `saved` writes the view at the reply | the later edit is asked about: expected null not to be null
Q8a | App.tsx 1479, take and return after the export's answer | the change is asked about: expected null not to be null
Q8b | App.tsx 1475, `agreed === null` alone | second case, asked again: expected null not to be null (Q18 too)
Q9 | App.tsx 1475, export asked first | the changes first: expected [ false, <div> ] to deeply equal [ true, null ]
Q10 | App.tsx 1507, `ask.answer(true)` | expected { kind: 'admitted' } to match object { code: 'open.dropped' } (Q9 times out too)
Q11 | App.tsx 1458, `if (false)` for `blocks` | expected { kind: 'admitted' } to match object { code: 'open.dropped' } (Q15 both cases, Q19 too)
Q12a | openPlace.ts 61, `held = null` for any token | another run frees nothing: expected null to be 'panel'
Q12b | openPlace.ts 56, cancelled run not kept | its own side waits until it has settled: expected [ false, false, false ] to deeply equal [ true, true, false ]
Q13 | RecoveryOffer.tsx 252, `dropOpen` line deleted | expected [ 'discard' ] to deeply equal [ ...(2) ]
Q14 | PanelQuestion.tsx 127, `setOff(null)` | off under the pointer: expected [ null, null ] to deeply equal [ 'true', 'true' ]
Q15a | openPlace.ts 48, only the other side | expected [ [ 'C:/data/a.parquet', ...(1) ], ...(2) ] to deeply equal [ [ 'C:/data/a.parquet' ], ...(2) ] (second case, Q11, Q19 too)
Q15b | openPlace.ts 48, only the holder | second case: expected [ [ 'C:/data/a.parquet', ...(1) ], ...(1) ] to deeply equal [ [ 'C:/data/a.parquet' ], ...(1) ]
Q16a | AdmissionPanel.tsx 347, freed on success only | freed on a refusal: expected [ [ 'k1' ] ] to deeply equal [ [ 'k1' ], [ 'k2' ] ]
Q16b | AdmissionPanel.tsx 346, freed when dropped | a dropped call frees nothing: expected "vi.fn()" to be called 3 times, but got 4 times
Q17 | AdmissionPanel.tsx 484 and 561, place not read | expected [ false, false ] to deeply equal [ true, true ] (Q20 too)
Q18 | App.tsx 1477, `agreed` read after the answer | asked again, and no further open reached the host: expected [ false, 2 ] to deeply equal [ true, 1 ]
Q19a | PanelQuestion.tsx 128, a note focused too | the focus stays in the text field: expected <div class="panel-question"> to be <input>
Q19b | App.tsx 1413, no `pointerdown` listener | gone at the press: expected <p> to be null
Q20a | AdmissionPanel.tsx 701 to 717, `disabled={listHolds}` taken off the copy question and re-link | the copy question, while the list's run holds: expected [ false, false, false ] to deeply equal [ true, true, true ]
Q20b | AdmissionPanel.tsx 551, note written always | the panel's run keeps its Cancel button: expected null not to be null

OTHER CHECKS at 58114a101, tree clean after: npm run typecheck exit 0; node --check on the changed e2e files and open-over-changes.mjs; citationIntegrity and scratchStore pass; verify-test-claims PASS (1536 claimed); verify-cites PASS, on KNOWN-LIMITATIONS.md and whole (328 loose references advised); verify-quotes PASS on KNOWN-LIMITATIONS.md and on the form (stale baseline entries are advised, none naming a file of this piece). verify:adr-index not run: no ADR or docs/README.md change. The ten followers, each green in the full run: recording A2, A3, A4; conditions C-A3 (reopen notice), C-A4, C-A5, C-A6, C-A7, C-A8, A-A1.

NUMSTAT from b638665dc without the form (its +42 is not counted): 1472 added + 114 removed = 1,586; 37 files.
- Docs: KNOWN-LIMITATIONS 9+6, MANUAL-WALKTHROUGH 11+0, e2e/README 12+3.
- e2e: open-over-changes 161+6, lib 21+0, console 5+3, jobs 4+4, regression 3+1, selection 1+0, table 5+4, unplaced-rows 4+4, unplaced-rows-timing 8+1.
- Product: App.tsx 112+22, AdmissionPanel.tsx 46+27, openPlace.ts 72+0, surfaceRegistry 6+0, OpenOverChangesAsk 40+0, PanelQuestion.tsx 76+11, RecoveryOffer.tsx 24+5, saveProject.ts 3+0, savedView.ts 31+0, workspaceState.ts 14+2.
- Tests: App.openOverChanges 523+0, PanelQuestion 45+2, savedView 52+0, AdmissionPanel 31+0, openPlace 37+0, saveProject 28+0, workspaceState 27+0, RecoveryOffer 22+0, App.colour 5+1, App.conditions 7+1, App.recording 5+1, App.recover 3+0, App.reopenNotApplied 7+6, App.selection 1+1, App.workspace 11+3.

DEPARTURES, beside those of my first report
- `openOverChanges` waits with no time limit of its own, as the call it replaces had none; it throws when the open ends with no question.
- The timing suite passes `mayNotCome` for Q5 on P alone; there `open` returns `from` as null, which that trial does not read.
- unplaced-rows.mjs uses the helper in a whole run only (with --only view nothing is applied before E5).

WHAT THE APP-WINDOW RUNS MUST LOOK AT FIRST (none of this was run)
1. E3 to E8 were written from reading; E6 and E8 may be inconclusive.
2. console.mjs LABEL' meets the question only because COPYTRUNC' is refused (an assertion over a declared CRS, read in the engine).
3. A suite step whose earlier Apply step failed will now also fail with "ended with no question" (table PC-E2 and PC-E3, regression MP', jobs J-E2).
4. The follower block: its end and height, a covered spot, the dead second click; S1 at 200 px; the focus when S6 comes and goes.

NOT DONE: the app, any app-window suite, npm run build, cargo, a full vitest run, a hold, anything published; AS1's log is blank; the class 8 record of the figures.

RUN FACTS: model claude-sonnet-5-6, the high-effort worker; I know of no override. My context was compacted during this work; I went on from the summary and the files the order names. Interface: the new `note` member is read by PanelQuestion alone and set by App. No test was bent or weakened to make a mutation red. End of checks 2026-12-31 14:49 UTC.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
