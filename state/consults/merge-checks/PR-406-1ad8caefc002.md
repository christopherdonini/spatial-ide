Merge check: PR #406 at 1ad8caefc002e5780fcece5d46af5e86a2da74c0
Verdict: MERGE

The advisor's merge check of G-ST, the status line's words C-1, C-2, W1 and W2 (PLAN node `strings-g-st-status-line-words`), written at 2026-12-12T19:39Z. Not the human's words.

Read whole by me: the form on main at 2da227f6 with its Amendments 1 to 3; both build gates' reports at 0d6e07c4 (the gate log's rows 1097 and 1098); the reviewer's narrow read at 1ad8caef (row 1100); the custodian's script output at 6906da9c and at 1ad8caef; the series report at 6046716c; the reports of the build worker, of line 448, of the main-in and of row M16. The strings table: its head and its 41 places, the long walkthrough lines cut at 250 characters. By git and by my own script: the four strings, line 448, row M16 and KNOWN-LIMITATIONS item 7 at the head. Not read: the workers' and gates' own logs and scripts; the suites' files whole.

1. **The pull request.** Opened by the custodian's account from the repository's own branch `cut/strings-g-st-status-line-words`, based on main, not a draft, merge state clean. Eleven files, 63 lines in and 62 out.

2. **The head and the gates.** Both full gates read 0d6e07c4. 6046716c changes one comment line of `residencyStatus.ts`, line 448, to the reviewer's replacement line, by ADV-2026-12-12-17, which ruled no re-gate for it; the line at the head is in that ruling once, byte for byte. 6906da9c merges main at 597d0a32 by git alone, with no conflict (ADV-2026-12-12-25). 1ad8caef changes row M16's line of the walkthrough alone (ADV-2026-12-12-27). The reviewer's narrow read is at 1ad8caef, the head.

3. **Every gate passed and every finding is closed.** Rows 1097, 1098 and 1100 are each PASS WITH NOTES.
   - The architect's F1 and the reviewer's finding 1 gave different words for line 448; ADV-2026-12-12-17 took the reviewer's line, and it is in.
   - The architect's F2: Amendment 2 names the node that SR-A3's comment means, and says it exists and is done.
   - The reviewer's finding 2, a hash written one digit short in the worker's report: recorded in Amendment 2 and in the report's filing note.
   - The architect's F3 and the reviewer's finding 3, the port run: the series report at 6046716c, open-fills-fit-view on a measure build of the held tree, 4 of 4 PASS, its record (c) reading "Showing all features in view. 30443 features loaded, including any outside the view."
   - The narrow read's finding 1, the record of the departure: Amendment 3, on main.
   - The suite was not run again at the merged head. By the script and by the narrow read, the eight paths main did not change, `residencyStatus.ts` and the suite among them, are blob for blob those of 6046716c, and `candidateArmSession.ts` differs from main's by the piece's one comment line. That carries the series report to the head (ADV-2026-12-12-25 item 5).

4. **Nothing waits for a ruling, and the ruled words are in byte for byte.** By my script at the head, in `residencyStatus.ts`:
   - W1 and W2, each taken from the human's lines in the filed block (iii) answers, stand once each, each with its U+2019 and no ASCII apostrophe;
   - C-1 and C-2, each taken from the fences of ADV-2026-12-06-08, stand once each, C-2 with its one em dash between spaces;
   - no Old of the four is left, and the file has 507 lines.
   KNOWN-LIMITATIONS at the head equals main's with item 7's Old block replaced by the form's New block and the dated note of ADV-2026-12-12-13 item 7 added after the comment's last word; nothing else differs. ADV-2026-12-06-08, -12-12-13, -14, -17, -25 and -27 are each filed with my bytes. The human's approved ADV-2026-12-06-14 sends these words in (items 4, 5 and 6); this is the strings' own piece, so the last sentence of its item 6 brings nothing to the human before this merge.

5. **The files.** The eleven of the form's §7 and no other: two shell source files, four test files, three suites, the walkthrough and KNOWN-LIMITATIONS. No dependency, lockfile, workflow, licence or mod file.

6. **The piece does what was ruled.** Strings, their tests, the three suite patterns, comments and two documents. Each gate says in so many words that every clause of the four strings and of the three declared sentences is true or declared, none untrue, and that the edits to `residencyStatus.ts` are in place.
   - **Posture** (ADV-2026-11-29-06). Each of the three reports says "changes nothing" for docs/09, for ADR-019 and ADR-020, and for the page's calls.
   - **The departure.** The form's §8 item 9 blocks on a changed word in row M16 above its dated note. The cite check refused two references in that row once the piece had re-dated the line, and ADV-2026-12-12-27 ruled their paths corrected. By my script the row at the head, with the two old paths put back and the note taken out, equals main's row. Amendment 3 records it as written after the result was seen, and the reviewer accepts it. The human can overturn that ruling; it is in the digest.
   - In the walkthrough the head differs from main in seven lines: rows K2, K3, L1, L6, M7, M15 and M16, the seven the form names.

7. **CI and main.** `gh pr checks` at the head: eight checks, all pass. The governance job at the head, run 49013622141, started by hand because its path filter does not take this branch: success. The Rust workspace and Rust fmt runs passed at 6906da9c and did not start at 1ad8caef, which differs from it by one line of a Markdown file. The branch last took main in at 597d0a32; main's three commits since are records, and none of the piece's eleven paths is among their paths. Main's four runs at its tip 2da227f6 are success.

For the record, not this piece's: row M18 writes its references by a bare file name (the narrow read's note, a lead for the docs lane); the main-in worker's count of 82 paths, which is 91; the workers' and readers' small departures from their briefs, for the daily batch.

Read again at 2026-12-12T19:39Z, before the merge: the pull request is open at 1ad8caefc002e5780fcece5d46af5e86a2da74c0, not a draft, clean, its eight checks pass; main's tip is 2da227f6821f1714b826023cd0b24500220dc723 with its four runs success; no path of the piece is among main's changes since 597d0a32; the newest filed directives are the advisor's own rulings, and none of the human's puts a hold on the piece.
