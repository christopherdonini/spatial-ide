# PR 370 (b2-piece-1c-step-3-recovery-offer): the e2e series at b6681e74, its third part, the tester's report (STOP after suite 15)

*Filed by the custodian. The report of the tester (Sonnet), the third part of PR 370's e2e series at b6681e74, by the advisor's ruling ADV-2026-12-12-18 item 2 (`state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-18-pr-370s-series-the-void-at-suite-14-the-briefs-a-third-start-consoles-red-a-finding.md`); by the facts script its first call was at 2026-12-12T13:00:37.065Z and its last at 2026-12-12T13:32:26.564Z, on claude-sonnet-5-5 alone, its calls Bash 38, Read 2, SubagentHandback 1; the 19 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; its 6 calls whose command names the main checkout name only its fixtures folder, which its brief let it list and hash; its 2 Read calls of the tester definition in the main checkout are a departure, which its report names; its final message names the main checkout, saying what it read. Received before 2026-12-12T13:33:28Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (11741 bytes, sha256 8265038c3f57577dc8863a2e939243ab03320bed185e840cf47aa9dce53933a8). Nothing is changed.*

*The earlier parts' reports are `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-tester-report.md` and `state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-second-part-tester-report.md`. The stop is the condition of ADV-2026-12-12-18 item 2: the debug exe changed during suite 15's own dev launch, after the measure build, with the tree at the head and the porcelain empty. It went to the advisor, and nothing more was started. Console's row is red by ADV-2026-12-12-19 item 1 (`state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-19-pr-370-consoles-row-red-it-does-not-hold-back-the-merge-request-the-fix-a-five-line-form-on-main.md`): console went red at REGRESS', at one step of the nested admission run, TEXTID-C1 (1); the cause is in the suite's step and not in the piece; the finding is the node console-nested-admission-textid-c1-save-before-camera. The report is filed as it came.*

---

STOP: step 5, after suite 15 (pan-anchor): the debug exe D:/wt-targets/recov/debug/spatial-ide-shell.exe changed during suite 15's own dev launch. Its sha256 is now d5d21b64fa2a97c8cc6532ead9e436d6a258cd0bfb551bb7b075dcab6f2c61d4. The required value is 626408bb5b0d3b588b485f42c8da2e7caca479c7f8ff444c7029a25d896b55ed. Facts: measure build exit 0; 2 of 16 suites green (14 and 15); red none; VOID none; not run 16 to 30 (project, publish, recentre-crossing, recording, refusal-contract-baseline, regression, reopen, residency-harness, second-open, selection, source-changed, source-watch-idle, style, table, recover); residency-harness exit n/a (not run); debug exe one sha256 at three reads: NO.

Model: I ran as Sonnet 5.5 (claude-sonnet-5-5), with no model override and no context handoff. Usage figures: none at hand.

Four failure classes for this harness:
- Interface: the suites' own launches, through the product's real exe.
- Result claims: each one points to a log in D:/wt-data/recov-e89-1212/t.
- Operator-facing lines: they describe what was measured at W.
- Assertions: suites 14 and 15 reached their assertions. Suite 14 printed "4/4 PASS" and suite 15 printed "16/16 PASS".

CONDITIONS
- W is b6681e744ce399ac940a127c3373c61be1d95024.
  - HEAD equals W at the start and at the end.
  - ls-remote printed W.
  - node_modules exists in frontends/shell and renderer/bundle-viewer.
- The porcelain is empty at the start, after the measure build, after suite 14, after suite 15 and at the end.
- The debug exe's reads:
  - Read 1, before the build: sha256 626408bb…55ed, size 92552192, time 2026-12-12 12:04:28 +0100. This matches the required value.
  - Read 2, after the measure build: the same sha256 and time.
  - After suite 14: the same sha256 and time.
  - After suite 15 (this is also read 3, at my end): sha256 d5d21b64fa2a97c8cc6532ead9e436d6a258cd0bfb551bb7b075dcab6f2c61d4, size 92552192 (unchanged), time 2026-12-12 14:24:45 +0100. This is a rebuild during suite 15.
- So the condition "one sha256 at three reads, no build writes the debug exe" fails. My step-5 check caught it after suite 15, as the brief says to. Paraphrase of the cause: pan-anchor starts the app through its dev launch, and that launch rebuilt the debug exe. I started no build of the debug exe myself. The suite's log has no cargo or Compiling lines, so the rebuild is inferred from the exe's time and sha256 alone. The log's first line says the store was fresh (D:\wt-data\recov-e89-1212\tmp\spatial-store-YLWE9b). Suite 14 ran the measure exe by its own launch. The suites after 15 would also launch the debug exe, so I started nothing further.
- tauri.e2e.conf.json had the same sha256 (71f983bb…3094) at the start and at the end. It was copied as t-15-out-tauri.e2e.conf.json because suite 15 rewrote it. Its content is the same.

