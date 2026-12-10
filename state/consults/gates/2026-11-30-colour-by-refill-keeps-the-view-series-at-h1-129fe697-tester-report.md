Read: the branch cut/colour-by-refill-keeps-the-view at H1, 129fe6979ce5e0a4c3165e5a298c8ba87b4af436, in D:/wt/colour, with its target D:/wt-targets/cbr and its logs in D:/wt-data/cbr/sr-1130, read only. This is the custodian's filing note, 2026-11-30: PR 365's series at H1 at port 5180 (vitest, both builds and a measure build, and §4's six suites), the series of ADV-2026-11-30-02 item 2 at the head ADV-2026-11-30-08 item 4 names (`state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-08-pr-363-hold-for-the-humans-word-the-draft-adv-2026-11-30-07-pr-365-takes-main-in-now.md`). It takes no gate-log row. The run is from the facts script only (ADV-2026-11-26-02).

- **The run,** dispatched at 2026-11-30T06:53:39Z and received at 2026-11-30T07:29:30Z: 2026-11-30T06:53:31.662Z to 2026-11-30T07:29:17.460Z, on claude-sonnet-5-5 only; the completion notice counts 62 tool uses. Main-checkout calls: 54 with the shell's starting folder, and 6 naming the fixtures folder or a fixture in it, which the brief allows.
- **What it stands for** (ADV-2026-11-30-08 item 4): the series at H1 is the final candidate's only if, after PR 363 is merged and PR 365 takes main in once more, the narrow read of that merge finds no file outside `state/`, `governance/` and `site/` that differs between H1 and the new head. If the human does not approve PR 363 as it is, it does not stand for the final candidate.

---

SERIES GREEN

Model: I observed myself as Sonnet 5.5 (claude-sonnet-5-5), as my definition gives. No override and no context handoff. Token usage is not at hand.

Four failure classes for this harness:
- Interface: every suite ran through its own npm script, so it drove the real tauri dev or measure-build app.
- Results pointer: every claim below points to a file in D:/wt-data/cbr/sr-1130 (shown as sr-NN-...). I wrote no report file.
- Operator-facing lines: the step lines below are byte-copied from this run's logs (masked).
- Reaching the assertion: each log shows its named steps ending in PASS, so the assertions were reached.

HEAD at start and end: 129fe6979ce5e0a4c3165e5a298c8ba87b4af436. Porcelain empty before and after. I made no git write.

THE SIX SUITES (each ran once; none needed a warm-up, so no warm start was made)
1. open-fills-fit-view (measure build): GREEN, exit 0 (sr-09-open-fills-fit-view.log, .rc)
2. colour: GREEN, exit 0 (sr-10-colour.log)
3. attributes: GREEN, exit 0 (sr-11-attributes.log)
4. filter-panel: GREEN, exit 0 (sr-13-filter-panel.log)
5. reopen: GREEN, exit 0 (sr-14-reopen.log)
6. regression: GREEN, exit 0 (sr-15-regression.log)

BEFORE STATE (sr-01-before.txt)
- HEAD as above, porcelain empty.
- df -m: C: 42750 MB free, D: 48157 MB free.
- No spatial-ide-shell.exe running. Nothing listening on 5180 or 9223.
- Fixtures: 27 files hashed; the full sha256 list is in sr-01-before.txt. The ones the suites name:
  - 100k-happy-path.parquet: fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49
  - filter-zoned.parquet: 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46
  - attributes-multitype.parquet: afbd4b909a22a416f88002dcbd81edf3117a642141954724eac4cc41c459a1d2
  - attributes-multitype.oracle.json: 29e54fec6fcb583f2c23fe6767390236724d930452660d24b39590c519f03a75
- Newest three session logs before the series: session-1796020034.log, session-1796019683.log, session-1796019333.log.
- 80 `spatial-` folders were in the OS temp folder before the series (names and times in sr-01-before.txt).

BUILD STEPS
- npm ci, renderer/bundle-viewer: exit 0 (sr-02-npmci-viewer.log).
- npm ci, frontends/shell: exit 0 (sr-03-npmci-shell.log).
  - Both logs end only with the npm warn allow-scripts notices about esbuild.
- vitest (`npm test`): exit 0 (sr-04-vitest.log). Summary lines, verbatim:
  - ` Test Files  128 passed (128)`
  - `      Tests  1618 passed (1618)`
  - No failed or skipped counts printed. Duration 75.14s.
  - `npm test` runs `pretest` (`npm run build`) first. That is a shell build, and the viewer build ran inside it.
- Builds, each exit 0:
  - bundle-viewer build (sr-05-build-viewer.log).
  - shell build (sr-06-build-shell.log).
  - build:measure (sr-07-build-measure.log): `Finished release profile [optimized] target(s) in 3m 33s`.
- Files present after the builds:
  - renderer/bundle-viewer/viewer-asset-hashes.json, 261 bytes, 07:57:35.
  - frontends/shell/src/generated/NOTICE.txt, 3506979 bytes.
  - D:/wt-targets/cbr/release/spatial-ide-shell.exe, 72720384 bytes, mtime 2026-11-30 08:01:25 +0100.
- df after the builds: C: 42709 MB, D: 47880 MB.
- df before each heavy command stayed above the floors. The lowest C: was 42685 MB and the lowest D: was 46897 MB.

PER SUITE
- Holds: every hold succeeded. There were no exit-96-to-99 codes and no waits. I did not keep the hold and release lines in a file, so I have none to give.
- PAUSE: D:/wt-data/port-1130 did not exist and no PAUSE file was seen at any boundary, so there were no pauses.
- Fixtures: no suite changed a fixture. The sha256 lines the suites printed are under each suite below.
- Disk: df after each suite is in sr-NN-post-<suite>.txt. C: stayed 42685 to 42715 MB. D: went 47880, 46921, 46920, 46918, 46916, 46906 MB.
- Warn/error: none of the six session logs holds a ` warn ` or ` error ` line.

1. open-fills-fit-view. Session log session-1796022111.log, 56 lines. Verbatim, masked:
```
precondition: first stream-issued sh_ad356a49f0de36301c2ae614bac4f0b4, its batch rows 10000 (need 10000), fit view-state seen, describe.extent basis not-established-at-open, value null
  fixture sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49; fit view-state {"targetX":0,"targetY":0,"zoom":-3.692532927362801,"originX":2603460.114163697,"originY":1200019.902370003}
PASS  (b) settle: no viewport_query, stream-issued or batch line for 3 s within 180 s  ::  quiet after 5411 ms of waiting; 150 wire lines in all
PASS  (a) a further stream-issued line arrives after the first look's last batch, with no input  ::  first look sh_ad356a49f0de36301c2ae614bac4f0b4, last batch at line 28; 42 further stream-issued line(s), 42 viewport_query line(s) after it
PASS  (c) .residency-status reads the complete-in-view sentence  ::  .residency-status is "Showing all 30443 features in view"; pattern /^Showing all \d+ features in view$/
  image: D:\wt\colour\frontends\shell\e2e\out\open-fills-fit-view-efl-1796022110906.png 107990 bytes sha256 cf7fd271ad7847389f4e0dd213d2d537171467ab061d34615974bc570593f519
PASS  (d) every qualifying cell of the 8x8 grid holds a pixel unlike the ring background (tolerance 8)  ::  28 qualifying cell(s) of 64; 0 blank: none; screenshot has a pixel below alpha 255: false
  (e) 0 blank qualifying cell(s) lie wholly above the first look's rows (N > 1201280): none
==== 4/4 PASS ====
```
The suite also printed REPORT lines for the alpha reading and the qualifying cells (full text in the log).

2. colour. Session log session-1796022448.log, 831 lines. Fixture sha256 92ed800c…5112e46 printed before and after ("unchanged"). Verbatim step lines, masked; the PB-E1 and PB-E2 lines are cut for length:
```
[PB-E1] PASS (27332ms): coloured by zone through the Style tab (4 cases); legend agricultural | civic | industrial | residential | [P6 placeholder] No value | [P6 placeholder] Other; the dominant colour under each filter equals its swatch: agricultural 166,206,227,255; civic 31,120,180,255; industrial 178,223,138,255; residential 51,160,44,255; NULL 158,158,158,255
[PB-E5] PASS (29ms): the saved project.spatial holds the match on zone with 4 cases, equal to the page's style document
[PB-E2] PASS (3529ms): bundle C:\Users\<user>\AppData\Local\Temp\spatial-colour-bundle-ymrSiI\bundle; (i) the prompt names zone; (ii) the dialog shows the prompt's line; (iii) the manifest publishes zone; (iv) style.json carries the match; (v) the viewer draws the legend's colours
[PB-E3] PASS (2226ms): fill_color is the literal #4285f4; no legend; the layers lines went from 26 to 27 after the click; the dominant colour is 66,133,244,255
[PB-E4] PASS (3896ms): 9 steps; the colour by step records the match on zone (4 cases) with the dependency zone: Utf8; the One colour step after it is the literal #4285f4
```
Result: 5 PASS. The suite stopped its own app and left nothing running.

3. attributes. Final session log session-1796022517.log, 722 lines (the app kept running after the suite, so the log kept growing until I stopped the tree). Step lines, verbatim:
```
[PA-E1] PASS (20954ms): 2 oracle ids (242 at notch 0, 240 at notch 0) reached by click showed the oracle's values in declared order, a NULL zone as the marker, in 12 hovers
[PA-E3] PASS (133435ms): unfiltered clicks showed ["[P6 placeholder] NULL","residential","industrial"]; ids ["158","20","22","247","335","337"] each read the same zone again under id = N; under zone = 'residential' 3 clicks all showed residential
[attributes] fixtures hash-identical before and after: attributes-multitype.parquet afbd4b909a22, attributes-multitype.oracle.json 29e54fec6fcb, filter-zoned.parquet 92ed800ccbcc
[attributes] 2 PASS, 0 FAIL: PA-E1=PASS PA-E3=PASS
```
The log has many `[hover-barrier]` progress lines; all are in sr-11-attributes.log.

4. filter-panel. Final session log session-1796022890.log, 698 lines. Verbatim step lines:
```
[OPEN] PASS (56ms): admitted; .filter-panel now mounted (keyed on the dataset handle)
[PANEL'] PASS (9983ms): typed + Apply via the real DOM; unfiltered 16.5% non-bg, filtered 4.4% non-bg (< 60% of unfiltered)
[PANELREFUSE'] PASS (4817ms): refused skp.filter_unknown_column; message verbatim; previous filtered view still rendered (4.38% non-bg, within 2 pts of PANEL''s own fraction)
[CLEAR'] PASS (4988ms): unfiltered fraction restored (16.5% non-bg, >= 90% of original); .filter-refusal and .filter-active both cleared
[FIND'] PASS (13081ms): fresh open; applied "id > 3999900" via the real DOM; scan completed on its own (liveness/Cancel both gone, no .scan-incomplete); camera landed on the matches (0.28% non-bg, > 0.08% floor for 668 x 712, settled=true)
```
This suite prints no fixture sha256 line.

5. reopen. Session log session-1796023138.log, 1330 lines. Step lines, verbatim; R1 to R5, R7 and R8 are cut with `…`:
```
[R1] PASS (5160ms): F1 (parcels.parquet in folder P) admitted; the Save control and the first pixels are there
[R2] PASS (8683ms): two clauses (the second off), the fill colour #112233 and the camera at (2600900.3333333335, 1200900.2857142857), zoom -0.8571428571428572
[R3] PASS (29ms): saved into P through the hook; spatial://project/adc2e727d97c16a92c075ef9e549e43e; locators machine-recorded,project-relative
[R4] PASS (18ms): refused as skp.project_open_elsewhere with S9's own-window place; the run ended; the open and its two clauses are kept
[R5] PASS (5130ms): another file opened; the first handle's close_dataset row is at ok (…)
[R6] PASS (4042ms): opened; the open_project request carries answer and relink null, outcome ok (…); filter, clauses, fill colour, opacity and view equal the file's, the view bit for bit
[R7] PASS (20ms): the save answered not-asked (no picker slot used); the file's identity and workspace are unchanged
[R8] PASS (5721ms): P's handle closed (…); Q (a hand copy of P) gave S8 with its text; the same choice opened it (…); folders.json lists both folders
[R9] PASS (10627ms): … P2's data moved; S11 named moved-away.parquet; the re-link slot's file opened the project
[R10] PASS (10900ms): … refused as skp.project_target_unresolvable with the re-link choice shown; the re-link slot's file opened the project
[E-CHANGED] PASS (11076ms): … F4 (F1 with its mtime 60 s later) opened; the notice names mtime alone: …
```
Result: 11 PASS. The suite stopped its own app and removed its own temp folders.

6. regression. Session log session-1796023223.log, 9662 lines. The log has 19 PASS lines and one INFO line; the NET' line is INFO by design. Step ids and PASS durations, in run order (the full text, untruncated, is in sr-15-regression.log):
- A1' (2ms), A3' (108ms), A4' (6471ms), A5'/A6' (4287ms), A7' (15225ms), A8' (6528ms).
- A9' (11063ms), K6 (54635ms), K7 (128038ms), CURSOR' (294ms), FIND' (24069ms).
- MP' (3638ms), PT' (4802ms), LN' (4785ms), B2'/B3' (42ms), ABSENTCRS' (5027ms), C2'/C3' (5036ms).
- NET' INFO (3ms): `no >=400 response observed this run (index.html declares no <link rel>, nothing to probe)`.
- Two lines worth quoting:
  - `[K7] PASS (128038ms): 15/15 discrete zoom-OUT notches … render trace went quiet within its wait bound on 14/15 notches (last trace count 17525)`
  - `[FIND'] PASS … .residency-status settled to "Showing all 99 features in view"`

No suite failed, so I have no app.err.log or app.log tail to give. app.log was 0 bytes. Copies of every file each run wrote or changed in e2e/out are sr-NN-out-*, and the new session logs are sr-NN-session-*.

README entries versus the brief's command lines: no differences. The entries name no extra fixture argument or set-up step.

PROCESSES LEFT RUNNING
- attributes, filter-panel and regression leave their app running by design ("stays RUNNING on CDP port 9223").
- For each, I waited past 3 minutes after the suite exited, then stopped only that run's own tree with `taskkill /T /F` on its two roots: the `cmd.exe` running `npx tauri dev … wt\colour…` and the `node.exe` running `npm-cli.js run dev`. That tree held the tauri.js node, cargo, spatial-ide-shell.exe, vite, esbuild and msedgewebview2 children.
- The names, pids and command lines are in sr-11-stop.txt, sr-13-stop.txt, sr-13-left.txt, sr-15-stop.txt and sr-15-left.txt. For attributes, the pid list was shown in my tool output and is also in sr-11-stop.txt.
- At the end: no spatial-ide-shell.exe, no listener on 5180 or 9223, and no process with `wt\colour` in its command line.

STEP 10
- Fixtures: sorted sha256 diff before and after is empty (27 files). Sizes are unchanged.
- HEAD and porcelain: as above.
- Final df: C: 42685 MB, D: 46897 MB.
- Temp folders: no `spatial-` folder in the OS temp folder was new after the series. The colour and reopen suites removed their own scratch folders.
- Removed: nothing. No folder from step 1's listing is gone.
- One folder, spatial-ide-flush-refused, was modified at 07:55 during the series. It was in step 1's listing and is not mine, so I left it.

DEPARTURES
- In the measure-build hold I put `CARGO_TARGET_DIR=D:/wt-targets/cbr` on the line before `powershell.exe … hold`, as well as before the build command itself. It changed nothing.
- sr-08-copy.sh used a time marker and copied every session log touched since the previous suite, as well as new ones:
  - The sr-13-session-session-1796022517.log copy holds the later, longer attributes log.
  - The sr-14-session-session-1796022890.log copy holds the later, longer filter-panel log.
  - So the early sr-11 copy of the attributes log has 553 lines and the later copy has 722.
- No stop conditions were met. Disk floors, the port, the warm-up rule and the fixture check all held.

Files: logs, copies and scripts are all in D:/wt-data/cbr/sr-1130 (sr-01-before.txt through sr-16-*). The suite scripts are sr-08-post.sh and sr-08-copy.sh.
