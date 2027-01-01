BUILT. Head 3af4bb813ece7cc8729f3ca017234933c8db1d57, branch cut/a-complete-sentence-goes-with-a-move-onto-new-ground (checkout D:/wt/cs2-build-0101, tree clean). 10 files, +527 -11, 538 lines. Not pushed. The suite in the app has not been run.
REPORT PATH: state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-build-worker-report.md

Commits from 58de8efacb8a3a0531b58956f0bca7c7d9b7d1aa: acbca4633 tests first; 10fb5cca9 change; 048dc7572 suite; 4442f9cfd documents; 3af4bb813 mutation records (comments).

SECTION 2 READ AGAIN AT THE BASE
- 2.1 ways the view changes: holds (reportViewport is the one caller of onViewportChanged; no recording camera writer found).
- 2.2 untrue sentences, 2.3 sentences that stay, 2.4 W2 and its mark: hold.
- 2.5 what the session knows before the plan: holds (MAX_COVERING_TILES 65,536).
- 2.6 flicker, 2.7 readers, 2.8 cancelled waiting change (sends nothing), 2.9 two lines not touched: hold.
- The gap comment and item 130's comment read as the form says.

ALREADY THERE AND USED: shownViewIsPlanned (tests 1 and 2, now takes a box), isTileWhole, tileCoverForBbox/tileKeyToString, standingWithinBudgetComplete, the event candidate-fill-progress and its reduction to no status. No new string, event, timer or request.

