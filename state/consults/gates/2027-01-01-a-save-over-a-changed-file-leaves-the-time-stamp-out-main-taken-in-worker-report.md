BUILT dfb06dea815f787eb0fdc17a02829989d84983db; 963 of 1,100 lines (939 added, 24 removed), 21 of 22 files. ONE RED: App.unanswered.test.tsx, 1 of 5.
REPORT PATH: state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-main-taken-in-worker-report.md

MERGE (parents fcccc3bab, b73d5386c; signed off; not published; status empty)
- One conflict, the walkthrough. A script wrote main's blob, one blank line, my Part as AU (changed: Part AS 2, AS1 4, AS2 2, AS3 2; none left). HEAD's file equals that.
- Index against git's own join of the parents differed in the walkthrough alone. Files one side changed carry its bytes: 17 mine, 260 main's.
- My own lines unchanged, same order: KNOWN-LIMITATIONS 7, e2e README 3, App.tsx 37.
- No added line of the branch says Part AS or AS1 to AS3.

THE RED (test A5, second reopen)
Expected [1, true], got [0, false]. From reading, not confirmed by a run: after round one the view holds a cleared filter and another colour, so main's question stands; the test does not answer, no reopen happens, and both lines are absent. I expect CI red too. Proposed, in frontends/shell/src/App.unanswered.test.tsx (OLD stands once; no assertion changes):
OLD
    await reopen();
    await click(".style-disclosure");
NEW
    await reopen();
    await click(".open-over-changes-go");
    await click(".style-disclosure");

READING
a. No dependence, order indifferent: in handleReopened, view.saved comes from the saved cards and applied style, unanswered from next.dataset and reopened.check. handleRecovered sets no unanswered (only handleReopened and stepQueue's send do).
b. No question. The button (answerSteps, stepQueue.enqueue) changes no view value, so holdsUnsavedChanges is false. The project file is not updated, so the line comes again at the project's next open. Same with a part unanswered. This agrees with limitation 132. I propose no change.
c. YES, from reading: the first openFile of stepUnanswered ("the copy in folder U"). E-REFUSED ends with Clear on a reopened project, so the view differs from view.saved; openPath would wait on the question and the step time out. I found no other such open. Smallest change, in e2e/reopen.mjs (OLD stands once):
OLD
  await openFile(page, consoleHandle, data, "the copy in folder U");
NEW
  expectAnswer(await hookSave(page, FOLDER_R), "not-asked", "a save of R's cleared filter");
  await openFile(page, consoleHandle, data, "the copy in folder U");
Alternative: open through openOverChanges (an import, and openFile taking an opener).
d. No. shown_text is called in publish-bundle.rs, main.rs and permission/approval.rs. My one kernel text, NOT_REPORTED in dataset_ref.rs, goes into project.spatial.
e. ADR-036 on main ends with Amendment 4: yes. docs/09 unmoved since my base: yes. SKP-V0.md: yes. (Blobs equal at 7bac2b20b, e65fe7d8d, b73d5386c.)

CHECKS at the head, each once (logs in main-in/logs)
- tsc --noEmit: 0
- vitest, one file per process, no skips: App.unanswered exit 1 (4 passed, 1 failed). Exit 0: unanswered 4, PublishPanel 58, App.openOverChanges 15, App.recover 18, App.reopenNotApplied 8, App.conditions 14, App.recording 4, App.workspace 2, savedView 14.
- verify:adr-index: 0
- verify-cites, limitations, walkthrough, ADR-036: 0, 0, 0 (walkthrough: one advised loose reference)

SIZE, the three files over their share: project_reopen.rs 282 added, 3 removed; App.unanswered.test.tsx 288 added; walkthrough 22 added.

WHERE I LEFT THE ORDER
- npm run pretypecheck NOT RUN. It runs the bundle viewer's npm run build, then generateNotice, which calls cargo metadata and cargo tree; HOLDS forbids both. Main changed nothing under renderer, the shell's scripts, package files or Cargo files since my last npm run build here, and the generated files stand; tsc and vitest ran on them.
- The commit message has a Claude-Session line above the Co-Authored-By line, as this session's attribution instruction asks.

No app, build or cargo was started. No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
