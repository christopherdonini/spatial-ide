# The advisor's ruling ADV-2026-12-10-03, under the human's delegation of 2026-11-13, not the human's words: PR 370's operator Part, its eight open points; three ruled texts re-worded and one bullet added; item 70's fault corrected by a kernel piece after PR 370

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-03.md in the advisory folder, 7127 bytes, sha256 f100345d6057464db79be6a5118617003840a3a37180d2062b5117b71b8c2f48, UTF-8, last modified at 2026-12-10T01:02:25Z by the file system. It was named by a session message received before 2026-12-10T01:02:39Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-10-03. PR 370, the recovery offer: the operator Part's eight points (P-1 to P-8). It replaces items 3, 4 and 7 of ADV-2026-12-10-01, and changes its item 1 for item 43's sentence and for item 70. Everything else of ADV-2026-12-10-01 stands. The words below are the advisor's, not the human's.

Read by me: lead-data's draft of the Part, whole (state/drafts/2026-12-10-b2-piece-1c-step-3-recovery-offer-operator-part-draft-lead-data.md); on the branch at 5c1ad536, in the kernel's session_history.rs `Reached`, `adopt_project`, `reopened` and `write_record`, in the kernel's project module `differs` and the arm that maps `SavedHere::NoStep`; in the shell's App.tsx the end of `handleReopened` and `handleRecovered`. Not read: `clearable`; the tests K-C47 and K-C48; `handleSaveProject`; `combineClauses`. Nothing was run by anyone for the draft, and none of its expected outcomes has been observed.

**P-5: a project opened in a later run, changed, and lost to a crash before a save there**

1. It holds by the code I read: `reopened` binds the open to its project only when this run holds the project's record, so in a later run the open's first step makes a record of its own. Three ruled texts are changed for it and one bullet is added.

2. **Item 43's sentence,** in place of the one ADV-2026-11-23-39 item 3 gives. Only `for a saved project` changes:

````text
If the app crashes or is ended from outside, the file stays. The app offers it back the next time it starts or, when the session had saved a project, when that project is next opened; items 70 and <N> say when it does not. Discard removes it, and until you answer, it stays.
````

3. **The new item's bullet 1,** in place of ADV-2026-12-10-01 item 3:

````text
    - Recovering restores the filter the session applied and each style value it set. The filter comes back in the filter editor as one clause, not as the clauses it was made of, and the map view is not restored.
````

4. **The new item's bullet 2,** in place of ADV-2026-12-10-01 item 4:

````text
    - At a start, a session that never saved whose data cannot be found or read can only be discarded, and no re-link is offered. The changes of a session that had saved a project are offered when that project has been opened, on the data that open found, also when the file was chosen where it is now, as item 73 says.
````

5. **A bullet added right after bullet 2:**

````text
    - A project that was opened in a later run of the app and then changed, with no save of it in that run, counts as a session that never saved. Its changes are offered at a start, under the data file's name. Recover there opens the data file and not the project, and brings back only the changes made after the project was opened; the filter and style the project file holds do not come with them. The project file is not changed.
````

6. The new item so has ten bullets, in this order: item 3; item 4; item 5; bullet 3 as ADV-2026-12-10-01 item 5 gives it; the four of ADV-2026-11-23-39 item 5 that stand; the two of ADV-2026-12-10-01 item 6.

7. One proposed node: a project opened, changed and lost to a crash before a save is offered as that project's, with what its file holds. I grade it in the batch.

**P-4: a project saved with a filter, opened again, changed and saved**

8. It holds by the code I read: `differs` compares the filter always, a reopen records no step, and a record starts with nothing reached. The fault is on main already; PR 370 adds that the changes are later offered as not saved. It is not corrected in PR 370. It is said in item 70 and corrected by a piece of its own.

9. **Item 70** is ADV-2026-11-23-39 item 4's text with these three sentences added at the end of its paragraph, after `and makes no file of its own.` and one space:

````text
A project that was saved with a filter and is opened again in a later run shows the same line when it is changed and saved there, until a filter is applied or cleared in that run: that run's history holds no step that applied the project's filter. If the app crashes after such a save, the next open of the project offers the changes as not saved, although the project file holds them. Neither Recover nor Discard then changes the project file.
````

10. **The piece that corrects it** is proposed now: a reopened open starts from the filter its project file holds, so that the save writes its mark. It is the next kernel piece after PR 370, with a full form and both gates, built on PR 370's branch if it touches a file that branch changes (the human's message of 2026-11-23, item 5). When it merges, item 9's three sentences are removed by it.

11. AI5 keeps "apply no filter". No operator row shows the fault.

**The Part**

12. **P-1, ending the app as a crash:** the terminal command, `taskkill /F /T /IM spatial-ide-shell.exe`. Task Manager is not offered in this Part: nobody has observed what it does. The Part says that the command ends every running copy of the app, so only the one under test is open. AA3 takes the same words separately, with the sitting script's lines, not in this commit.

13. **P-2, the session store:** the human's own store is not touched. The app is started from a terminal with `LOCALAPPDATA` set to an empty folder the operator makes, as the suites do it, and the Part says so in its Before line with the exact lines to type. The draft's renaming of `sessions` is dropped, and the log line about it with it.

14. **P-3, AI6:** as recommended. The offer is read and left unanswered, the app is closed normally and started again, the offer is still there, and then Discard. If no test shows that an unanswered offer outlives a normal close, the row's table says none was found.

15. **A row added for item 5's case,** after AI6: the project of AI5 is opened in a new run, the fill colour is changed, nothing is saved, the app is ended as a crash and started. The expected outcome is what item 5 says, and the row asks what the human felt. It is not one of §9's rows; the closing amendment says that it was added by this item.

16. **P-6:** a last row reads the six strings no row shows (R-S4, R-S7, R-S8, R-S9, R-S11, R-S12), each copied from the code with a line on when the app shows it, as AF6 does. The amendment stays in the Before line and the log.

17. **P-7:** the rows keep `[P6 placeholder]` as the app shows it.

18. **P-8:** AI3 keeps (c) and (d).

19. The rest of the draft stands as drafted: the heading, the opening paragraph, the data, AI1 to AI5, and the log lines of the rows that do not change.

**The order**

20. Lead-data redrafts only what items 12 to 16 change, reading only: the Before lines, the sentence on ending the app, AI6, the two added rows and their log lines. The custodian compares every app string with the code. The whole Part then comes to me once, as one file.

21. After that, the words commit of ADV-2026-12-10-01 item 18 lands, with the texts as this ruling leaves them. The post-result amendment before it gives the fences of both rulings as they now stand and says which this ruling replaced.