BUILT
- residency/candidateArmSession.ts: record completeSentenceStands (false after emitResidencyStatus's canvas check, true at its complete end); isBoxWhole(box); in onViewportChanged, after the wait is set: if completeSentenceStands && standingWithinBudgetComplete && !stopped && !sessionEnded && !isBoxWhole(bbox), both records false and one candidate-fill-progress; section 8 comments.
- residency/residencyStatus.ts: two comments.
- Tests: four test files, additions only. candidateArmSession.unplacedRows.test.tsx also gets a hoisted mock of tileGridConstants (real value unless C10 sets its limit; reset after).
- e2e/complete-sentence-on-a-move.mjs and its entry in e2e/README.md.
- KNOWN-LIMITATIONS.md item 130 comment; MANUAL-WALKTHROUGH.md new Part AS with one row.
- App.tsx and docs/ not touched.

SHARES (added+removed / section 7)
- Product code 22 / 45. Comments 17 plus 1 blank / 40. (The two product files: +30 -10.)
- Unit tests 292 / 330. Suite and README 194 / 235. Documents 12 / 30.
- Total 10 files, 538 lines / 13, 680. The ADR note (1 file, up to 4 lines) gives 11 files, at most 542.

TESTS (names "move, Cn"). Base: 8 red by assertion, 9 green (C2, C3, C4, C6 x4, C8, C11). Head: all green. Mutations applied one at a time at 4442f9cfd (product files as at 10fb5cca9), each put back by exact text; the script stops on a non-empty git diff after a revert and ended 0. I saw its "git diff empty" line for M1; the lines for M2-M12 are in the task's output file, which I did not open; git status was clean after.

Changed line in onViewportChanged unless said:
- M1 the send removed. M2 both "= false" lines removed. M3 "&& !isBoxWhole(bbox)" removed.
- M4 "return false;" added after "...shownViewIsPlanned(box)) return true;" (test 3 out).
- M5 there, shownViewIsPlanned(box) replaced by (plannedBox === null || coverContains(frame, manager.activeLevel, plannedBox, box)) (test 2 out).
- M6 isTileWhole(k) replaced by canvas!.isTileResidentInCandidateSet(k).
- M7 "completeSentenceStands && " removed. M8 "!stopped && !sessionEnded && " removed.
- M9 "completeSentenceStands = true;" becomes "if (!facts) completeSentenceStands = true;".
- M10 "completeSentenceStands && standingWithinBudgetComplete && " removed. M11 "standingWithinBudgetComplete && " removed.
- M12 'cover.kind === "complete" && ' removed.

Per test (base; failing assertion under its mutation; "X" stands for "expected [ 'candidate-fill-progress' ] to deeply equal []"; "line" for "expected 'Showing all features in view. N featu...' to be '(the status line shows nothing)'"):
- C1 red. M1: "shows nothing at tick 1": line. M2: "one withdrawal in all: expected [ 'candidate-fill-progress', ...(9) ] to deeply equal [ 'candidate-fill-progress' ]".
- C2 green. M3: "no event before the wait ends": X.
- C3 green. M4: same, X.
- C4 green. M5: same, X.
- C5 red. M6: "the line goes before the wait ends": line.
- C6 green. M7: X, in the not-loaded and failed instances ONLY. The over-budget and stopped instances stay green under M7, because standingWithinBudgetComplete is false there already (M10 fails all four, M11 the stopped one).
- C7 (two tests) red. M1: "the line goes at once": line.
- C8 green. M8: X.
- C9 red (no withdrawal). M2: "expected [ 'candidate-fill-progress', ...(2) ] to deeply equal [ 'candidate-fill-progress', ...(1) ]".
- C10 red. M9: expected 'Filling has finished for this view. 2...' to be the empty line.
- C11 green. M10 and M11: "the sentence stands through the wait: expected null to be 'The map couldn't load data for this v...'".
- C12 red. M1: "taken away before the wait ends: expected <div ...> to be null".
- C13 red. M12: "with an empty list the line goes": line. Its first half (past the tile bound) passes under M12.
Also red beyond section 4: M1 C5, C9, C10, C13; M3 C3, C4; M10 C1, C6, C9; M11 C6 stopped.

SECTION 5
- Base reds and six green guards: held.
- All pass at head, whole suite with no present test changed: held.
- Same requests at base and head: unit level only (no request path added; C9 and C12 see none; present tests pass). Not measured in the app.
- Disproof, complete sentence after a report no test calls whole: not seen.
- More than one withdrawal in one wait: not seen (C1, ten ticks).
- Request added or lost: not seen at unit level.
- W2 or a 2.3 sentence going before the plan: not seen (C6, C11).

SECTION 8
- Gap comment, now: 'the first clause, "Showing all features in view", goes at the first reported view that reaches beyond ground known to be whole (onViewportChanged, candidateArmSession.ts). What stays: the order in which the map and the line are painted is not shown (after a growth that is not reported, too, the line changes only at the next render), and a feature whose stored box does not enclose it can be left out (KNOWN-LIMITATIONS item 90).'
- candidate-fill-progress comment: names the move as a sender.
- Session comments of standingWithinBudgetComplete, onViewportChanged and the clearing send: name the new sender; "four places" stays true.
- Item 130 comment: the PROPOSED words in place of its last case; visible words unchanged.
- App.tsx, three comments, not changed (ADV-2027-01-01-54). WHAT THIS CHANGE MAKES UNTRUE IN THEM: nothing that I find; it concerns onViewportChanged only. All three are already incomplete at the base, because askRefusedLookAgain also calls deps.onTileRequestIssued: (1) at notAppliedMark the mark ends by "an untiled request's outcome, or a tile request the candidate session reports"; (2) at endMarkIssued the callers are the untiled outcomes "and, for the candidate arm's tile requests, the session's onTileRequestIssued"; (3) at the wiring, "A tile request the kernel admitted ends the mark of the filter it carried when the session reports it". A first look asked again is none of the words' cases. The form's section 8 lists them under "What is untrue then"; what the gates are told should allow for this.
- ADR-028 note: not written.

THE SUITE (node e2e/complete-sentence-on-a-move.mjs --at base|head --file <parquet> --out <folder>). It logs each change of .residency-status into the page console beside the trace lines and judges order alone.
- A, drag down in ten steps, released after the tenth: reads where the line is first removed against the last view-state line. Base after, head before. VOID: a tile request before that line, no tile request, or no view-state line.
- B, one notch in: PASS if no line change. No VOID of its own.
- C, drag back: PASS if no line change. VOID: any tile request.
- D, ten notches out: prints the count of line changes. VOID: a tile request before the last view-state line. "Head not larger than base" is for the reader across the two runs; the suite does not compare.
- E, double click, ArrowLeft: prints view changed, report count, whether the map holds focus. Judges nothing.
- Picture: after a second open, during a held drag; not judged.
- Whole run VOID (exit 2): open not admitted, line not the complete sentence after an open, or the map not at rest. Exit 0 = A, B, C pass; 1 a FAIL; 3 app not up.
- Not tried without the app: all of it (only node --check). Unproven: the console text matching "bbox: Object", that the drag reaches new ground, that a recentre adds no misleading view-state line, opening the same file twice, focus on the map.

CHECKS (logs in D:/wt-data/cs2-0101/build/logs)
- floor.sh at step 1: 0.
- Base, four touched files: 8 failed, 99 passed. Head: 107 passed, exit 0.
- tsc --noEmit at 3af4bb813: exit 0.
- The six files section 2.7 names, at 3af4bb813: 226 passed, exit 0.
- npm run build at 3af4bb813: exit 0, no "Compiling" line. Whole vitest run: 165 files, 2088 tests passed, exit 0.
- verify-cites --files KNOWN-LIMITATIONS.md: 0. --files frontends/shell/MANUAL-WALKTHROUGH.md: 0 (1 advisory at line 915, not mine). Whole tree: 0.
- verify-quotes --show-cites on the ten changed files: EXIT 1, 20 "quote not found", none on a line I added; those listed are in MANUAL-WALKTHROUGH.md, whose earlier lines are unchanged (I appended only). Not run at the base. verify-quotes on the whole tree: 0, 0 hash-reference errors.

HOLDS: one. Asked 2027-01-01T13:44:43Z, begin 13:44:45Z, end 13:47:06Z, released. Floor held at all three readings (first, directly after the build, last).

POSTURE: docs/09 posture changes nothing. How the data plane admits a consumer changes nothing. What the page may call changes nothing.

THE HUMAN'S THREE RULES
- No operation is added, so none has records to name.
- A wheel turn over the map changes one line of text and no control.
- No tool is opened, and nothing here moves the map.

WHERE I LEFT THE FORM OR THE ORDER
- Before the tests that import App would load, src/generated/NOTICE.txt was missing. I ran the shell's own npm run pretypecheck (cargo offline), outside a hold. It built the bundle viewer and wrote ignored files only; it printed "scan-dist: reviewed row app.js local-filesystem-path 7291: not found" and exited 0. The order does not name this step.
- The walkthrough row is in a new Part AS (10 lines), not in an older Part.
- git commit -s puts Signed-off-by after my Co-Authored-By line, so the latter is not the very last line. Messages also carry a Claude-Session line before it. Nothing amended.
- I added verify-quotes (the role file asks for it) and whole-tree runs of both checks.

NOT SHOWN: anything in the running app (the line's timing against paint, the requests, the drag, the picture, the suite itself); a screen reader; macOS or Linux; any time or performance figure. The note of ADR-028 and the three App.tsx comments remain.

Model claude-sonnet-5-6, high effort; my context was summarized once during the run.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
