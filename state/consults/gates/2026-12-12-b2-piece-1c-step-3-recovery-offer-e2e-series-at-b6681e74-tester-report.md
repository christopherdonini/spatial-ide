# PR 370 (b2-piece-1c-step-3-recovery-offer): the e2e series at the round's head b6681e74, its first part, the tester's report (VOID at suite 4)

*Filed by the custodian. The report of the tester (Sonnet), the first part of PR 370's e2e series at the head of the recovery form's Amendment 87 round (ADV-2026-12-12-12); by the facts script its first call was at 2026-12-12T10:58:55.491Z and its last at 2026-12-12T11:22:11.422Z, on claude-sonnet-5-5 alone, its calls Bash 82, SubagentHandback 1; the 41 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; its 8 calls whose command names the main checkout name only its fixtures folder, which its brief let it list and hash; its final message names the main checkout, saying what it read. Received before 2026-12-12T11:22:48Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (9355 bytes, sha256 f0cdd19c3e715ef7ba2faef346d2e944bd6e64336fcf81d94ef08a7c4c793950). Nothing is changed.*

*The advisor's ruling ADV-2026-12-12-16 (`state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-16-pr-370s-e2e-series-the-void-is-the-briefs-suites-1-to-3-stand-a-second-start-from-suite-4.md`) rules the VOID the brief's and not the piece's: the brief said the fixtures are read in place under the main checkout, and colour-refill reads its fixture from the worktree's own target folder. Suites 1 to 3 stand as run here, on the conditions of its item 2, which the second part's report records. The second part starts from suite 4 after the fixture is generated in the worktree (its item 3), and the two reports make one series (its item 6).*

---

STOP: suite 4 `node e2e/colour-refill.mjs` ended exit 2 with a printed reason (VOID); RECOVERY E2E SERIES AT b6681e74: 3 of 28 suites green; red none; VOID colour-refill; not run command-bar, conditions, conditions-baseline, console, export-view, filter, filter-panel, layout, open-fills-fit-view, pan-anchor, project, publish, recentre-crossing, recording, refusal-contract-baseline, regression, reopen, second-open, selection, source-changed, source-watch-idle, style, table, recover; debug exit not run; residency-harness exit not run; warm-up up

