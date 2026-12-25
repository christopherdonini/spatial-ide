VERDICT: PASS WITH NOTES — repair A of a failed first load, the words and main taken in, narrow read at 01afe060e; the piece's change the same yes; texts as fenced 4 of 4; item 113 clauses true 33 of 34; the note's clauses true 21 of 21; the Part's rows as the app 5 of 5; item 107 true yes; code lines changed after the gates 0; size 904 lines in 18 files; sentences of the body untrue 3; posture (a) changes nothing (b) changes nothing (c) changes nothing.

Reviewed: cut/a-failed-first-look @ 01afe060e58bee6ba591b4a8e2011f816f011c13

REPORT PATH: state/consults/gates/2026-12-24-a-failed-first-look-the-three-untrue-sentences-words-narrow-read-reviewer.md

Correctness: none blocking. Evidence: none. Documentation: N1 and N2 must be fixed before the merge; N3 is optional. The pairs are under Findings.

## 1. The merge

`n-01-merge.mjs`, rc 0:
- The merge commit is f7cf3154c, with the parents G and M in that order. Their merge base is 2b025fd5f.
- The piece's own change is the same before and after the merge: 86150 and 86150 bytes with context, 68159 and 68159 bytes for the changed lines alone.
- Git's own merge of the two parents gives the merge commit's tree, 76f8ade41c1a3c2ccd110e3e766b818db3f62258.
- The piece changed 15 files and main changed 99. No file was changed by both.
- Outside state/, governance/ and site/, main changed only KNOWN-LIMITATIONS.md and MANUAL-WALKTHROUGH.md. The words commit touches both.

Files that read one another:
- **KNOWN-LIMITATIONS.md:** items 107 and 56 point to item 113 for the exceptions, and item 113 gives them. They agree.
- **MANUAL-WALKTHROUGH.md:** main's changed rows (L6, N6, Q1, AC12 and the paragraph before AC1) stay true. L6 speaks of a row whose area is in view, which is a tile's failure, and that still gives the failed-load sentence.
- **The form:** it is on the branch now, unchanged. Its section 10 holds no amendment yet, so the closing amendment with ADV-2026-12-24-51 item 1's line is still owed.

## 2. The texts against the fences

`n-02-texts.mjs` ended rc 1 with five FAIL lines. The fault is the script's: it measured each fence with the newline that ends its last line, so each figure was one byte over. I did not edit it. `n-02b-fences.mjs` measures without that newline, rc 0:

| Text | Bytes | sha256 begins |
|---|---|---|
| The note | 2038 | 5f0a25f1 |
| Its heading | 169 | 56af6871 |
| Item 113 with its comment | 4918 | 9cf04b61 |
| Item 113 without it | 3118 | ee691208 |
| The Part | 4198 | 6aa03b89 |

The placement lines of `n-02-texts.mjs` are all OK:
- **ADR-028:** the merge commit's file, one empty line, the note, and nothing after it.
- **KNOWN-LIMITATIONS.md:** 98 entries in the same order. Only items 56 and 113 differ, and item 113 is the fence whole.
- **Item 56:** the visible text is unchanged. The comment gained my gate's words and nothing else, directly after the first constant, which is the place I meant.
- **Items 31 and 107:** unchanged from M (6333 and 4323 bytes).
- **The walkthrough:** the Part stands once, at the end of the file. Without it and one empty line, the file is the merge commit's. Main held no Part AN, no AN row and no partAN folder; its last Part is AM.

## 3. Item 113, clause by clause (34 sentences: 25 visible, 9 in the comment)