MEASURE BUILD
- df before, in /d (file t-02-df-d-before-measure.txt): 150714 MB available, above the 30,720 floor. /c had 45481 MB.
- Command, from D:/wt/recov, in a shared hold of 60 minutes:
  `CARGO_TARGET_DIR=D:/wt-targets/recov TMP=D:/wt-data/recov-e89-1212/tmp TEMP=D:/wt-data/recov-e89-1212/tmp timeout 3600 npm --prefix frontends/shell run build:measure`
- Exit code 0. Noted start 2026-12-12T13:01:17Z; the hold waited for its turn, and the cargo run itself took 3m07s. Ended before 2026-12-12T13:17:27Z.
- The log is 2662 bytes. A grep for Downloading, Updating, Locking, added, npm install and npm ci found nothing. The last 15 lines, verbatim apart from the colour codes the build wrote:
```
dist-measure/assets/index-KaD82zpW.js          17.84 kB │ gzip:   5.42 kB
dist-measure/assets/bootstrap-C4Jhy6Es.js   4,731.66 kB │ gzip: 541.11 kB

(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rollupOptions.output.manualChunks to improve chunking: https://rollupjs.org/configuration-options/#output-manualchunks
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 7.08s
   Compiling spatial-skp v0.0.0 (D:\wt\recov\protocol\skp)
   Compiling spatial-engine v0.0.0 (D:\wt\recov\engine)
   Compiling spatial-ide-shell v0.1.0 (D:\wt\recov\frontends\shell\src-tauri)
   Compiling spatial-kernel v0.0.0 (D:\wt\recov\kernel)
    Finished `release` profile [optimized] target(s) in 3m 07s
       Built application at: D:\wt-targets\recov\release\spatial-ide-shell.exe
rc=0
```
- The measure exe is D:/wt-targets/recov/release/spatial-ide-shell.exe.
  - Before: size 73263616, sha256 7960e03fba4321b4514bedf811853b38ad2c9367794a2fb81defca2d8bdb4570, time 2026-12-01 08:38:48 +0100.
  - After: size 73250816, sha256 664bee3a351c851b9a1e5368ab88c2a6e425cca3e24b331492b53a3892711e73, time 2026-12-12 14:17:18 +0100 (13:17:18Z). That is after my noted start.
  - The same sha256 and time were read after suite 14 and at the end.
- Suites 14 and 18 ran or would run on the measure build, and all others on the debug exe, because the suites themselves require it. Suite 18 did not run. This sentence is true for suite 14, which launched the measure exe itself. It is what the brief's suite description says for the rest.

SUITES
14. `npm run e2e:open-fills-fit-view -- --measure-build D:/wt-targets/recov/release/spatial-ide-shell.exe`
- Exit 0. Start 2026-12-12T13:17:35Z, end by 13:17:58Z (the marker file was written then).
- Log: t-14-open-fills-fit-view.log. The step lines, verbatim, with long ones cut with `…`:
```
PASS  (b) settle: no viewport_query, stream-issued or batch line for 3 s within 180 s  ::  quiet after 4951 ms of waiting; 150 wire lines in all
PASS  (a) a further stream-issued line arrives after the first look's last batch, with no input  ::  first look sh_83a39a0df0a6288e8c85e67c40e9e981, last batch at line 28; 42 further stream-issued line(s), 42 viewport_query line(s) after it
PASS  (c) .residency-status reads the complete-in-view sentence  ::  .residency-status is "Showing all 30443 features in view"; pattern /^Showing all \d+ features in view$/
PASS  (d) every qualifying cell of the 8x8 grid holds a pixel unlike the ring background (tolerance 8)  ::  28 qualifying cell(s) of 64; 0 blank: none; screenshot has a pixel below alpha 255: false
  (e) 0 blank qualifying cell(s) lie wholly above the first look's rows (N > 1201280): none
  REPORT  alpha reading (decides nothing; ring B 255,255,255): qualifying cells with no pixel above alpha 0: none
  REPORT  qualifying cells: (1,0)o+ (2,0)o+ … (7,3)i+
==== 4/4 PASS ====
rc=0
```
- Another log line gave the fixture sha256 as fd0c74ab…ddb49 (100k-happy-path.parquet).
- Image written: open-fills-fit-view-efl-1797081461974.png, 107990 bytes (copied as t-14-out-…png). The app's log was copied as t-14-out-measure-app.log.

