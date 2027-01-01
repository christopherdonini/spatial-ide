BUILT 08eeac66af0b3b6e39452a20034d961edf732a0a (merge) and 4d371da6444924d8ecf8a5b8e31714ec52ac24b4 (note). Head 4d371da64, tree clean. Against main at 17d7f2abe: 11 files, +531 -11, 542 lines. Not pushed.
REPORT PATH: state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-main-taken-in-and-note-worker-report.md

THE MERGE
Subject "Merge main (17d7f2abe) into the complete sentence on a move". One conflict, MANUAL-WALKTHROUGH.md, resolved by script from the blobs: main's file, one blank line, my Part as Part AT with AT1 in the row and the result line. Proofs by script (exit 0, logs/prove-merge.log in D:/wt-data/cs2-0101/main-in):
- the file equals main's blob, one blank line and my Part with the three changes;
- the parents are 3af4bb813 and 17d7f2abe;
- git's own join of the parents (merge-tree) has one conflicted file, that one;
- every other file is what git joins from the parents;
- KNOWN-LIMITATIONS.md (2 changed lines) and e2e/README.md (4) hold my lines unchanged;
- no line the branch adds to main names AS1 or Part AS (10 files at the merge).

STEP 3
No: what main adds to handleReopened and handleRecovered is a dispatch of view.saved (the saved baseline in the workspace reducer), and around confirmOpen the new question (openPlace, OpenOverChangesAsk); none of it calls reportViewport, onViewShown, applyView or the candidate session, and main changes no file under canvas/ or residency/, so onViewportChanged and completeSentenceStands are reached as at my base. Read only, not tried in the app.

THE NOTE
Commit "docs: a note for ADR-028 on the complete sentence when the map moves", one file, +4 -0, appended with the Edit tool. note.md matched its size and hash before. The committed blob equals the old blob (that of the merge), one newline and note.md, byte for byte; old 86981 bytes, new 88711, sha256 cc8e91ed910308b0e3bb6a1be05e8b9863474dea01846e46435af8f75b876799.

CHECKS at 4d371da64, each exit code in its log
- npm run pretypecheck 0 (scan-dist findings reviewed).
- npx tsc --noEmit 0.
- vitest, the six files (four touched and the siblings) 0; 6 files, 226 tests passed.
- npm run verify:adr-index 0; 36 ADRs, index matches.
- verify-cites --files for KNOWN-LIMITATIONS.md 0; for MANUAL-WALKTHROUGH.md 0 (1 loose advisory, not gated); for the ADR file 0.
The whole suite is CI's and was not run. No hold, no app, no npm run build, no cargo command of mine (pretypecheck's own notice step reads cargo metadata; CARGO_NET_OFFLINE was set).

SIZE by share (against 680 lines and 13 files)
Product code 22 of 45; comments 17 and 1 blank, of 40; unit tests 292 of 330; suite and its README line 194 of 235; documents 16 of 30 (limitation 2, walkthrough 10, note 4). 11 files, 542 lines.

WHERE I LEFT THE PAGE, OR WHAT DIFFERS FROM IT
- The conflict is as you described, but main also adds one line earlier in the walkthrough (near line 139). My resolution script's first run stopped, writing nothing, on a guard of my own that assumed main had only appended. I replaced that guard with one asking for exactly one Part AS in main's file and ran it again. The result is still main's whole blob plus my Part, as the proof shows.
- The command that committed the note ran past the tool's limit and went to the background. I waited for its notice, did not open its output file, then confirmed the commit by git log and ran the byte proof again (logs/prove-note.log, exit 0).
- Both messages carry a Claude-Session line, and git commit -s puts the sign-off after the Co-Authored-By line.
- The tester's two ignored files under target/fixtures/manual-walkthrough are left as they were.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
