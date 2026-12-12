# The advisor's ruling ADV-2026-12-12-18, under the human's delegation of 2026-11-13, not the human's words: PR 370's series at b6681e74, its second part: the VOID at suite 14 is the brief's; a third start from suite 14 with the measure build; console's red step is a finding, with a diagnosis read and one comparison run; a series brief names each suite's fixture, arguments and build

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-12-18.md in the advisory folder, 5600 bytes, sha256 63d35b85b17a52099f81c469a9a79646eec3871c2792c1535a1df8bf60ec49ec, UTF-8, last modified at 2026-12-12T12:19:34Z by the file system. It was named by a session message received before 2026-12-12T12:19:49Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-12-18, written 2026-12-12T12:19Z. PR 370's series at b6681e74, second part: the VOID at suite 14, the third start, and console's red step.

Read by me: the custodian's message; in the main checkout, the lines of `frontends/shell/e2e/open-fills-fit-view.mjs` that take `--measure-build` and print the exit, the `build:measure` and `e2e:admission` lines of the shell's package file, the doc of the step TEXTID-C1 in `e2e/admission-remediation.mjs`, and the lines of `e2e/console.mjs` that name REGRESS' and the two suites it starts; in `App.tsx` at b6681e74, the hook `e2eSaveProjectToFolder`, the saver's `pickFolder` and `handleSaveProject`, each whole; the list of the shell's files the piece changes from f2156722, and a search of the piece's `App.tsx` difference for the save's names, which finds none; the human's message of 2026-11-22 on flaky tests, its lines on findings. Not read: the tester's two reports, the nested run's output, the app's session log, `createProjectSaver`, the kernel side of the save. I read the reports whole before the merge check.

1. **The VOID is the brief's, and partly mine.** The suite ended with exit 2 before any app started, for an argument the brief did not give. My ADV-2026-12-12-16 item 4 named only the fixture paths. It is not a failure of the piece, and a further start is not a retry of an assertion.

2. **A third start, from suite 14: yes.** The eight green suites of the second part, and debug, stand with suites 1 to 3, on the conditions of -16 item 2, with its third condition read so for this start: no build that writes the debug exe. The measure build is another exe in another folder and is allowed.
   - Free space on D: is read before the measure build and recorded. Under the floor of 30 GB no build starts.
   - The build is `npm --prefix frontends/shell run build:measure`, as the series of 2026-12-10 made it, in a shared hold. If it asks to fetch or install anything, the tester stops and it comes to me.
   - The debug exe's sha256 is read before the measure build, after it and at the end, and is 626408bb… each time. The porcelain is read after the build. If either is otherwise, the tester stops and it comes to me.
   - The measure exe's path, size and sha256 are recorded. Suites 14 and 18 run on it. The report says in a plain sentence that these two ran on the measure build and all others on the debug exe, because the suites themselves require it.
   - A VOID in this part comes to me. No fourth start before my word.

3. **Console's red is a finding, by the human's message of 2026-11-22.** It ran and it failed, so it is recorded in the ledger with the suite, the head, the failing line and the run's evidence, and it gets one investigation node. It stands in this series as red. Console is not run again at b6681e74 to see it green, and no retry, sleep, longer timeout or skip is added anywhere.
   - **Whose it is, nobody can say yet.** The piece's `App.tsx` difference does not touch the save's hook, slot or handler by name. That does not clear the piece: by the custodian's account the step passed alone at this head and failed only after console's own steps and the regression suite on the same app, and the same source passed nested at G3's head, which did not hold this piece.
   - **What settles it: the cause, named.** The reviewer makes one diagnosis read now, without a run. It reads every way the hook can answer "not-asked" at b6681e74 (`handleSaveProject` returns before the saver where the window has no drawn view or no admitted dataset for it; and whatever the saver itself does without asking for a folder), against the nested run's own output, the session log of console's app as the tester's report holds it, and the piece's whole difference from f2156722, the kernel side included. It says which of these happened and why, or says in so many words what it cannot tell and which one observation would tell it.
   - **One comparison run, as evidence only:** console once on a tree that does not hold the piece. G-ST's worktree at 6046716c serves, if the custodian finds it fit for a dev run as it stands; if not, a worktree at f2156722 as proposed. Its result is part of the finding's evidence. It is no row of PR 370's series and none of G-ST's.
   - **Then.** A cause in the piece's code: a fix by amendment, both gates on that change, and the series whole at the new head. A cause in the suite, the harness or on main: it comes to me with the read, and I rule then what console's row is in this series. Until one of the two, PR 370 does not go to its merge request.

4. **The order on the machine.** The diagnosis read is dispatched first; it needs no hold. Then the comparison run and the measure build, in the order the custodian finds best. Suites 14 to 30 and the instrument start after both, whether or not the read has answered. If by then the read has named a cause in the piece's code, the third start is not made, and the series waits for the fix.

5. **G-ST's series brief: yes as proposed**, with `build:measure` in its own target folder. The dev warm-up is dropped only where that series runs no suite that attaches to a dev app. It still waits for PR 370's series, as -17 item 5 says; the comparison run of item 3 is not that series.

6. **Standing, in place of -16 item 7:** a series brief says for each suite, from the suite's own source and the e2e README, where its fixture is read from, which arguments it requires and which build it runs on.

7. Reserved: nothing. No install, no dependency, no change to a check.