| Place | True | Shown by |
|---|---|---|
| Title | 1 of 1 | no cause in `residencyStatusText`; a new load meets the same row |
| First paragraph | 5 of 5 | `reissueUnrestricted` and its callers; the look's `onTerminal`; `isSessionEndedTerminal` |
| First quoted sentence's point | 5 of 5 | `projectOffer === admitted.dataset`, which a save does not set |
| Second quoted sentence's point | 5 of 5 | `OPEN_ELSEWHERE_OWN_NOTICE`; W-9; `handleReopened`; Clear is never disabled |
| Pan or zoom | 3 of 4 | `hasPlanned`, `emitResidencyStatus`, `logSessionEvent` (records the command's name only). The first sentence is N1 |
| Cancel | 1 of 1 | `relinquishFill`, then the re-emitted `relinquishedText` |
| The session's end | 2 of 2 | `shownResidencyStatus`; the guidance of both ended codes |
| Last line | 2 of 2 | runs E1, E4 and E5 |
| The comment | 9 of 9 | its four cited files exist at H; its narrow cases hold in the code |

Two doubts I followed to the end:
- **The map's own fit.** It plans tiles only when a move was planned or waiting. So "if you pan or zoom" is the right condition.
- **"No sentence on loading" after an end.** The scan texts in the same bar cannot show in the shipped arm: it sends only `issued` and `reset`, and `scanLivenessText` gives no text for either.

## 4. The note of ADR-028 (21 clauses, the heading among them)

| Clauses | Verdict | Shown by |
|---|---|---|
| Heading; trigger; not Amendment 2's condition (2); the piece | true | L1 and S8; that condition speaks of a completeness claim |
| A failure of the look is not counted; the sentence needs a failed tile; "where a load failed" | true | `failedCoveringTerminals` has one writer, the manager's `onTerminal`; the words stand in the note above |
| Tiles, cover, shown view and budget decide | true | `isFillComplete`, `lastCoveringTruncated`, `shownViewIsPlanned`, the first branch of `emitResidencyStatus` |
| A look before any plan; the project's sentence | true | the sink's branch without a plan |
| After an end, no sentence until the next open | true, as this tree uses "status line" | `shownResidencyStatus`; see N3 |
| The five parts unchanged; no rest while the look runs | true | the diff; `untiledStreamRunning` |
| What is left: the session log alone | true | the `candidate-untiled-terminal` line. A look that ends the session is not this case; the clause on an ended open covers it |
| What is left: the Console | true | `recordNamed("binding-command", …)` keeps the name only |
| Items 31 and 90 | true | read at H |
| Class 1; no wire change; no performance claim; Amendment 3's consequence 5 | true | the diff; that consequence read at H |
| Reopen, both halves | true | L1 to L4 hold them. A failed-load sentence from before a plan is cleared by `firstLookFailureStanding` |

## 5. The Part, row by row

`n-05-quotes.mjs`, rc 0: every quoted sentence and button name equals the app's own source.

| Row | A person sees it | Shown by |
|---|---|---|
| AN1 | yes | E1 |
| AN2 | yes | E2, E3. The second open of the same file is no step of the suite; it rests on reading |
| AN3 | yes | E4; the saved line begins as quoted, with the time after it |
| AN4 | yes | E4 for the way round. The refused try is no step of the suite; it rests on W-9 and `reopenRefusalPlace` |
| AN5 | yes | E5; the block's guidance says the file changed and to reopen |

Both reasons given for the order hold. With no camera written, the save answers `NO_VIEW_NOTICE`. A saved filter is set before the project's first look.

## 6. Item 107's sentence

True with this piece. If rows were drawn and no plan has run, the line says that part failed. If a plan has run, it does not, and item 113 says so.

## 7. The comments

`n-03-comments.mjs`, rc 0. It printed every changed line of the source files after G: 0 are code.
- **`candidateArmSession.ts`:** 3 lines out and 3 in. These are the `wasCurrent` comment and the two pointers to section 2.3, in my gate's words and true at H.
- **`residencyStatus.test.ts`:** RS-F2's four recorded lines moved directly above their `it`, with no word changed.
- **`residencyStatus.ts` and `App.tsx`:** unchanged after G.

## 8. The checks, each once

The first five ran in one call that the tool moved to the background. Their exit codes went only to that task's output, which I may not open. The results below are each tool's own last line; the four tools set exit code 1 on a FAIL.

| Check | Result |
|---|---|
| verify-cites | PASS, 329 loose references advised |
| verify-quotes, the 9 changed test files | FAIL, 5 not found: four in `residencyStatus.test.ts`, one in `App.lateResult.test.tsx`. All older than this piece |
| verify-test-claims | PASS, 1489 claimed tests |
| verify-mutation | FAIL, 1 of 18: `generate_the_broken_first_row_fixture`, the ignored generator, as expected. RS-F2 is now found |
| `git diff --check` M to H | nothing printed |
| vitest, the 7 changed test files, in one hold | rc 0: 7 files, 236 tests passed |

The floor script gave rc 0 before and after the tests, and the hold was released.

## 9. The body

Three sentences are untrue (N2). The others are true at H. The worker's logs show 1895 tests in 152 files, with the build and typecheck at rc 0, run after H was committed.

## 10. The figures

`n-07-size.mjs`: 18 files, 829 added and 75 removed, 904 lines.
- **Ceilings:** no file is past its row of the form's table. The nearest is `candidateArmSession.ts` at 57 of 60; the suite's three files are 253 of 320.
- **Outside the table:** KNOWN-LIMITATIONS.md alone, 16 lines. The form's section 7 orders those words into this pull request in its text, with no ceiling.

## 11. Posture, what came after G

(a) docs/09: changes nothing.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
(c) What the page may call, and `capabilities/`: changes nothing.

## Findings

**N1. Documentation, does not block, fix before the merge. Item 113, first sentence of the pan-or-zoom point.** Not the human's wording.
- **What is untrue:** the sentence does not hold when the map has loaded nothing since the open. Example: open a broken file, Apply a filter that keeps the bad row, pan while that load runs. No tile frame exists, so `onCameraChange` plans nothing, and the bar still tells of the failed load.
- **Why I do not block:** the bar then says more than the item promises, and nobody is misled into trusting a map. The advisor already placed the same condition for Cancel in this comment, among the narrow cases.
- **The advisor's call:** a person can reach this without a fault injector, during a slow load. If the advisor wants it in the visible text, the sentence would begin "Once the map has loaded data, if you pan or zoom before a later first load has ended,".

Old: a pan or zoom during the first load after an open does not change what the status bar says of that load, because the map has no areas to ask for yet.
New: a pan or zoom during the first load after an open, or during a later one while the map has loaded nothing since the open, does not change what the status bar says of that load, because the map has no areas to ask for yet.

Check: `establishFrameFromExtent` runs only at a look's end and does nothing without an extent; `handleViewportChange` returns unless the outcome is `planned`.

**N2. The body, a draft: apply before the pull request is made ready.** Not the human's wording; no re-gate.

(a) "it says only what is true" promises too much: rows that no area request finds can be missing under the complete sentence (items 31 and 90). "The first of three repairs" is untrue too: ADV-2026-12-24-18 item 3 does not order repair C.

Old: When the first load of a file or project fails, the status bar gave advice that could not be followed, or said something that was not true. With this change it says only what is true, in the words the human approved (ADV-2026-12-24-31). It is the first of three repairs of a failed first load (repair A).
New: After a failed first load the status bar could give advice that could not be followed, or say something that was not true, in the three cases below. This change puts those three right, with one new sentence that the human approved (ADV-2026-12-24-31). It is repair A of a failed first load; repair B, which is to show the cause, comes after it.

(b) The run without the change was made at 88e0c97fa, not at 35a09b311.

Old: In the app, at `35a09b311`, before main was taken in and before the words: the piece’s own suite, `e2e/failed-first-look.mjs`, all five steps as predicted, first without the change and then with it; and five other suites
New: In the app, before main was taken in and before the words: the piece’s own suite, `e2e/failed-first-look.mjs`, all five steps as predicted in three tries each, at `88e0c97fa` without the change and at `35a09b311` with it; and, at `35a09b311`, five other suites

(c) An addition I advise, so that "What is left" is whole:

Old: A row that cannot be read fails again each time.
New: A row that cannot be read fails again each time. Rows that no request for an area finds can be missing while the line says that all features in view are shown (items 31 and 90 of `KNOWN-LIMITATIONS.md`).

**N3. Optional, the note of ADR-028.** After an end, the sentence on attributes not held (item 51) stays in the same place of the status bar. The clause is true as this tree uses "status line", but ADR-028 does not define the word, and the note cannot be edited once merged.

Old: the status line shows no sentence until the next open is admitted
New: the status line shows no sentence on loading until the next open is admitted

N1 and N3 would change the fenced sizes and hashes; the advisor's new figures would stand in their place.

## My scripts

They lie in D:/wt-data/firstlook-a-narrow-1224/r. All eight whole would pass this message's limit, so I give bytes and the start of each sha256:

| Script | Bytes | sha256 begins |
|---|---|---|
| n-01-merge.mjs | 2554 | 629bb7758b1da0e5 |
| n-02-texts.mjs | 4961 | a4f0b282ce546aea |
| n-02b-fences.mjs | 992 | b2edeb4dba397940 |
| n-03-comments.mjs | 1158 | fc093e2a23396ee9 |
| n-04-checks.sh | 816 | 3cf66f9ff06df182 |
| n-05-quotes.mjs | 2807 | 510bc9a30ecd6e62 |
| n-06-hold.sh | 921 | e3de4a42bb9e5284 |
| n-07-size.mjs | 2180 | 131891fb3e189355 |

## Files read

- **At H:** the piece's product diff; the look, plan, status, Cancel and end parts of `candidateArmSession.ts`; the texts in `residencyStatus.ts`; parts of `App.tsx`, `WorkingCanvas.tsx`, `tileViewportStreamManager.ts`, `FilterPanel.tsx`, `formatRefusal.ts`, `openProject.ts`, `saveProject.ts`, `log.ts`, `regionParts.tsx` and `statusItems.ts`; the suite whole; RS-F2; limitation items 51, 57, 76, 77 and 107, and parts of 23, 31, 56 and 90; walkthrough rows L6, N6, Q1, AC12 and Part AN; parts of ADR-028.
- **On main at M:** the form, both build gates (of the architect's, its sections from the clause tables on), ADV-2026-12-24-18, the draft and approval of ADV-2026-12-24-31, parts of the build worker's report.
- **From the brief:** the ruling, the worker's report, the body, and the worker's build and test logs.

## Departures

- The scripts are not printed whole, for the limit above.
- The exit codes of check 8's first five are inferred from the logs, as said there.
- My first script for check 2 failed on its own fault, and a second one took its place.
- Three prints were larger than the tool shows, or cut by it. I did not open a saved copy; I read those places again in smaller cuts or by script.
- Many read-only commands began with `cd`.
- The checkout is clean, HEAD is H, and nothing of mine runs. No log is over 20 MB.

No call was refused.

---

*Filed by the custodian as it arrived, (14958 bytes, sha256 10dbbcc08d38f19558b61aa112a67183dea15c4d90c41fa484d7cc86bb295340). Its pair for item 113 and its optional one for the note of ADR-028 go to the advisor, beside the architect's four; its three corrections of the pull request's body are the custodian's to make before the pull request is made ready.*
