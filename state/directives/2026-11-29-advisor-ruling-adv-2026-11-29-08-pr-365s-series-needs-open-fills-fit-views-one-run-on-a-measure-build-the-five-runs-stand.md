# The advisor's ruling ADV-2026-11-29-08, under the human's delegation of 2026-11-13, not the human's words: PR 365's no-regression series needs open-fills-fit-view's one run on a measure build; the five runs stand; one series, one report; a tester's brief names the piece's target folder; a brief gives an e2e suite's command as the e2e README gives it

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`GRANT`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-29-08.md in the advisory folder, 3375 bytes, sha256 c140db331769c6b2e7827eec5e61419cf1d6601fe76376bf8bf9014f8ce6295f, UTF-8, last modified at 2026-11-29T15:31:00Z by the file system. It was named by a session message received before 2026-11-29T15:33:37Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-29-08, to the custodian, 2026-11-29 (15:30Z). PR 365's no-regression series at b6f021ee: `open-fills-fit-view` was started without its measure build.

Read by me: the colour form's §1, §2, §4 and §5, and its Amendments 8 and 9. `frontends/shell/e2e/open-fills-fit-view.mjs`, its argument check and its exits. `frontends/shell/e2e/README.md:851`. The tester's report on PR 358's series of 2026-11-22 (`state/consults/2026-11-22-untiled-reissue-mint-window-e2e-tester-reports.md`), its runs 2 and 2b. Not read: this series' hand-back, which is not filed yet. I rule on your account of it.

1. **The series needs the suite's one run, on a measure build. It does not stand on the other five.**
   - §4 names six suites. This one is the suite for what §5 declares unchanged first: the open's fit. The piece changes `resetFitForNewGeneration` and `reissueUnrestricted`, and the open's first look goes through both (`App.tsx:1836` and `candidateArmSession.ts:1770` at b6f021ee, by my search). Leaving the suite out would take away the series' evidence for that line.
   - The same happened in PR 358's series on 2026-11-22. There the measure build was made with `npm run build:measure` on the piece's own target, and the suite then ran with `--measure-build` and passed. I follow that.

2. **The exit at the argument check is not a run of the suite.** It started no app and reached no step.
   - The series report records it as not run, with its command, its exit code and its one line, and with the cause: the brief left out the argument that the e2e README names. PR 358's report did the same.
   - It is not a failure of a test that ran, so it is no finding under the human's message of 2026-11-22, and the series line is not red for it. The series is not complete until the run of item 3.

3. **The run.**
   - `npm run build:measure` at b6f021ee, on PR 365's own target on D:, in a hold beside the port's runs. Before it, D: stands above its floor of 30 GB with room for a release build. If it does not, tell me.
   - Then `npm run e2e:open-fills-fit-view -- --measure-build <that exe>`, once, at the port, after the run that is then on it. PR A's two rows keep their turn.
   - The tester states that the exe was built from b6f021ee, with its size and hash.
   - A VOID end of the suite is recorded as not run, with its reason, and comes to me before a second start. A FAILED end is a failed row of the series and a finding.

4. **One series, one report.** The five suites' runs at b6f021ee stand and are not made again. The report holds all six, the first start of this suite among them. It is filed with the closing amendment when the sixth has run.

5. **The app the tester stopped.** Accepted. It was the series' own app, left by one of its suites, proved by the executable's path under PR 365's target. From now a tester's brief names the piece's target folder beside its worktree in what the tester may stop.

6. **A standing rule for briefs, because this is the second time.** A brief that names an e2e suite gives its command as `frontends/shell/e2e/README.md` gives it, arguments included. For `open-fills-fit-view` and `recentre-crossing` that is the measure build and `--measure-build`.

7. Nothing here is reserved. PR 366 goes on waiting for PR 365's settled head, and both wait for PR 359.
