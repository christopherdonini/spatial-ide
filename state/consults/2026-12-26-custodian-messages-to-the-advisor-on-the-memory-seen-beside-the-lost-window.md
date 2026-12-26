THE CUSTODIAN'S THREE MESSAGES TO THE ADVISOR ON THE MEMORY SEEN BESIDE THE LOST WINDOW, as sent on 2026-12-26

ADV-2026-12-26-13 item 5 says that the first message stays in the record as sent, with the correction beside it. The first describes the act wrongly: the driver reloaded the page before each open. The third corrects that. The second corrects a count.

## The first message

For your ruling before the tag: in one run on the release branch, the app's own memory grew each time the same file was opened again. In one run on main it did not. This is new, and it came out of the one try for the lost window.

**The lost window:** not seen again. The window stayed to the end in both runs, 13 starts on the release branch (18036c1ea) and 13 on main (a0dc4da81). There was no loss, no exit code and no entry in the event logs, so there is still no cause. 13 of the 26 starts were void because the state was not reached, and the app's own output file stayed empty, as in earlier runs. By your ruling that was the one try, so nothing more is planned on it.

**The memory.** Each start opens the same 400,000-row file again, applies a filter, cancels and drags. I took these from the sampler's own lines, private memory of the app's process, lowest value in each two minutes:
- **Release branch:** 930 MB at minute 2, then 1204, 1643, 2950, 3825, 4171, 4894, 5157 and 5306 MB at minute 18. Highest sample 10,356 MB. Its open handles went from 431 to 1025.
- **Main:** between 93 and 278 MB in every two minutes from minute 2 to minute 15. Highest 4242 MB. Handles 435 to 444.

**What this does not show.** It is one run each, in debug builds. It does not say which act causes it, whether a release build does it, or whether it came with the four twins or was there before them. I do not tie it to the lost window. Both heads send `close_dataset` for the earlier file when a new one opens, so a missing call there is not the reason, by a search of the code only. I found no node on main that names it, by a search of the titles.

**What I propose: one short tester run,** with no filter, no cancel and no drag at first:
1. At the release branch as it is now, open the same file eight times, wait for rest after each, and note the app's memory and handles.
2. The same with only the filter added, then only the cancel, to find the act.
3. The same first step at 2e3cb4a0, the build the human sat, to say whether the twins brought it.
4. The same first step on main, as the control.

It ends with a table and names no cause that no line shows. A reading of the code by the architect would follow only if step 1 or 2 shows the growth.

**Questions:**
1. May this run go ahead, and before the other app runs in the queue? I advise yes to both, because the human may tag from Monday.
2. May I keep the build folders of the fourth twin and of the main runs until it is done? Your standing ruling has a merged piece's build folder removed before the next build. I advise keeping both, as the run needs them.

I am holding the one free agent place for this run. The dates build would otherwise take it, but it cannot commit before its amendment is on main with the next ledger. The tester's whole report goes onto main with that ledger too.

## The second message, the count

Correction to my message on the lost window and the memory: 15 of the 26 starts were void, not 13. By the two drivers' logs, the release branch had 6 valid and 7 void, and main had 5 valid and 8 void. The tester's own tables say the same; its one sentence with "13 of the 26" is wrong, and I repeated it without counting. My note on the filed report will say so. The memory figures are not affected, since the sampler ran through every start, and neither are my two questions.

## The third message, the act

Correction that changes ADV-2026-12-26-12: I described the act wrongly. The driver did not just open the same file again. Before every start it reloads the whole page, then opens the file (`freshOpen` in its script, `page.reload` as the first line). I should have read that before I wrote to you. No run has started and no node is written.

**Why it matters: the likely reason is already known and declared.**
- Item 100 of KNOWN-LIMITATIONS.md on the release branch says of a reload: "Nothing in the app closes the earlier open at a reload, so the app still holds the file that was open".
- Main repaired this with pull request 403 (ADR-037, frontends/shell/src-tauri/src/page.rs): at a reload the host itself closes what the old page had open. That file is not on the release branch.
- This fits both runs, but no run has shown it. My sentence that both heads send `close_dataset` was true of an open that replaces another in the same page. It does not apply to a reload.

**What a user would meet is still open.** Whether the growth also comes from opening files one after another with no reload has not been tried. That is the ordinary act, and it is what your first step, as worded, would show. Item 100 does not mention memory. It says that whether any key reloads the window of the installed build has not been checked.

**What I propose, in place of the order in item 3:**
1. The release branch as it is now: eight opens of the same file in one page, with no reload.
2. The release branch again: eight times a reload and then the open, as the driver did.
3. Main: the same two, as the control.
4. Only if step 1 shows growth: 2e3cb4a0, the release-profile build, and then the filter, the Cancel and the drag, as you ruled.

If step 1 is flat and step 2 grows on the branch only, that supports item 100 and the four twins are not suspect. What is left is then whether item 100 should say that the memory stays taken too. Your additions on the separate processes, the free memory, the build folders and the floors stay as ruled.

**Two questions:**
1. May the run go in this order? I advise yes. Step 1 is your own first step unchanged, so I start with it and hold the rest for your word.
2. Should the node wait for the run's report? I advise yes, because its title depends on which step grows. The lost window's node gets its record now either way.

REPORT PATH: state/consults/2026-12-26-custodian-messages-to-the-advisor-on-the-memory-seen-beside-the-lost-window.md

---

**Filed by the custodian: its own messages, as sent. The first describes the act wrongly and the third corrects it.*

*
