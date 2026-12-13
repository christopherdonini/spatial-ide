*The tester's report on PR 396's R6p and R6 (PLAN node `v0-2-open-path-hive-key-and-footer-column-fix`): the regression suite GREEN at 774bdb32 (exit 0), with the scratch store's listing. Its dispatch is noted at 2026-12-06T07:47:46Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T08:12:01Z (date -u, the hold note), with the harness's two-space indent removed (11960 bytes, sha256 7f6bd966b6ef068305f4148cd041a599aad2ce687dc31cc92a618a6598247d0f, as received); in this copy the operating-system user name, which stands twice in the received text, is written `<user>` (ADV-2026-11-26-07), and nothing else is changed. The agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T07:47:35.128Z to 2026-12-06T08:11:10.261Z, the model claude-sonnet-5-5 only (50 records); tool_use items Bash 48, SubagentHandback 1 as the script counts them over the records; the script lists 30 entries against the main checkout: 24 Bash calls whose working folder was the main checkout (via cwd), and 6 entries of Bash commands naming the fixtures folder `target/fixtures/manual-walkthrough`, which its brief named to be listed and hashed before and after. No call refused. It is a report, not a gate verdict.*

---

R6: regression green at 774bdb32; listing: holds the unsaved- record

Model: Sonnet 5.5 (claude-sonnet-5-5), no override, no context handoff. No usage figures at hand.
Four failure classes: the harness is the project's own `npm run e2e:regression` on the debug build, driving the real app over CDP port 9223; every claim points to a file in D:/wt-data/v02fix/r6 (listed at the end); step lines are byte-copied from r6-06-regression.log and everything else is my paraphrase; every step line is an assertion that reached its check (exit 0), NET' is INFO as predicted.
ls mtimes run one hour ahead of UTC on this machine. All times below are date -u.