Model: Sonnet 5.5 (claude-sonnet-5-5), as my definition gives; no override; no handoff. No token figures at hand.
Four failure classes: product interface (every suite ran through its own npm run / node command, so the real app was driven the way the repo's scripts drive it); result claims (each points to a file in D:/wt-data/recov-e87-1212/t); operator-facing lines (all describe this run at b6681e74; I wrote no results file); assertions (the three green suites reached their final summary lines; colour-refill never reached setup because its fixture was missing).

CHECKS AT START: HEAD, remote branch head and W all b6681e744ce399ac940a127c3373c61be1d95024; porcelain empty; both node_modules present; overlay tauri.e2e.conf.json present, sha256 71f983bb5c50758ced7a233b2532ff98c426a55a9f506e933ca5d51300a73094 (unchanged after warm-up and at the end). Exe before warm-up: sha256 3da96b2c25b8bb7bcc0a46573041ed0ebb37af74a1d44adfc81927fcfe46bc24, 92,550,144 bytes, 2026-12-12 10:59:32 +0100. The 28 top-level fixtures matched fixtures-first-part.txt (no diff). 2052 session-*.log names existed beforehand. df at start: C: 45,528 MB free, D: 157,103 MB free. (t-01-before.txt, fix-top-before.txt, fix-allhash-before.txt, sessions-before.txt.)

BUILDS (each in its own shared hold, PREFIX written out, porcelain empty after each):
- npm --prefix renderer/bundle-viewer run build: exit 0, 10:59:39 to 10:59:45Z, t-02-build-viewer.log 473 bytes.
- npm --prefix frontends/shell run build: exit 0, 10:59:52 to 11:00:27Z, t-03-build-shell.log 2,909 bytes.
- cargo build --locked -p spatial-kernel --example verify-bundle: exit 0, 11:00:31 to 11:01:26Z, t-04-build-verify.log 190 bytes.

WARM-UP: started 11:01:33Z in a hold with LOCALAPPDATA set to the warm folder. It compiled, 0 error lines (cargo build 2m 20s). Port 9223 answered 200 at 11:04:36Z; the exe's time was 12:04:28 +0100, after my noted start. Exe sha256 went from 3da96b2c... to 626408bb5b0d3b588b485f42c8da2e7caca479c7f8ff444c7029a25d896b55ed (92,552,192 bytes); overlay sha256 unchanged. I stopped the tree I started: node.exe pid 39760, created 12:02:09 local, parent 3492, command line `npx tauri dev --config e2e/out/tauri.e2e.conf.json`; taskkill /T /F ended 17 processes (stopped-warm.txt). The warm hold ended exit 1, as expected after the kill. Warm log t-05-warm.log, 1,731 bytes; last lines, verbatim (cargo progress bars cut):
     Running `D:/wt-targets/recov\debug\spatial-ide-shell.exe`
[spatial-ide-shell] session log: <profile>\AppData\Local\dev.spatialide.shell\logs\session-1797073476.log
[spatial-ide-shell] data-plane expected origin (config mirror): http://localhost:5180
Despite LOCALAPPDATA being overridden, the app wrote its session log under the real dev.spatialide.shell\logs folder. Afterwards nothing ran and nothing listened on 5180 or 9223. The warm folder was removed and shown absent.

SUITES (each reused the warm-up's exe, sha256 626408bb... with the same time; porcelain empty after each):

1. npm run e2e:admission: exit 0 (rc=0), 11:08:25Z to 11:09:45Z, log t-06-admission.log. 14 step lines, all PASS, ASSERT' through OVERBOUND', each in that log with its full 14-row summary table. First and last, verbatim and cut at 420 characters:
 - [ASSERT'] PASS (5515ms): refused engine.crs_undeclared, form present; catalog: 2 entries (epsg-2056, epsg-3857, non-empty definitions); catalog assertion admitted; canvas 20.2% non-bg; summary "caller-asserted by os-user <user> at 2026-12-12T11:08:44Z, catalog:epsg-2056@sha256:254016888ff4, axis order ..." (provenance PREFIX-checked, not the full hash)
 - [OVERBOUND'] PASS (1656ms): pasted 66536 bytes (over the 65536-byte limit) into the real form; .crs-assertion-definition-validation named the byte counts; Submit stayed disabled; DOM unchanged over a 1500ms settle window (no click was possible) -- no request issued
 The suite left its app running. I stopped the root cmd.exe pid 61676 of the tree this suite launched.

2. npm run e2e:attributes: exit 0, 11:10:25Z to 11:12:59Z, log t-07-attributes.log. Step lines, verbatim:
 - [PA-E1] PASS (12239ms): 2 oracle ids (242 at notch 0, 240 at notch 0) reached by click showed the oracle's values in declared order, a NULL zone as the marker, in 12 hovers
 - [PA-E3] PASS (122388ms): unfiltered clicks showed ["[P6 placeholder] NULL","residential","industrial"]; ids ["158","20","22","247","335","337"] each read the same zone again under id = N; under zone = 'residential' 3 clicks all showed residential
 - [attributes] 2 PASS, 0 FAIL: PA-E1=PASS PA-E3=PASS
 The log did not announce a left-running app, but the app was left running: the leftover check found spatial-ide-shell.exe pid 58552 and listeners on 9223 and 5180. I stopped the tree rooted at the cmd.exe `npx tauri dev` pid 61676, created 11:10:32Z (stop-07.txt); nothing remained.

3. npm run e2e:colour: exit 0, 11:13:20Z to 11:14:16Z, log t-08-colour.log (24 lines). No app left. Step lines, with PB-E1 and PB-E2 cut:
 - PB-E1 PASS coloured by zone through the Style tab (4 cases); legend agricultural | civic | industrial | residential | [P6 placeholder] No value | [P6 placeholder] Other; the dominant colour under each filter equals its swatch: agricultural 166,206,227,255; civic 31,120,180,255; industrial 178,223,138,255; residential 51,160,44,255; NULL 158,158,158,255
 - PB-E5 PASS the saved project.spatial holds the match on zone with 4 cases, equal to the page's style document
 - PB-E2 PASS bundle <scratch>...\bundle; (i) the summary names zone; (ii) the section shows the summary's line; (iii) the manifest publishes zone; (iv) style.json carries the match; (v) the viewer draws the legend's colours
 - PB-E3 PASS fill_color is the literal #4285f4; no legend; the layers lines went from 26 to 27 after the click; the dominant colour is 66,133,244,255
 - PB-E4 PASS 9 steps; the colour by step records the match on zone (4 cases) with the dependency zone: Utf8; the One colour step after it is the literal #4285f4

4. node e2e/colour-refill.mjs: exit 2 = VOID, 11:17:32Z to 11:17:40Z, log t-09-colour-refill.log. No step line; no app started. Whole log, verbatim (path masked):
colour-refill: fixture missing: D:\wt\recov\target\fixtures\manual-walkthrough\colour-refill-300k.parquet
Regenerate with: cargo test --locked -p spatial-kernel --test manual_walkthrough_fixtures generate_the_colour_refill_fixture -- --ignored --nocapture
rc=2
 I did not regenerate it (the brief forbids any other cargo command) and made no second start. FINDING: this suite looks for the fixture under the worktree's own target folder, not under C:\dev\spatial-ide as the brief said, so the brief's "fixtures read in place" does not hold for this suite. The custodian should say how to supply that fixture, or whether it counts as VOID, before any rerun.

Suites 5 to 30 were not started; neither instrument ran (no debug or residency-harness exit code).

SESSION LOGS: three new ones copied, none with a line holding ` warn ` or ` error `: session-1797073721.log (admission), session-1797073840.log (attributes), session-1797074015.log (colour). The warm-up's own session-1797073476.log was not copied. Copies are in t as t-NN-session-*.

STEP 7 AND DEPARTURES: At the end HEAD is still W and the porcelain is empty. A hash of all 100 fixture files and one of the 28 top-level files each showed no diff from before (fix-diff.txt). df at the end: C: 45,516 MB free, D: 158,280 MB free; minimum seen C: 45,517 MB. No spatial process remained and nothing listened on 5180 or 9223. Processes stopped: only the two trees above (39760, 61676), each stopped with taskkill /T from its root. The npm, vite and cargo children of those roots did not carry the path text in their own command lines, but they were descendants of the root, so I took them as qualifying through the root. The process listing also showed another worktree's vitest run (gst) and unrelated tool processes; I left them alone. Files read: fixtures-first-part.txt, the fixtures folder (listing and hashes), frontends/shell/e2e/README.md (only the grep output near "The store of a launched app"), and my own folder; I did not read the suite headers (a departure). Departures: I wrote helper scripts h-pre.sh, h-post.sh, h-sum.sh, h-stop.ps1 and h-kill.ps1 in t, wrapping the pre-launch check and the post-launch leftover loop, stop and copy steps; h-post.sh ran inside the same background Bash call after the hold's release, not as a separate call; I made one 1-second foreground sleep by mistake early on; the post step of two suites took up to 3 minutes waiting out its leftover loop. No PAUSE file ever existed; the port-1130 folder was empty.

REPORT PATH: state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-e2e-series-at-b6681e74-tester-report.md

No call was refused.
