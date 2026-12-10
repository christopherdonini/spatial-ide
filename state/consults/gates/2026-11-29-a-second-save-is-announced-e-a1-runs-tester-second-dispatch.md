*Filed by the custodian: the hand-back of the tester's second dispatch for A's E-A1 runs at T 6ccd00d011b9765504c9e088c1354f530827491f and the head 38e9209db45d9b00063b2801381554d57f330fa7, at port 5180: a stop at T, which ADV-2026-11-29-27 rules red and not as predicted (its items 1 and 2). It takes no gate-log row; A's run parts wait for the amendment of that ruling's item 5. The tester (claude-sonnet-5-5) was dispatched as logged at 2026-11-29T22:27:26Z and received at 2026-11-29T22:43:04Z (date -u). By the facts script, its records run from 2026-11-29T22:27:20Z to 2026-11-29T22:42:30Z, 29 on claude-sonnet-5-5; its calls: Bash 26, SubagentHandback 1; 13 of its calls name the main checkout only as the shell's starting folder, and 10 name only its fixture folder target/fixtures/manual-walkthrough, in the suite's --fixture as the e2e README line gives it and in the fixture's hash list, with no write there. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 8161 bytes, sha256 e241d6493616e64de1222bae0b2a9a1c724c37b0caa32c1363535e0a0d410f69. Its words are the tester's.*

---

A's E-A1 RUNS: T STOP OTHER: the run at T failed 7 checks, not the 2 predicted (E-A1's not-connected and differs checks, plus N-4, S-3 absent, S-3 reads 1 more, Problems lists the top row and the .save-notice row, each .save-notice once). Exit code 1. Fixture unchanged. head NOT RUN: the ruled stop after a T that is not RED AS PREDICTED (ADV-2026-11-26-24 item 2).

SUITE (ADV-2026-11-29-21 item 7), from D:/wt/a2save/frontends/shell, README.md line 923 form:
`CARGO_TARGET_DIR=D:/wt/a2save-target node e2e/conditions.mjs --fixture C:/dev/spatial-ide/target/fixtures/manual-walkthrough/100k-happy-path.parquet`

Disk: C: was 41554 MB at the start. That is above 41260, so no low-disk warning.

BEFORE STATE (ea-08-before.txt):
- HEAD was 38e9209db45d9b00063b2801381554d57f330fa7. origin/cut/a-second-save-is-announced was the same hash. The porcelain was empty.
- df -m: C: 41554 free, D: 47163 free.
- No spatial-ide-shell.exe ran, and nothing listened on 5180 or 9223.
- Fixture: 27 files. 100k-happy-path.parquet is 29933646 bytes, sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49. Name, size and sha256 for all files are in ea-09-fixture-before.txt.
- e2e/out held app.log (0 bytes) and tauri.e2e.conf.json (305 bytes).
- Newest three session logs: session-1795990508.log, session-1795986669.log, session-1795985796.log.
- 80 `spatial-` folders in the temp folder, listed in ea-10-temp-before.txt.

HEAD: after the detach it was 6ccd00d011b9765504c9e088c1354f530827491f. After the return it was 38e9209db45d9b00063b2801381554d57f330fa7, on branch cut/a-second-save-is-announced, porcelain empty.

BUILDS at T (each in its own shared hold):
- `npm --prefix renderer/bundle-viewer run build` (ea-11-build-viewer-T.log): exit 0. Its last line reads "scan-dist: reviewed row app.js local-filesystem-path 7291: not found". The build still ended 0.
- `npm --prefix frontends/shell run build` (ea-12-build-shell-T.log): exit 0.
- viewer-asset-hashes.json and src/generated/NOTICE.txt both exist. The porcelain after the builds listed only those two generated files; I did not check whether they are git-ignored.
- I did not re-run the builds at the head, because the head run did not happen.

WARM START: none ran. T's build was already warm, so the suite launched the app directly.