15. `node e2e/pan-anchor.mjs`
- Exit 0. Start 2026-12-12T13:22:03Z, end 2026-12-12T13:27:40Z.
- Log: t-15-pan-anchor.log. It prints 16 step lines (8 for the small window and 8 for the large). Every one is PASS, and the log ends with "==== 16/16 PASS ====" and rc=0. The lines, verbatim:
```
PASS  small: pixel-spaces-coincide  ::  client==buffer (328x552 == 328x552), ratio 1.000
PASS  small: normal-A dx=300  ::  grab-point residual 0.50 buffer px (tol 4)
PASS  small: normal-A dx=-300  ::  grab-point residual 0.50 buffer px (tol 4)
PASS  small: paint-vs-event dx=85  ::  painted 83.0 vs deck 83.0 -> 0.01 buffer px (tol 4)
PASS  small: paint-vs-event dx=-85  ::  painted -83.0 vs deck -83.0 -> -0.01 buffer px (tol 4)
PASS  small: there-and-back-net  ::  net residual 0.00 buffer px (tol 4)
PASS  small: recenter-crossing-A dx=1200  ::  grab-point residual -0.00 buffer px (tol 4)
PASS  small: recenter-crossing-A dx=-1200  ::  grab-point residual 0.00 buffer px (tol 4)
PASS  large: pixel-spaces-coincide  ::  client==buffer (788x812 == 788x812), ratio 1.000
PASS  large: normal-A dx=300  ::  grab-point residual 0.50 buffer px (tol 4)
PASS  large: normal-A dx=-300  ::  grab-point residual 0.50 buffer px (tol 4)
PASS  large: paint-vs-event dx=250  ::  painted 243.9 vs deck 244.0 -> -0.08 buffer px (tol 4)
PASS  large: paint-vs-event dx=-250  ::  painted -244.0 vs deck -244.0 -> 0.03 buffer px (tol 4)
PASS  large: there-and-back-net  ::  net residual 1.00 buffer px (tol 4)
PASS  large: recenter-crossing-A dx=1200  ::  grab-point residual -0.00 buffer px (tol 4)
PASS  large: recenter-crossing-A dx=-1200  ::  grab-point residual -0.00 buffer px (tol 4)
==== 16/16 PASS ====
```
- This suite ran on the debug exe by its own dev launch. The debug exe changed during it (see the conditions). The suite's green result therefore stands on a debug exe different from the one the brief fixed.

Suites 16 to 30 were not run.

SESSION LOGS
- Two new session logs, copied as t-14-session-session-1797081462.log and t-15-session-session-1797081893.log.
- Neither holds a line with ` warn ` or ` error ` (counted 0 in each).
- 2068 session logs existed before my first launch (list: t-01b-sessions-before.txt).

CHECKS AT THE BOUNDARIES
- Pause: D:/wt-data/port-1130/PAUSE did not exist at any pre-launch check. I created and deleted nothing there.
- The process check (name holding `spatial`, or an executable under wt-targets/recov) found 0 processes before the measure build, before suite 14 and before suite 15. Nothing listened on 5180 or 9223.
- The leftover check after 14 and after 15: file left-14.txt and left-15.txt each hold only "done". Nothing was running or listening, so I stopped nothing.
- df after suite 14: C: 45470 MB available, D: 150708. After suite 15: C: 45458, D: 150635. All above the floors.
- MAIN (the fixture folder): the sha256 list at the start equals the list in fixtures-first-part.txt (diff empty, FIXTURES-EQUAL). The list at the end equals the list at the start (diff empty, MAIN-UNCHANGED). Files: main-sha-1.txt and main-sha-2.txt.
- No fixture's sha256 changed.

PROCESSES STOPPED: none.

FILES READ
- D:/wt-data/m5a-series2-ref/fixtures-first-part.txt, and MAIN's folder listing and file hashes.
- The logs folder listing under the app's local data.
- The suites' own logs and the files I wrote in my own folder.
- I did not read the suites' headers, the e2e README or its store section at W. The brief asked for that, and I did not do it.

DEPARTURES FROM THE BRIEF
- I opened .claude/agents/tester.md under C:\dev\spatial-ide (five lines, to confirm my model name). That folder is off limits except MAIN. Nothing else under it was read.
- I ran one `sleep 1; echo waiting` call in the background right after starting the measure build. It did nothing and ended at once. The brief says nothing runs only to let time pass.
- I did not read the suites' headers, the e2e README or its store section (named above).
- The post-launch step used my own helper scripts in D:/wt-data/recov-e89-1212 (pre.sh, post.sh, left.sh), not the exact one-liner. The leftover loop in left.sh is the brief's loop word for word, with the file name taking the suite number.
- Files in t were named as the brief says for the suites' logs, but a few helper files have other names (proc-NN.txt, start-NN.txt, end-NN.txt, sess-now-NN.txt, main-sha-N.txt, out-before.txt).
- No spatial-ide process remains. Nothing of mine is still running.

WHAT THE ADVISOR NEEDS: the debug exe was rebuilt by suite 15's own dev launch at 2026-12-12 14:24:45 +0100, so the condition that the debug exe has one sha256 can't hold for any suite that launches by dev (all but 14 and 18). Suites 16 to 30 are not run. I could not tell from the log whether the rebuild came from a stale-input check by the dev launch.

REPORT PATH: state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-third-part-tester-report.md

No call was refused.
