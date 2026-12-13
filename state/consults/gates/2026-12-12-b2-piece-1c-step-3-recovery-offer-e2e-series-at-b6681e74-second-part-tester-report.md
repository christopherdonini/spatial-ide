# PR 370 (b2-piece-1c-step-3-recovery-offer): the e2e series at the round's head b6681e74, its second part, the tester's report (VOID at suite 14)

*Filed by the custodian. The report of the tester (Sonnet), the second part of PR 370's e2e series at the head of the recovery form's Amendment 87 round, by the advisor's ruling ADV-2026-12-12-16; by the facts script its first call was at 2026-12-12T11:43:03.819Z and its last at 2026-12-12T12:14:41.868Z, on claude-sonnet-5-5 alone, its calls Bash 96, SubagentHandback 1; the 48 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; its 8 calls whose command names the main checkout name only its fixtures folder or a fixture in it, which its brief let it list, hash and pass to a suite. Received before 2026-12-12T12:15:34Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (12546 bytes, sha256 16cba3620e84a1f24b2e9defbc15c9dc6df0e343ef4870b44af091d2a06b3a24). Nothing is changed.*

*The first part's report is `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-tester-report.md`; the second part ran by the advisor's ruling ADV-2026-12-12-16 (`state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-16-pr-370s-e2e-series-the-void-is-the-briefs-suites-1-to-3-stand-a-second-start-from-suite-4.md`). The VOID at suite 14 is the brief's: the suite's README form gives it a `--measure-build` argument, and the brief gave none. The custodian had read each suite's source for its fixture path, as that ruling's item 4 asks, and not for its arguments; suite 18 needs the same argument. By the ruling's item 5 the VOID went to the advisor, and nothing more was started. Console's red is recorded as it ran; its cause is not traced here. The report is filed as it came.*

---

STOP: suite 14 (open-fills-fit-view) ended VOID (exit 2, printed reason, no app launched); per the stop rule nothing further was started and it goes to the advisor. 8 of 25 suites green; red console; VOID open-fills-fit-view; not run pan-anchor, project, publish, recentre-crossing, recording, refusal-contract-baseline, regression, reopen, second-open, selection, source-changed, source-watch-idle, style, table, recover (15 suites), plus residency-harness (instrument); debug exit 0; residency-harness exit not run; exe one sha256 at three reads: yes; fixture equal to 2026-12-10's: yes

Model: Sonnet 5.5 (claude-sonnet-5-5), as my definition gives. No override, no context handoff. Usage figures: none at hand.

Four failure classes for this harness:
- The harness used the interface the product exposes: the suites' own launches of the real app on 5180/9223.
- Every result claim below points to a log in D:/wt-data/recov-e88-1212/t.
- Operator-facing lines in this report describe this run at W.
- Suites ran to their assertions, except 14, which stopped at argument checking (see its entry).

