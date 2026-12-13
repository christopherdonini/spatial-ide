# PR 373 at e4078462: the run at P, the tester's report

*Filed by the custodian. The report of the tester (Sonnet, by its agent definition; by the facts script its first call was at 2026-12-13T21:54:49.619Z and its last at 2026-12-13T22:12:51.915Z, on claude-sonnet-5-5 alone, its calls Bash 34, SubagentHandback 1; the four calls the script lists under the main checkout by their input each name the one fixture file, which the brief allowed by cp and sha256; the rest it lists are the Bash tool's starting folder), the run at P of ADV-2026-12-13-20 item 5 step 5 (`state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-20-pr-373-its-merge-of-main-the-two-hand-changes-the-route-and-its-order-with-the-reload-keys.md`), made once at that head as ADV-2026-12-13-21 item 3 places it. Its hand-back is below as received, its two-space indent removed, with one change: one profile path in its FILES READ is masked as `<profile>`.*

---

PR 373 RUN AT P AT e4078462, TESTER: conditions green, exit 0; builds ok; warm-up up; leftovers stopped 0 after the suite (the warm-up's tree was stopped, see below); fixture unchanged yes

Model: Sonnet 5.5 (from the environment note); no override, no handoff. Token usage: none at hand.

Failure classes: product interface (the suite launches the real app via tauri dev and drives it over CDP on 9223); result claims point to files in T (D:/wt-data/a2save-runp-1213/t); operator-facing lines are copied from this run at H; the suite reached every assertion (15/15 PASS, rc=0).

BUILDS (each in its own hold; porcelain empty after each)
- npm --prefix renderer/bundle-viewer run build: exit 0, ended 21:55:06Z (the log's first line was cut off in my read, so I give only the end time). Log t-02-bv-build.log.
- npm --prefix frontends/shell run build: exit 0, 21:55:15Z to 21:55:47Z (chunk-size warnings only). Log t-03-shell-build.log.

WARM-UP (t-05-warm.log)
- Command as in the brief, with LOCALAPPDATA=D:/wt-data/a2save-runp-1213/warmstore after PREFIX. rc=0, line "WARM-UP ATTACHED launched=true", 21:56:02Z to 22:09:17Z. No Downloading, Updating or Locking line.
- Debug exe after the warm-up: sha256 0d9a2cd6fdc995b251d676204ade2fcdf49abf3567223cf28807a2e83ba93b80, size 92566016, time 2026-12-13 23:09:09 +0100.

THE RUN AT P (t-07-conditions.log)
- Command: node e2e/conditions.mjs --fixture D:/wt-data/a2save-runp-1213/fx/100k-happy-path.parquet, one start, with PREFIX. rc=0, 22:10:15Z to 22:12:00Z. The log's first lines were the date and rev-parse HEAD, which printed e407846287ca2cfd42314ed631f7d197d09ad2b5.
- Debug exe after the suite: sha256 fce29aae97eb3f1299a41d6e72d0753ac2b73d5faeddbe648994786f664f499b, size 92566016, time 2026-12-13 23:11:42 +0100. It differs from the warm-up's hash. I did not look into why; my guess, unchecked, is that the suite's own tauri dev rebuilt it.
- Step lines (verbatim; the log has no mask markers, so none were applied):
PASS  the strip's top is a .save-notice  ::  the strip's first element has the classes "canvas-refusal save-notice"
PASS  the top carries the alert role  ::  role "alert"
PASS  the save notices are exactly two: a SAVED_NOTICE line with the time in brackets as HH:MM:SS, then MARK_WITHHELD_NOTICE (Amendment 26, C-E2-1)  ::  ["The project was saved. (23:11:58)","The session history holds no saved-here mark for this save."]
PASS  S-3 reads 1 more in Problems  ::  the strip's button reads "1 more in Problems"
PASS  E-A1: the held save line is no longer connected, and the strip's top .save-notice carries the alert role  ::  the held element connected: false; the top's role "alert"
PASS  E-A1: the second save's line differs from the first save's  ::  first "The project was saved. (23:11:58)"; second "The project was saved. (23:11:59)"
PASS  E-A1: no .condition-occurrences stands  ::  0 stand
PASS  the top is session ended, with the alert role through the owner's block  ::  the strip's first element has the classes "canvas-session-ended"
PASS  S-3 reads 2 more in Problems  ::  the button reads "2 more in Problems"
PASS  no viewport-refusal and no stream-terminal condition (H7)  ::  .admission-refusal-code 0, refusals that are not notices 0
PASS  S-3 opened Problems  ::  the Problems tab is selected
PASS  Problems lists the top placeholder, then the SAVED and the WITHHELD .save-notice rows (Amendment 26, C-E2-2)  ::  [{"top":true,"text":"Shown above in the attention strip.","owner":false,"saveNotices":0},{"top":false,"text":"The project was saved. (23:11:59)","owner":false,"saveNotices":1},{"top":false,"text":"The session history holds no saved-here mark for this save.","owner":false,"saveNot   (cut at 400 characters by my cut -c1-400; full line in t-07-conditions.log; a PASS line)
PASS  .canvas-session-ended is once in the DOM  ::  1
PASS  each .save-notice is once in the DOM: exactly two, a saved line equal to step 1b's second line, then MARK_WITHHELD_NOTICE  ::  ["The project was saved. (23:11:59)","The session history holds no saved-here mark for this save."]
PASS  a reopen empties Problems: S-4 shows, and the strip is hidden  ::  rows 0, the strip shown false, ended 0, save notices 0
==== 15/15 PASS ====
- The suite's own check printed: the copy's sha256 fd0c74ab... (unchanged).

LISTINGS AND PROCESSES
- Log folder, by name, in t-04-pre.txt, t-06-loglist.txt and t-07-loglist.txt. Before the warm-up 2248 session logs. The warm-up added 1 (session-1797199757.log), leaving 2249 (t-05-post.txt). The suite added 1 (session-1797199910.log), leaving 2250.
- After the warm-up, 9223 and 5180 were listening and spatial-ide-shell.exe ran. After the suite there was no spatial-ide-shell.exe and nothing on 5180 or 9223 (t-07-post.txt).
- Disk, MB free, before then after: C: 45456 then 46188; D: 239071 then 231839.
- PAUSE did not exist before either launch, so no ACK was written. The process check was clean before each launch.

PROCESSES I STOPPED (after the warm-up only; roots had a2save in their command line and were created after 21:56Z; logs t-05-procs.txt and t-05-kill.txt)
- cmd.exe 65924 (created 22:56:02 +0100, npx tauri dev --config ...\a2save\...\tauri.e2e.conf.json), with its tree: node 2676, cmd 75884, node 18928, 81320.
- node.exe 51988 (vite from the a2save node_modules, created 22:56:05 +0100), with esbuild 56712.
- spatial-ide-shell.exe 44540 (D:/wt-targets/a2save\debug\..., created 23:09:16 +0100), with msedgewebview2 57620 and its children 80732, 73208, 51452, 61556, 80076.
- Intermediate processes also taken by the tree kills: 74472, 24560, 67636, 37708, 75516. I did not read their names or command lines; they sat between the roots and their children in the kill output.
- The second and third kill calls said 51988 and 44540 were not found, because the first kill had already taken them.
- After the suite there was nothing to stop.

FILES READ
- My own logs in T, the e2e/out files, the log folder by name, the port folder, and the fixture (only by cp and sha256).
- The tool-result file <profile>/.claude/projects/C--dev-spatial-ide/e5e9413a-53f6-4dd8-b414-c41d85a1b1d4/tool-results/b6o4fw1ao.txt was named in the output of one of my own calls. I did not open it.

DEPARTURES
- One idle `echo waiting` background call, run only to pass time (forbidden by the brief; it did nothing).
- I did not run the step 6 background loop after the suite. I checked once with tasklist and netstat instead, and both were clear.

AFTER ALL
- HEAD is e407846287ca2cfd42314ed631f7d197d09ad2b5; the porcelain is empty.
- The fixture copy and main's file both read fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49, size 29933646, equal to step 1.
- The suite wrote conditions-render-trace-1797199919763.json in e2e/out; I copied it as t-07-out-conditions-render-trace-1797199919763.json. Both launches rewrote tauri.e2e.conf.json; its copies are t-05-out-tauri.e2e.conf.json and t-07-out-tauri.e2e.conf.json. app.log is still 0 bytes with its old date. Nothing was moved or deleted in e2e/out.
- D:/wt-targets/a2save stays. The suite kept its scratch store under TMP, spatial-conditions-yNtJm6.

REPORT PATH: state/consults/gates/2026-12-13-a-second-save-is-announced-run-at-p-at-e4078462-tester-report.md

No call was refused.
