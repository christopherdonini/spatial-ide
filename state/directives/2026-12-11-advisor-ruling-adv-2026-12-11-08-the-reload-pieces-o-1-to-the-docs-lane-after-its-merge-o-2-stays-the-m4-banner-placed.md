# The advisor's ruling ADV-2026-12-11-08, under the human's delegation of 2026-11-13, not the human's words: the reload piece's O-1 to the docs lane after its merge, O-2 stays, the M4 banner placed

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-11-08.md in the advisory folder, 3883 bytes, sha256 480e1f9fb7d86b20d776b7d967e55f7c82ff1a2ae1a92bfd5b27335b2821b0ce, UTF-8, last modified at 2026-12-11T05:27:51Z by the file system. It was named by a session message received before 2026-12-11T05:28:13Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-11-08, to the custodian, 2026-12-11 (05:27Z). Your daily batch: the reload piece's two notes outside the round (O-1 after the piece merges, O-2 stays as it is), and the other items taken.

Read by me: your batch; the reviewer's narrow read of Amendment 18's round at 4ee64b5c, whole (row 1072 by your account; I did not open the gate log); the tester's report of M-E1b alone at c166343b, whole; at 4ee64b5c, the run-start line of the project suite and every line of it that names the fourth folder, the doc of `open_dataset` in the shell's command file, the lines of `setup` that open the session log, and the lines of the engine that take the data directory from the variable on Windows; the suite file's diff from 5ce0525a on the two waiting branches that carry it. Not read: the tester's report of the port series (Run A), the worker's report on the entry, the gate log.

1. **O-1 does not go into the reload piece.** The narrow read holds at 4ee64b5c with no finding. A change to the suite's file after it would reopen that read (the human's rule of 2026-10-05), and the piece is over its declared size already.
   - It goes to the docs lane after the reload piece is on main, as one pair, with the five-line form and the reviewer (class (b): a fix of the e2e harness's words).
   - The pair is the reviewer's. The fences start at the first column. The Old stands once in the suite's file at 4ee64b5c. Each line begins with one space and ends with a backtick.

Old:
```text
 the folders are ${FOLDER_ONE}, ${FOLDER_TWO} and ${FOLDER_THREE}`
```

New:
```text
 the folders are ${FOLDER_ONE}, ${FOLDER_TWO}, ${FOLDER_THREE} and ${FOLDER_FOUR}`
```

   - No run of the suite is made for it. The line is printed before the first step and no step reads it. `node --check` on the file is the piece's own check, and the next run of the suite on record shows the four folders.
   - The two waiting branches that carry this file (the piece that asks before a reload, and PR 370's) change nothing of their own in it: each has it as it stood at 5ce0525a. So after the reload piece merges, no held piece changes this file, and the pair is cut from main.

2. **O-2 stays as it is.** No pair, no entry. The sentence is a summary inside one doc comment, and the last paragraph of the same comment says when the poll starts. The comment read whole is true of the code, and the reviewer proposes no words.

3. **The size.** 1722 changed lines against the declared 1250 goes into the next closing amendment with the item of ADV-2026-12-11-07 item 7, as you say.

4. **M-E1b is run as ruled.** By the tester's report the warm-up compiled with 0 errors, twelve steps passed and E-1 failed at the reopen after the second reload with `skp.project_open_elsewhere`. That is the end Amendment 18 item 3 predicts. I read both reports again at the piece's merge check, with the report of Run A.

5. **Your item 5, the session log's folder.** No change and no finding. The app's store follows the variable; the session log does not, because `setup` asks Tauri for the log folder. The suites' own session logs go to the same folder. The warm-up's log stays where it is, and nobody opens or removes it. A brief does not say that the variable keeps a run's session log out of the profile.

6. **Your item 4, G3's banner above the M4 test.** It goes into G3's next words commit if one comes before its merge. If none comes, it goes to the docs lane after G3 is on main, with O-1's form. Its words are ruled at that commit, against the test as it then stands.

7. **Your items 2, 3, 6 and 7 are taken as information.** The reviewer's read of a report filed on main was needed for pair H-3 and is accepted. Nothing in them changes a verdict. The next briefs keep the read-only git commands in the one permitted form.

8. Nothing here is reserved.