THE FIRST PART AND THE CONDITIONS
- First part's report: state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-tester-report.md.
- W = b6681e744ce399ac940a127c3373c61be1d95024. rev-parse and ls-remote both print W. node_modules exists in frontends/shell and renderer/bundle-viewer.
- Porcelain is empty at every boundary (before, after the fixture, before each launch, after each suite, at the end).
- Exe D:/wt-targets/recov/debug/spatial-ide-shell.exe: sha256 626408bb5b0d3b588b485f42c8da2e7caca479c7f8ff444c7029a25d896b55ed at read 1 (before the fixture), read 2 (after the fixture) and read 3 (end). Time 2026-12-12 12:04:28 +0100 and size 92552192 at each. It was also checked before and after every suite and never changed.
- No build of the app ran. The fixture step compiled only the kernel test binary (the brief's own command).
- tauri.e2e.conf.json sha256 71f983bb5c50758ced7a233b2532ff98c426a55a9f506e933ca5d51300a73094 at read 1 and at the end.
- MAIN's top-level files: the names and sha256 equal fixtures-first-part.txt before the run, and equal again at the end (diff of the sorted lists empty).
- df: C: 45498 to 45505 MB free, D: about 157.9 GB free. Both stayed above the floors at every boundary.

THE FIXTURE (t-02-fixture.log)
- df -m /d before: 158280 MB free.
- Command: PREFIX cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures generate_the_colour_refill_fixture -- --ignored --nocapture, in a 20-minute shared hold from D:/wt/recov.
- Exit code 0 (rc=0). Start 2026-12-12T11:43:37Z, end 2026-12-12T11:44:39Z.
- No Downloading, Updating or Locking line (count 0).
- Line it printed (verbatim): `wrote D:\wt\recov\kernel\../target/fixtures/manual-walkthrough\colour-refill-300k.parquet (300000 features, 1380022 vertices, 328242802 bytes)`
- Size 328242802 bytes. sha256 2ce715fd1a9e797099bcbe252b462069a523f390fd7561a99de813818830af84.
- That sha256 equals 2ce715fd1a9e797099bcbe252b462069a523f390fd7561a99de813818830af84, the value of the series of 2026-12-10. It was unchanged at every later read, including the end.

SUITES (times are the pre-launch and post-run clock, UTC; each log is t-NN-<suite>.log in D:/wt-data/recov-e88-1212/t)

4. `node e2e/colour-refill.mjs`: exit 0, GREEN (3/3). About 11:44:50Z to 11:47:25Z. Verbatim step lines:
   - `PASS  (a) the planned box after the Colour by equals the view shown before it, within a pixel's world span  ::  largest edge difference 0 against a pixel's world span 102.42159693346004`
   - `PASS  (b) the resident feature count after the plan exceeds the first look's 10000  ::  resident 300000`
   - `PASS  (c) the not-held status still stands  ::  the .attributes-not-held element is mounted`
   - `==== 3/3 PASS ====`
   - The app exited by itself.

5. `npm run e2e:command-bar`: exit 0, GREEN. About 11:50:55Z to 11:53Z. 15 PASS lines (OPEN, E-CTRLK, E-SEARCH, E-HELP, E-BARFOCUS, E-REVEAL, E-SLASH, E-FIELD, E-AND, E-REFUSE, E-TOOLONG, E-ADV, E-PANEL, E-SEL, FIXTURES); every line is in t-05-command-bar.log, with E-AND cut at 420 characters. Two sample lines (verbatim):
   - `E-REFUSE      PASS    skp.filter_unknown_column shown by name in the bar; the cards and .filter-active unchanged; the map within 2 points (4.4% -> 4.4%)`
   - `FIXTURES      PASS    filter-zoned.parquet sha256 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46 -> 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46`
   - The log ends "This run launched the app; it stays RUNNING on CDP port 9223." Leftovers stopped (see below).

6. `npm run e2e:conditions -- --fixture <MAIN>\100k-happy-path.parquet`: exit 0, GREEN (`==== 12/12 PASS ====`). About 11:53:29Z to 11:54:02Z. The log has 12 PASS lines, all in t-06-conditions.log. Sample (verbatim): `PASS  the top is session ended, with the alert role through the owner's block  ::  the strip's first element has the classes "canvas-session-ended"`. The fixture copy's sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49 (unchanged). The app exited by itself.

7. `npm run e2e:conditions-baseline -- --fixture <MAIN>\over-ceiling-refused.parquet`: exit 0, GREEN (12/12). About 11:57:18Z to 11:58:05Z. 12 PASS lines in t-07-conditions-baseline.log. Sample (verbatim): `PASS  the Clear raised the same refusal again: S-5 reads exactly 2 raises  ::  the line reads "Raised 2 times in all. The latest:"`. The copy's sha256 b8b1bb9c437c06b5fd757b38113ab72b18a295e64730579551c0e4e8e1f4b992 (unchanged). The app exited by itself.

8. `npm run e2e:console`: exit 1, RED. About 12:01:19Z to 12:07:51Z. t-08-console.log is whole. The failing steps, verbatim:
   - `[REGRESS'] FAIL (349403ms): REGRESS': npm run e2e:admission exited 1 (64046ms). Tail:`
   - `[TEXTID-C1] FAIL (464ms): TEXTID-C1 (1): e2eSaveProjectToFolder answered "not-asked", expected "asked"`
   - Summary lines (verbatim): `REGRESS'    FAIL    REGRESS': npm run e2e:admission exited 1 (64046ms). Tail:` and `TEXTID-C1         FAIL          TEXTID-C1 (1): e2eSaveProjectToFolder answered "not-asked", expected "asked"`.
   - The nested admission run attached to the console suite's app on 9223 ("e2e:admission ... attached to the starting suite's app"). Its other steps in the tail were PASS: DUPKEY', BOTHNEEDED', CONFLICT', CANCELOPEN', NOPERSIST', OVERBOUND'.
   - Console's own step lines: HEADER', ECHO', TWOCMD', HEXLIM', REFUSAL', CLASSB', CLASSC', GROUP', COPYTRUNC', UNCLASS' and LABEL' all PASS; MEASURE' SKIP (CONSOLE_MEASURE=1 not set; the log says it is opt-in).
   - Not run twice.

9. `npm run e2e:debug` (instrument): exit 0. About 12:08:06Z to 12:08:37Z. The last lines, verbatim:
   - `Errors observed: 1`
   - `  [console] Failed to load resource: the server responded with a status of 404 (Not Found)`
   - `Full report: D:\wt\recov\frontends\shell\e2e\out\debug-session-1797077313647.json`
   - `This run launched the app; it stays RUNNING on CDP port 9223 for further interactive use.`
   - `rc=0`

10. `npm run e2e:export-view`: exit 0, GREEN. About 12:08:51Z to 12:09:36Z. Verbatim:
   - `[E-CV-OPEN] PASS (4147ms): Current view is available after the first pixels, with no pan or zoom`
   - `[E-CV] PASS (9087ms): A [2599220.13…` (cut; full in log)
   - `[E-CV-RESIZE] PASS (6983ms): F' […` (cut; full in log)
   - `[export-view] 4 PASS, 0 FAIL: E-CV-OPEN=PASS E-CV=PASS E-CV-RESIZE=PASS FIXTURES=PASS`

11. `npm run e2e:filter`: exit 0, GREEN. About 12:09:52Z to 12:10:28Z. Steps OPEN, FILTER', REFUSED' PASS. Sample (verbatim): `FILTER'   PASS    admitted; unfiltered 16.5% non-bg, filtered 4.4% non-bg (< 60% of unfiltered); filtered stream rendered, not blank (settled=true)`. The full lines are in the log.

12. `npm run e2e:filter-panel`: exit 0, GREEN. About 12:10:41Z to 12:11:41Z. The last step lines include PANELREFUSE', CLEAR' and FIND', all PASS. Sample (verbatim): `CLEAR'        PASS    unfiltered fraction restored (16.5% non-bg, >= 90% of original); .filter-refusal and .filter-active both cleared`. Full set in the log.

13. `npm run e2e:layout`: exit 0, GREEN. About 12:11:49Z to 12:13:06Z. Steps seen: E-REOPEN, FILL, BURST (recorded, not asserted), FIXTURES, all PASS. Sample (verbatim): `E-REOPEN      PASS    the second fixture replaced the canvas node (a new handle remounts it); the layout was unchanged`. Full lines in the log.

14. `npm run e2e:open-fills-fit-view`: exit 2, VOID. About 12:13:14Z to 12:13:28Z. The log, verbatim:
   - `open-fills-fit-view: needs --measure-build <path to the measure build's exe>. E-FL runs on the measure build only, launches it itself, and never attaches to a dev server.`
   - `rc=2`
   - No app was launched. The brief's command gives this suite no --measure-build argument. This is the VOID the stop rule names; I started nothing after it.

15 to 30 (pan-anchor, project, publish, recentre-crossing, recording, refusal-contract-baseline, regression, reopen, second-open, selection, source-changed, source-watch-idle, style, table, recover, and residency-harness at 23): not run, because of the stop.

Counting: "of 25 suites" taken as the brief's 30 less the two instruments and the suites 1 to 3 that stood from the first part gives 25 here as well. Green: colour-refill, command-bar, conditions, conditions-baseline, export-view, filter, filter-panel, layout (8).

SESSION LOGS (new ones, copied as t-NN-session-*)
- Lines with ` warn ` or ` error `: only one, in session-1797076427.log (suite 6): `1797076435336 warn tile-session-ended-source-changed: engine.source_changed: [P6 placeholder] the advisory source watcher ended this dataset's session (observed-change)`.
- session-1797075910 (4), -1797076272 (5), -1797076657 (7), -1797076896 (8), -1797077304 (9), -1797077348 (10), -1797077410 (11), -1797077458 (12), -1797077526 (13): no warn or error lines.

PROCESSES STOPPED (after suites 5, 8, 9, 10, 11, 12, 13; all roots created after the pre-launch time of their suite; all with command lines holding wt\recov or wt-targets/recov)
- Roots per suite: a cmd.exe with `npx tauri dev --config D:\wt\recov\frontends\shell\e2e\out\tauri.e2e.conf.json` (after suites 5 and 8, 9, 10 also its node npx, cmd.exe tauri and node tauri.js children), the node vite.js (`D:\wt\recov\frontends\shell\node_modules\.bin\\..\vite\bin\vite.js`), and spatial-ide-shell.exe (`D:/wt-targets/recov\debug\spatial-ide-shell.exe`).
- Each was stopped from its root with `taskkill /T /F`. Suites 5 and 8 pids are in kill-05.txt and kill-08.txt; the others are in kill-NN.txt and lp-NN.txt. A root with a wt\recov command line and the pids of its descendants (about 19 per suite, WebView2 and tauri tree) were stopped. For suites 11, 12 and 13 only the spatial-ide-shell.exe root was found in lp-NN.txt.
- Afterward: no spatial-ide-shell.exe and nothing listening on 5180 or 9223 at each check, and again at the end (process check clean).
- Suites 4, 6, 7 and 14 left nothing (suites 4, 6 and 7 verified by the 18-iteration loop; 14 by lp-14.txt empty).
- Departure: for suites 8 to 13 the leftover loop's "found" signal came from the processes themselves, which I found at once by Get-CimInstance with the brief's three qualifying conditions instead of waiting for the 3-minute loop. I ran the loop as written for suites 4, 6 and 7.

FILES READ (besides the named ones)
- Read: D:/wt-data/m5a-series2-ref/fixtures-first-part.txt; the port folder listing (empty, no PAUSE, no ACK); MAIN's folder (list and sha256 only); the logs folder's session names; my own folder. I did not read each suite's source, header or e2e README in this part: the custodian had read them. That is a departure.
- Session logs and e2e/out files were copied as t-NN-session-*, t-NN-out-*.
- The scratch store folders under D:/wt-data/recov-e88-1212/tmp are kept.

DEPARTURES FROM THE BRIEF
- The scripts pc.sh, pre.sh, post.sh, after.sh, al.sh, kill.sh, lp.ps1 sit in D:/wt-data/recov-e88-1212 (outside t). They only run the brief's own checks. No tracked file changed.
- The step-2 process check also matched `*wt-targets*recov*` paths and names holding `spatial`, as the brief says; it found nothing before any launch.
- Suite 13's last launch, and the others, ran with the suite's TMP set by PREFIX, as the brief says. No SPATIAL_ variable or LOCALAPPDATA of mine.

REPORT PATH: state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-second-part-tester-report.md

No call was refused.
