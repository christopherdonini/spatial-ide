Merge check: PR #403 at c1ca904bc3bd7a55002f689ccbf0c37ccd0821e8
Verdict: MERGE

The piece is reload-ends-the-old-pages-opens (ADR-037): a reload of the main window ends the old page's opens. Branch cut/reload-ends-the-old-pages-opens, base main. Form: governance/forms/frontends/RELOAD-ENDS-THE-OLD-PAGES-OPENS-PREREGISTRATION.md, read on main with its Amendments 17 to 20 whole.

1. The pull request. By gh: the custodian's own, from a branch of this repository, based on main, out of draft, mergeable and clean. Its body names the head and Amendment 20.

2. The head. c1ca904b is the head that the reviewer's narrow read (gate-log row 1076) and the architect's posture check (row 1079) read. No commit follows them.

3. The gates. I read each report whole unless said.
- The form gates: the architect's attempt 1, BLOCK (row 911), closed by its narrow read, PASS WITH NOTES (row 912). The reviewer's attempt 1, BLOCK (row 915), its narrow read BLOCK on N-1 (row 916), closed by its second narrow read, PASS (row 917).
- The build gates: both read parts at 7bd3bf22 (no verdict and no row, by Amendment 4); both run parts at 5ce0525a, each PASS WITH NOTES with no finding (rows 935 and 936), the posture "changes nothing" in (a), (b) and (c).
- The reviewer's confirming read of 2026-12-06, not a gate: its leads E-1, D-1 and N-3 true, and two untrue sentences of the suite's header. ADV-2026-12-06-12 items 2 to 4 placed them, and Amendment 18's round built them.
- The reviewer's narrow read of Amendment 18's round at 4ee64b5c: HOLDS, no finding (row 1072). I read it whole earlier on 2026-12-11.
- The reviewer's narrow read of the main-in and the three commits at c1ca904b: HOLDS (row 1076), one finding, F-1, Evidence, advisory: no run showed E-1 at this head after main came in. I answered it by a run, not by a reading (ADV-2026-12-11-24): the tester ran the project suite once at c1ca904b on an app built from that head, with no mutation. All 13 steps pass, and in E-1 the reopen after the first reload and the reopen after the second are both admitted. I read that report whole. Amendment 20 records it.
- The architect's posture check at c1ca904b: PASS WITH NOTES (row 1079). Its F-1 and F-2 are words in two filed reports, closed as correction rows in Amendment 19 item 7.
- Workers' and testers' reports read whole: the main-in worker's two hand-backs; the suites that start no app at c1ca904b (8 of 9 green, clippy red only on publish.rs, as at the base); run A and the two starts at c166343b; M-E1b's entry; the round's worker. M-E1b alone at c166343b I read whole earlier on 2026-12-11. Read by their headlines only: the base run and the head series of 2026-11-29; both run parts read their logs and quote their lines.
- The gate log on main holds ten rows for the node. Each gate's last verdict is PASS or PASS WITH NOTES, and every finding is closed.

4. Rulings and wordings, by my scripts at the head.
- ADR-037 at the head has sha256 459ad46285647b105a2537ecd8d229741f980c1a411d5cababebe82a7ab58be4 over 22141 bytes. That equals the corrected draft on main from its line 5 to its end.
- ADR-020 ends with one line feed and then the note of the human's approved ADV-2026-11-26-21 item 5, byte for byte, 492 bytes, once. Their message of 2026-11-28 is filed. Nothing above the note changes: the pull request's diff of that file is six added lines.
- The session-log line's words are those of ADV-2026-11-26-23 item 2.
- ADV-2026-12-10-31's two comment pairs in commands.rs: each Old stands 0 times and each New once.
- ADV-2026-11-27-32 item 4's two caller lines: C4's diff is those two lines, each equal to the ruling's New span.
- ADV-2026-11-27-43 item 2: C2 adds `set_aside_file_id: false,` twice in page.rs's tests and nothing else.
- ADV-2026-12-11-07 item 3's line and M-E1b's run are in Amendment 19 item 4. The suite's header carries M-E1 and M-E1b.
- Nothing on the piece waits for a ruling. ADV-2026-12-11-24 is filed on main and answered by the run.

5. Files. Against main the pull request changes 9 files, 1710 insertions and 20 deletions: docs/README.md, ADR-020 (the note alone, Amendment 12), ADR-037, the e2e README, e2e/project.mjs, commands.rs, lib.rs, page.rs and e2e-test-surface.ts. All are in the form's scope with Amendment 12. No dependency, lockfile, CI, licence or mod file. No file of the sitting's strings. The size is 1730 changed lines against the declared 1250: class 8, recorded in Amendments 3, 17 and 19.

6. What was ruled. I read at the head: the Started arm of the page-load closure (the label check, then start_page_end, then return, with the Finished path after it), start_page_end, and open_project with its name step.
- Security posture. Both gates say in so many words, at this head, that docs/09, ADR-019, ADR-020 and the page's calls to the host change nothing. Those four are what item 4 of the human's approved ADV-2026-11-26-21 names, and it names no more, so the architect's stated limit (it had not read item 4 itself) leaves nothing open. The one change to ADR-020's text is the human's own note.
- The input the architect lacked on main's side: by git, main changed nothing in tauri.conf.json, capabilities/ or origin.rs between the piece's first base ca576852 and 9d4f9da6.
- Named and not fixed: the residual of Amendment 18 item 5 (N-3); the reviewer's two notes in Amendment 17 item 6; the second moment of the form's §2 item 6 (d).

7. CI and main. gh pr checks: 17 of 17 pass at the head. The branch took main in at 9d4f9da6, which is the one merge base. Main's commits since then change only paths under state/, governance/ and site/, none of the piece's.

For the closing records: the main-in reviewer used a glob in its ref folder; the main-in worker's first brief gave the merge with no sign-off, and the hook's refusal was answered by the sign-off the repository asks for; the tester of the last run listed the names in the app's own log folder and opened none.

Read again at 2026-12-11T15:36Z, before the merge. The head is still c1ca904bc3bd7a55002f689ccbf0c37ccd0821e8, ready, mergeable and clean, 17 of 17 checks pass. Main's tip is c5c5837380f12a17a5f86769090dff00dcb08a1c, and its four push runs ended with success. Main's push runs at the last merge 3c984c08 (seven) and at its closing records 3236c502 (four) ended with success, read by me. Main's commits since 9d4f9da6 change only paths under state/, governance/ and site/. No message of the human's is newer than the one of 2026-12-11, and none puts this piece on hold.