RUN AT T:
- Hold: `hold shared -Project SpatialIDE -What "A E-A1 runs: conditions.mjs at T" -Minutes 30 -MaxWaitMinutes 50`. The hold was granted without a printed wait. The viewer build's hold had printed MACHINE_WAITING lines naming a holder, pid 46776.
- Command: the suite line above, output to ea-13-conditions-T.log. This is the log's own content, with "suite rc=1" appended by my command.
- Exit code: 1.
- Suite log lines, verbatim and masked (<user>, <temp>):
```
conditions: the copy <temp>\spatial-conditions-It9LYC\conditions-100k.parquet of C:/dev/spatial-ide/target/fixtures/manual-walkthrough/100k-happy-path.parquet, sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49; LOCALAPPDATA=<temp>\spatial-conditions-It9LYC
PASS  the strip's top is a .save-notice  ::  the strip's first element has the classes "canvas-refusal save-notice"
PASS  the top carries the alert role  ::  role "alert"
FAIL  the save notices hold SAVED_NOTICE once, and only it (N-4: exactly one notice)  ::  ["The project was saved.","The session history holds no saved-here mark for this save."]
FAIL  S-3 is absent  ::  the strip's button reads "1 more in Problems"
FAIL  E-A1: the held save line is no longer connected, and the strip's top .save-notice carries the alert role  ::  the held element connected: true; the top's role "alert"
FAIL  E-A1: the second save's line differs from the first save's  ::  first "The project was saved."; second "The project was saved."
PASS  E-A1: no .condition-occurrences stands  ::  0 stand
PASS  the top is session ended, with the alert role through the owner's block  ::  the strip's first element has the classes "canvas-session-ended"
FAIL  S-3 reads 1 more in Problems  ::  the button reads "2 more in Problems"
PASS  no viewport-refusal and no stream-terminal condition (H7)  ::  .admission-refusal-code 0, refusals that are not notices 0
PASS  S-3 opened Problems  ::  the Problems tab is selected
FAIL  Problems lists the top row and the .save-notice row  ::  [{"top":true,"text":"Shown above in the attention strip.","owner":false,"saveNotices":0},{"top":false,"text":"The project was saved.","owner":false,"saveNotices":1},{"top":false,"text":"The session history holds no saved-here mark for this save.","owner":false,"saveNotices":1}]
PASS  .canvas-session-ended is once in the DOM  ::  1
FAIL  each .save-notice is once in the DOM  ::  ["The project was saved.","The session history holds no saved-here mark for this save."]
PASS  a reopen empties Problems: S-4 shows, and the strip is hidden  ::  rows 0, the strip shown false, ended 0, save notices 0
the copy's sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49 (unchanged)
the scratch store, with the session log, is kept: <temp>\spatial-conditions-It9LYC

==== 8/15 PASS ====
FAILED: the save notices hold SAVED_NOTICE once, and only it (N-4: exactly one notice); S-3 is absent; E-A1: the held save line is no longer connected, and the strip's top .save-notice carries the alert role; E-A1: the second save's line differs from the first save's; S-3 reads 1 more in Problems; Problems lists the top row and the .save-notice row; each .save-notice is once in the DOM
```
- Verdict: STOP OTHER. Both predicted E-A1 failures occurred, but five more checks failed. In the log, a second save notice stands beside "The project was saved.": "The session history holds no saved-here mark for this save."
- The fixture's sha256 is unchanged. The suite's copy reads fd0c74ab… before and after.
- The run at T made no stop at the attach wait.

SESSION LOG: session-1795992006.log is the only new one in the app's log folder. It is copied to ea-15-session-session-1795992006.log and has 119 lines. Its one warn/error line, verbatim:
`1795992076172 warn tile-session-ended-source-changed: engine.source_changed: [P6 placeholder] the advisory source watcher ended this dataset's session (observed-change)`

e2e/out after the run: app.log (0 bytes) and tauri.e2e.conf.json (305 bytes). Both are copied as ea-14-out-app.log and ea-14-out-tauri.e2e.conf.json.

DF:
- Before the run: C: 41566, D: 47163.
- After: C: 41533, D: 47001.
- At the end: C: 41525, D: 47001.

STOPPED PROCESSES: none. After the run no spatial-ide-shell.exe ran and nothing listened on 5180 or 9223, so I did not wait the 3 minutes.

STEP 9, partial because the piece stopped:
- Fixture before and after (ea-09, ea-16): the diff is empty.
- HEAD and porcelain: see the HEAD line above.
- Temp folders made after step 1:
  - `<temp>/spatial-conditions-It9LYC`, 29 MB. It holds conditions-100k.parquet, npm-cache and spatial-ide.
  - `<temp>/spatial-conditions-save-1795992015131`, 4 KB.
- Because the end was not as predicted, I removed nothing. Both folders remain for the advisor.
- `spatial-conditions-BDVwT1`, left over from the first dispatch, is untouched.

DEPARTURES AND OBSERVATIONS:
- My hold line was followed by `; echo "suite rc=$rc" >> <log>` after the suite command, so the log's last line is my own. The brief asked for one command per hold; the added echo is a departure.
- I read the logs with `cat` and `sed` after each completion notice, not the background task output files.
- The head run, the second pair of builds and any warm start were not done, per the ruled stop.

Four failure classes for the harness:
- The harness uses the product's interface: the suite launches the real debug build and reads the DOM and the session log.
- Every result claim points to a table or report that exists: all claims here point to the ea-NN files in D:/wt/a2save-logs.
- Operator-facing lines in the results describe what was measured at this commit (T, 6ccd00d0).
- Every measurement reaches its assertion: the suite reached its final summary line, with 15 checks run.

Model: Sonnet 5.5, as the definition gives. There was no override and no handoff.
