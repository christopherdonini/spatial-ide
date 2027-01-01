THE FOUR LINES OF THE SESSION LOG at e41eb8011: source-changed default PASS; reopen PASS; post PASS; regression 17 PASS, 0 FAIL; lines read hold a code and safe fields alone yes; windows lost none.

REPORT PATH: state/consults/gates/2026-12-31-four-lines-of-the-session-log-keep-their-code-suites-tester-report.md

Model observed: Sonnet 5.6 (claude-sonnet-5-6). No override known to me, no handoff. Day of all times below: 2027-01-01, UTC.

RUNS (each once, exit code; lines abridged, paths, tile keys, stamps and printed durations left out)

a. default: 01:23:15 to 01:27:19, exit 0, launched=true.
- S1 PASS scratch copy admitted. S2 PASS 573544 vertices / 30443 features resident; interior-verified pixel at notch 2; hover answers below-pick-resolution; precondition formerly occupied AND formerly hovered.
- S3 PASS junction retargeted, copies differ in mtime only.
- S4 PASS "a viewport_query followed the pan-beyond-viewport gesture (44 -> 47 in the render trace)"; pre-check line `tile-stream-mint-refused ... engine.source_changed {"detail":"{mtime}"}`.
- S5a PASS status shown, not dismissible, chip engine.source_changed. S5b PASS resident 0 vertices, 0 features. S5c PASS session-ended refusal, no id. fixture-integrity PASS.

b. reopen: 01:27:32 to 01:28:51, exit 0, launched=true.
- S1, S2, S3, S4, S5a, S5b, S5c PASS, with the same texts as a.
- R1 PASS openPath refused (engine.source, not a readable file); session-ended block and hover latch survived. R2 PASS reopened, block cleared, 573544 vertices. R3 PASS "Zoom to layer" click landed. R4 PASS "the next query's pre-check refused with {mtime}; .canvas-session-ended reproduced". fixture-integrity PASS.

c. post: 01:29:03 to 01:29:43, exit 0, launched=true.
- S1, S2 PASS. S3 INFO deferred to S4 (post route). S4 PASS a stream-issued line followed the gesture; junction repointed to b. S5a, S5b, S5c PASS.
- S5d PASS "tile-session-ended-source-changed present and no tile-stream-mint-refused since this run's own baseline ...; which kernel route ended the generation is not read by this step". fixture-integrity PASS.

d. regression: 01:29:54 to 01:35:40, exit 0.
- PASS: A1', A3', A4', A5'/A6', A7', A8', A9', K6, K7, CURSOR', FIND', MP', PT', LN', B2'/B3', ABSENTCRS', C2'/C3'. INFO: NET' (no >=400 response). No FAIL.

LINES OF THE LOG (from the suites' reports; text after the tile's key)
- a: 3 distinct lines, each `engine.source_changed {"detail":"{mtime}"}`.
- b: 6 distinct lines, each the same text.
- c: no tile-stream-mint-refused line since the baseline, so nothing to read.
Each of the 9 is a code and a JSON object whose one member is `detail`. No other word.

BUILD AND HOLDS
- Before: head e41eb8011e3a0095bf64b422b0be0ff105fd0aa3, status empty, floor exit 0; machine hash check 0 before each hold.
- Build hold: granted 01:07:32, released 01:23:05. `npm run build` exit 0; `cargo build` exit 0. Every compiler line found reads `CXX_x86_64-pc-windows-msvc = Some(clang-cl)`; no `None`.
- Runs hold: granted 01:23:14, released 01:35:57. Floor held before and after; app free before each run and at the end.

WINDOW, app.log, WHAT WAS LEFT
- The suites print no line saying the window stayed; no "closed" text in any of the four outputs. After each run port 9223 was still listening, owned by a WebView2 child of my app.
- app.log: 0 bytes after each of the four runs. Nothing can be said of panic lines from it. The log lines kept in the three source-changed reports hold no "panic"; that is not the whole log.
- After each run the launch tree was walked by parent id from that run's node process and ended with taskkill on its root. In each, the app's executable stood under my build folder. The final app-free check passed; no hold of mine stands. Processes outside those trees (for one, any helper of the build) were not searched.
- No audit file was written under audit/.
- After: same head, status empty.

HARNESS, the four failure classes
1. Interface: the running app over its debug port. The suites open files through the e2e hook, not the native dialog.
2. Claims: each points to an output or report file in D:/wt-data/log4-build-1231/suites/logs/.
3. Operator-facing lines: I wrote no results file.
4. Assertions: every listed step printed a verdict; S3 of c is INFO by design.

DEPARTURES
- I read my build hold's log once before the build's completion notice, against "the one way to wait" (the call also tried the cargo log, not yet written). It changed nothing and stopped nothing.
- My run script copied each suite's report and app.log, and ended each launch tree, right after each run. My own scripts: build.sh, runs.sh, tree.ps1 in the suites folder, and facts/lines.mjs, which read the lines from the report copies.

WHAT THIS DOES NOT SHOW
- The re-read case, the two ended sentences and a refused filter on the four lines were not run.
- Only `tile-stream-mint-refused` was read. The other three lines were not looked for.
- A report keeps lines matching source-changed or session-ended plus the log's last 40; a refused-tile line with another code earlier than that tail would not be in it.
- No kernel route is confirmed by S5d. No measurement and no speed figure. Windows only.

Refusals: No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