STEP 1 (r6-01-before.txt, 07:47:52Z)
- HEAD 774bdb32a106841f6704a1da12cb4b8ad3e64a5f, porcelain empty.
- df: C: 49,741 MB, D: 67,049 MB (above the 48,338 floor).
- No spatial process; LISTENING count on 5180/9223 = 0; SPATIAL_IDE_AUDIT_LOG unset.
- Fixtures listed with sizes and sha256 (r6-01-fixtures-before.sha); 100k-happy-path.parquet present.
- e2e/out did not exist.
- tmp held 30 `spatial-engine-*` folders (the reviewer's runs), names and times in r6-01-before.txt.
- Scratch store did not exist; I made it and it was empty.

STEP 2, R6p (about 78 s against the 20-minute bound; each command in its own shared hold)
- viewer `npm ci`: 07:48:05 to 07:48:16, exit 0, r6-02-npmci-viewer.log.
- shell `npm ci` (T=1189): 07:48:23 to 07:48:45, exit 0, r6-03-npmci-shell.log.
- shell `npm run build` (T=1160): 07:48:52 to 07:49:23, exit 0, r6-04-build.log.
- After: HEAD unchanged, porcelain empty; viewer-asset-hashes.json 261 bytes and NOTICE.txt 3,506,979 bytes both exist.
- df: C: 49,738 MB, D: 66,805 MB. D: drop 244 MB.

STEP 3, debug build (07:49:31Z to 08:01:19Z, exit 0, r6-05-debugbuild.log)
- "Finished `dev` profile [unoptimized + debuginfo] target(s) in 11m 46s".
- D:/wt-targets/v02fix/debug/spatial-ide-shell.exe is 91,864,576 bytes.
- df: C: 49,750 MB, D: 59,798 MB. D: drop 7,007 MB.

STEP 4, R6
- Step 6 check: D:/wt-data/port-1130/PAUSE did not exist; no ACK written.
- Before launch: no spatial process, 0 LISTENING rows on 5180/9223.
- Ran the form's command in one hold, 08:01:32Z to 08:09:31Z, exit 0 (r6-06-rc.txt), 8 minutes of the 45-minute bound.
- No warm-up was needed; mount gate passed after 1589 ms. Not void.
- df after the run (taken after the app stop): C: 49,757 MB, D: 59,691 MB. D: drop 107 MB for the run, 7,114 MB from start to end of the whole report.

STEP 5, after the run
- Listing taken at 08:09:36Z with the app still running (r6-07-listing.txt), whole below.
- Process scan (r6-08-ps.ps1) matched only spatial-ide-shell.exe pid 49932, command line "D:/wt-targets/v02fix\debug\spatial-ide-shell.exe". No cmd/node/cargo/rustc matched.
- `taskkill //PID 49932 //F //T` (r6-09-kill.txt) ended the app and six children (pids 12832, 43812, 63644, 15280, 20732, 36232). I did not name those children or log their command lines.
- Afterwards: no spatial process, LISTENING count 0 on 5180/9223.
- Copies: r6-10-out.txt (e2e/out listing); r6-11-app.log (0 bytes), r6-11-regression-render-trace-1796544569397.json (9,042,265 bytes), r6-11-tauri.e2e.conf.json. There was no app.err.log.

STEP 7, after
- Fixture sha256 lists are identical (r6-12-fixtures-after.sha). The diff shows only four stderr "Is a directory" lines the before-file captured (100k-happy-path, attributes-multitype, attributes-multitype-cv, filter-zoned); those folders are checked by name only.
- HEAD 774bdb32, porcelain empty.
- Final df: C: 49,757 MB, D: 59,691 MB. Both stayed above 40,960 at every boundary.
- tmp `spatial-` folders: same 30 names and times (r6-13-tmp-after.txt).
- Nothing removed; scratch store, target and tmp left in place.

LISTING (names only, whole)
```
.
./npm-cache
./npm-cache/_logs
./npm-cache/_logs/2026-12-06T08_01_33_699Z-debug-0.log
./npm-cache/_logs/2026-12-06T08_01_35_003Z-debug-0.log
./npm-cache/_logs/2026-12-06T08_01_36_164Z-debug-0.log
./npm-cache/_logs/2026-12-06T08_01_36_213Z-debug-0.log
./npm-cache/_update-notifier-last-checked
./spatial-ide
./spatial-ide/sessions
./spatial-ide/sessions/unsaved-017314079fcff29cdd29ca40e4bdf3f2
./spatial-ide/sessions/unsaved-017314079fcff29cdd29ca40e4bdf3f2/history.jsonl
./spatial-ide/sessions/unsaved-017314079fcff29cdd29ca40e4bdf3f2/locations.json
```
Four answers:
1. sessions holds one unsaved-017314079fcff29cdd29ca40e4bdf3f2 folder with history.jsonl and locations.json.
2. None of spatial-ide\projects, \audit, \tiers stands there.
3. npm-cache is there and is the harness's.
4. No folder named dev.spatialide.shell or EBWebView stands there.
I read no file in the store, only names.

STEP LINES (verbatim) AND EXIT CODE
Exit code 0.
[A1'] PASS (5ms): title/header "Spatial IDE" present; "Open GeoParquet…" button present
[A3'] PASS (96ms): admitted; DescribeSummary contains the five expected substrings; no refusal panel appears
[A4'] PASS (5440ms): overall 26.8% non-bg; 6/9 grid cells > 5%; "Zoom to layer" present (settled=true)
[A5'/A6'] PASS (4346ms): pan settled=true, zoom settled=true; no refusal/banner either time; pixels 25.3% non-bg after
[A7'] PASS (13315ms): panned off-data (2 drag(s) of 1002px, 0.00% non-bg <= 0.5% threshold), clicked "Zoom to layer", pixels 42.5% non-bg after (settled=true)
[A8'] PASS (6347ms): 16 alternating pan/zoom gestures, no settle waits between; settled after=true; no refusal/banner; no too_many_pending_streams
[A9'] PASS (10763ms): interior-verified candidate found at zoom notch 4/15 (densest-patch bisection final fraction 100.0%); hovered a verified non-background pixel (buffer 431,396, flipY=true, css 697.5,355.5) after 1 attempt(s) -> "id 21981 @ (2604354.373, 1202780.000)"; moved to emptiest cell (#0, 35.0%) -> hover-readout gone
[K6] PASS (54124ms): (i) continuous: hovered "id 21981 @ (2604354.373, 1202780.000)" at zoom-in notch 0, one coalesced camera change ("Zoom to layer") -> refusal text verbatim ("Features here are below pick resolution — zoom in to inspect them."); (iii) re-pick: hovered id 51188, one zoom-in notch then ONE discrete zoom-out step, pointer stationary -> the same id, named re-picked by its own confirming trace since this step's mark; (iv) discriminator: 1 keyboard pan press(es), pointer stationary (0 refusal-only press(es) passed over as non-terminal) -> a different id (51188 -> 51186), confirmed re-picked; (ii) discrete: hovered "id 51197 @ (2606430.539, 1206460.000)" at zoom-in notch 0, 8 discrete zoom-out notch(es) -> 2 notch(es) showed a CONFIRMED id, every one of them with a confirming re-pick trace at its own camera; the labelled "confirming" state was sighted mid-gesture at 2/3 notch(es) that had an id standing (0 mid-gesture read(s) landed on a settle's own different id, 0 on the same id), and it never outlived a settle; (v) release edge: hovered id 51188, 1 zoom-out notch(es) to a STANDING refusal, then a real drag (button down, 67, 71 px, button up) and ONE wheel notch back in with the pointer never moved -> readout {"state":"clear","text":null,"id":null,"marker":null}, and no camera-settle re-pick line of any kind since that case's own mark.
[K7] PASS (122140ms): 15/15 discrete zoom-OUT notches from a "Zoom to layer" fit on the candidate arm (readback asserted); the page answered a fresh DOM read after every notch (no hang), no refusal/banner; render trace went quiet within its wait bound on 15/15 notches (last trace count 17535); .residency-status re-read under its own bound after the last notch and asserted verbatim = "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." (per-notch snapshot at that point: "Filling has finished for this view — some areas were not loaded; pan or zoom to load them."); .hover-readout after a real pointer move: null; "Zoom to layer" restored 48.1% non-bg pixels
[CURSOR'] PASS (273ms): hover cursor "crosshair", mid-drag cursor "grabbing"
[FIND'] PASS (21110ms): applied "id > 99900" via the real panel DOM, scan completed on its own; "Zoom to layer" fitted at zoom -2.884837648934929 (0.29% non-bg); 3 zoom-out notch(es) left 0.02% non-bg with 0 covering-truncated line(s) and session log unreachable (LOCALAPPDATA unset or no log yet) -- per-tile mint outcome not evaluated; .residency-status settled to "Showing all 99 features in view"; the second "Zoom to layer" logged the same fit (zoom -2.884837648934929) and left 0.29% non-bg
[MP'] PASS (3494ms): admitted; DescribeSummary shows the engine's multipolygon encoding and the file's declaration; no refusal or banner after the stream (settled=true)
[PT'] PASS (5166ms): admitted; DescribeSummary shows the engine's point encoding and the file's declaration; no refusal or banner after the stream (settled=true)
[LN'] PASS (5158ms): admitted; DescribeSummary shows the engine's linestring encoding and the file's declaration; no refusal or banner after the stream (settled=true)
[B2'/B3'] PASS (30ms): refused engine.crs_undeclared; message verbatim; .crs-assertion-form present; no dismiss button on the panel; no describe-summary in the Layers region
[ABSENTCRS'] PASS (5276ms): refused engine.format_default_contradicted; message verbatim; no button inside the refusal block; no describe-summary in the Layers region; .crs-assertion-form present, .identity-declaration-form absent; EPSG:2056 catalog entry picked and submitted by DOM clicks on the real form; admitted: CRS row "EPSG:2056 — caller-asserted by os-user <user> ...", CRS provenance "crs:asserted, axis:declared"; settled=true
[C2'/C3'] PASS (5169ms): (a) admitted; Identity "session-ordinal:file_row_number — by-construction-within-generation"; Session identity row equals the engine's statement; no refusal panel; INFO: .identity-declaration-form present=false (not asserted) || (b) refused engine.identity_unusable; message verbatim; .identity-declaration-form present (candidates include parcel_key); no dismiss button on the panel; no describe-summary in the Layers region
[NET'] INFO (2ms): no >=400 response observed this run (index.html declares no <link rel>, nothing to probe)

Against Amendment 1 item 8: exit 0 holds; the 17 PASS steps hold (A1', A3', A4', A5'/A6', A7', A8', A9', K6, K7, CURSOR', FIND', MP', PT', LN', B2'/B3', ABSENTCRS', C2'/C3'); NET' is INFO; FIND''s text holds §6.2's session-log note byte for byte ("session log unreachable (LOCALAPPDATA unset or no log yet) -- per-tile mint outcome not evaluated"). The "<user>" in ABSENTCRS' is the OS user name the app printed, not my text.

PROCESSES AND PAUSES
- Stopped: only spatial-ide-shell.exe pid 49932 and its tree (above). Nothing else matched the scan.
- Pauses: none (PAUSE absent, no ACK written).
- Hold logs m-01-hold.txt to m-05-hold.txt show hold, release and exit ran; I did not review them line by line.

FILES READ
- Form from main at 1417cf33c55328db6599419459f02efacc569684 via git show, copied to r6-00-form.txt: §6 (lines 275-331), §8 (344-361), Amendments 1 and 2 (394-472).
- frontends/shell/package.json (the e2e:regression script line only) and frontends/shell/e2e/README.md ("Regression suite" section), both in D:/wt/v02fix.
- My own logs and outputs in D:/wt-data/v02fix/r6.
- Fixture names, sizes and sha256 only.
- No file in the scratch store (names only), no transcript, nothing under the OS temp folder.

FILES in D:/wt-data/v02fix/r6: r6-00-form.txt; r6-01-before.txt and r6-01-fixtures-before.sha; r6-02-npmci-viewer.log, r6-03-npmci-shell.log, r6-04-build.log (each with -rc/-start files); r6-05-debugbuild.log; r6-06-regression.log (with rc/start); r6-07-listing.txt; r6-08-ps.ps1, r6-08-procs-found.txt; r6-09-kill.txt; r6-10-out.txt; r6-11-app.log, r6-11-regression-render-trace-1796544569397.json, r6-11-tauri.e2e.conf.json; r6-12-fixtures-after.sha; r6-13-tmp-after.txt; m-01 to m-05-hold.txt.

REPORT PATH: state/consults/2026-12-06-v0-2-open-path-hive-key-and-footer-column-fix-r6-regression-at-774bdb32-tester-report.md

No call was refused.
