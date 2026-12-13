# The advisor's ruling ADV-2026-11-29-23, under the human's delegation of 2026-11-13, not the human's words: room on C:, four worktrees go now and more later; one measurement of the e2e temp folders

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`GRANT`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-29-23.md in the advisory folder, 4671 bytes, sha256 cdde0ddf545b8278f9e9287fcd7c76d5b2fe19831d19a727f75e7e7cac97ae4d, UTF-8, last modified at 2026-11-29T20:27:50Z by the file system. It was named by a session message received before 2026-11-29T20:28:12Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-29-23, to the custodian, 2026-11-29 (20:27Z). Room on C: after your list of the worktrees there: what goes now, what goes later, what stays, and one measurement. It is the word that ADV-2026-11-29-21 item 8 said would follow the list.

Read by me: `git worktree list` from the main checkout, at about 20:22Z; my ADV-2026-11-27-26 and ADV-2026-11-28-13; the e2e suites' `mkdtempSync` lines on main, by a search, and the two conditions suites at f1a32558. The sizes are yours. I measured nothing and looked into no folder.

1. **One correction to the list.** `C:/dev/wt/dpanic` is on `cut/opened-of-panic-frees-the-lock` at 5eebf80f. That is PR 361, merged today at 246f6952. It is a merged piece's worktree and not a held one. It goes now, whole.

2. **Held pull requests' worktrees on C: may already go without my word.** ADV-2026-11-27-26 item 3 allows it and stands: the HEAD is the pushed head, the status is clean apart from ignored output, no agent runs in it, no hold names it, a cited file that lives only there is copied to D: first, and the branch stays. A worktree that is needed again is made on D:.
   - **Now:** `relink` (PR 363), `partref` (PR 366) and `lutf8` (PR 364). Each waits for its base or for the human's word. With `dpanic` that is about 360 MB.
   - **`cbr` (PR 365):** when its series report and its closing amendment are filed. Its next step, taking main in after PR 359, is then made in a worktree on D:.
   - **`console67` (PR 359):** stays until PR 359 is merged. Then it goes as a merged piece's.

3. **`mm2b-e2e`.** ADV-2026-11-27-26 item 4 keeps it only while a run at the port is queued for it. By your messages the runs now start from each piece's own worktree. Tell me whether any queued run still names it.
   - If one does: move it to D: after that run, which needs no ruling (item 2 of the same).
   - If none does: tell me what it still holds that a record cites. I then say whether it goes.

4. **Stay, as before:** the main checkout, `u1r`, `triage-a3-obs3`, and the three small folders.
   - `sit` and `u2r` stay until you have read their state: the HEAD, the status, and whether a record, a script or a brief names them. Then tell me. `sit` was an earlier sitting's checkout, and a file of the human's that is in no commit must not be lost with it.
   - `C:/dev/spatial-ide/.claude/worktrees/verify-mutation-header-token` is in the worktree list (branch `governance/verify-mutation-header-token`, at 87c11b02) and not in yours. Say what it is and its size. Nothing is done to it.

5. **One measurement, in a hold: the scratch folders of our own e2e runs in the operating system's temp folder.**
   - Several suites make a folder there with `mkdtempSync`, named `spatial-<suite>-` and six characters, and some keep it at the end with a copy of their fixture. The two conditions suites do, and the copy of the over-ceiling fixture may be a large file. I have not looked there. This is a reading of the suites' code, and the measurement says whether it matters.
   - Report their number, their sizes in all, and the ten largest with the suite's name and the folder's date.
   - Only folders whose name begins with a prefix that a suite of this repository makes are counted, and nothing else in the temp folder is read or touched.

6. **What may go from those folders, after the measurement and without asking again:** a folder of a run that ended as predicted and whose report is filed, when no app runs from it, and after a file that a record cites and that lives only there is copied to the evidence folder on D:.
   - Stay: a folder of a run that is not reported yet; a folder of a run that ended VOID or FAILED, until the read of its finding is filed. The two of PR A's stopped rows stay until its rows have run again and are reported.

7. **From now, in every tester's brief for an e2e run:** when the run ended as predicted and the report is written, the tester copies what the report cites to the logs folder on D: and removes the scratch folders its own runs made in the temp folder. After a VOID or a FAILED end it removes nothing and names the folders in its report.

8. **Where this leaves C:.** About 360 MB now, about 360 MB more with `cbr`, about 430 MB after PR 359's merge, and up to about 730 MB from `mm2b-e2e`, besides what item 5 finds. So the project can still make room on C: by itself, and I do not go to the human for it now.
   - If C: is within 300 MB of its floor before a heavy run, tell me at once. No build goes to C:.

9. Nothing here is reserved. No exception to the machine's rules is made. For the human, in the digest: one line.
