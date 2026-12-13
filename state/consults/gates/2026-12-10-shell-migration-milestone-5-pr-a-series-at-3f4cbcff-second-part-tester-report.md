# PR 372, milestone 5's PR A: the series at 3f4cbcff, the second part: publish, selection and colour-refill, each green (ADV-2026-12-10-12 item 1)

*Filed by the custodian. The report of the tester (Sonnet) on the second part of PR 372's series; by the facts script its first call was at 2026-12-10T05:59:54.886Z and its last at 2026-12-10T06:34:49.629Z, on claude-sonnet-5-5 alone, its calls Bash 54, SubagentHandback 1; the 27 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; each of its commands that names the main checkout names the folder of the shared fixtures there; its final message names the main checkout, saying what it read. Received before 2026-12-10T06:35:53Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (17429 bytes, sha256 e7dcbbb2ea04fd754b5b339dba4dd7c61dc5d00b0c877761961c9061a2dad989). Nothing is changed. This script read the three logs: none holds a failed, void or inconclusive step. The files of exit codes say 0 for selection and for colour-refill; publish has none, and its exit 0 is the tester's word beside a log whose steps passed or were skipped with a reason. The fixtures' hashes are the same before and after. The facts script counts a call more than once: the harness's own notice gives this agent 27 tool uses. The same holds for the counts in the header of the first part's report and in earlier headers.*

---

SECOND PART AT H GREEN (H = 3f4cbcff5d051a543b6e463878a1f9a8236f5103; publish, selection and colour-refill each ran once to its end with exit 0; 0 not run)

Model: I ran as Sonnet 5.5 (claude-sonnet-5-5), as my definition gives. No model override and no context handoff. Usage figures are not at hand.

Four failure classes, as they apply to this harness:
- Interface: each suite was launched through its own npm command or node command, as the README entry gives it. The fixture came from the kernel's own cargo test, and I set no SPATIAL_E2E_ or LOCALAPPDATA variable.
- Every result claim points to a log that exists: the ss-NN files in D:/wt-data/m5a-series2-1210/ss, and the first part's results.
- Every operator-facing line below describes what was measured at H. Wall-clock times are date -u.
- Every measurement test reached its assertions. Each suite printed its own PASS lines and totals.

## The three suites
1. publish: `npm run e2e:publish`, exit 0, 4 PASS and 1 SKIP. Log ss-03-publish.log.
2. selection: `npm run e2e:selection`, exit 0, 18 PASS and 0 FAIL. Log ss-04-selection.log.
3. colour-refill: `node e2e/colour-refill.mjs`, exit 0, 3/3 PASS. Log ss-06-colour-refill.log.

The exit codes come from `exit $rc` in the hold call and from the ss-NN-rc.txt files. Publish's rc was not written to a file, but its Bash call returned exit 0.

Department from the brief: none in commands. The README entries gave no fixture argument or set-up step beyond the brief's. One caveat is below under "Departures and observations".

## Steps in order
Folder abbreviation: ss = D:/wt-data/m5a-series2-1210/ss.

**Step 0 (checks).** At 06:00Z:
- HEAD is H, and the porcelain is empty.
- Sizes and times (+0100):
  - viewer-asset-hashes.json: 261 B, 2026-12-10 06:16:01.
  - NOTICE.txt: 3,506,979 B, 06:16:24.
  - spatial-ide-shell.exe: 91,878,400 B, 06:24:08.
- ss and tmp did not exist before, and I made both.

**Step 1 (before)** is in ss-01-before.txt, with ss-02-fix-before.txt, ss-02-ref-sorted.txt, ss-02-sessions-before.txt and ss-02-out-before.txt.
- HEAD is H and the porcelain is empty.
- df at 06:00Z: C: 47,776 MB free, D: 80,737 MB free.
- No process with "spatial" in its name was running, and 0 LISTENING rows on 5180 or 9223.
- The 28 fixture files have the same names, sizes and sha256 as fixtures-first-part.txt (diff empty).
- There were 2002 session logs before the run. The e2e/out listing is saved.

**Step 2 (port), before each of the three launches.** D:/wt-data/port-1130 held no PAUSE file each time, so there was no pause and no ACK. Processes were 0 and listeners were 0 each time.

**Step 3, publish.** Start 06:00:35Z (07:00:35 local). Hold file m-03-hold.txt. Store `D:\wt-data\m5a-series2-1210\tmp\spatial-store-qtxYoE` (fresh).
- df after: C: 47,772 MB free, D: 80,592 MB free.
- Ended about 06:02Z.

**Step 3, selection.** Start 06:02:49Z (07:02:49 local). Hold file m-04-hold.txt. Store `…\tmp\spatial-store-4qSbtD` (fresh).
- df before: C: 47,771, D: 80,591 MB free.
- df after, at 06:25:57Z: C: 47,736, D: 80,521 MB free.

**Step 4 (fixture).** Start about 06:26:30Z. Hold file m-05-hold.txt. The fixture was not there before.
- Command: the cargo test, `generate_the_colour_refill_fixture`.
- Exit 0, finished in 33.64 s. Log ss-05-fixture.log.
- Output line: "wrote D:\wt\m5a\kernel\../target/fixtures/manual-walkthrough\colour-refill-300k.parquet (300000 features, 1380022 vertices, 328242802 bytes)".
- Size 328,242,802 B. sha256 before the suite: 2ce715fd1a9e797099bcbe252b462069a523f390fd7561a99de813818830af84.
- sha256 after the suite is the same, and the suite printed "(unchanged)".
- df after, at 06:27:48Z: C: 47,734, D: 79,808 MB free.
- The porcelain stayed empty, since target is git-ignored.

**Step 4, colour-refill.** Start 06:27:51Z (07:27:51 local). Hold file m-06-hold.txt.
- Store: `D:\wt-data\m5a-series2-1210\tmp\spatial-colour-refill-j3rOrK` (kept, the suite's own folder).
- df after, at 06:30:33Z: C: 47,731, D: 79,751 MB free.

**Step 5 (warm-up).** None needed. No run ended at the attach wait.

**Step 6 (after each run).**
- Leftovers by suite:
  - publish: its log has the line "This run launched the app; it stays RUNNING on CDP port 9223 for further interactive use." I stopped the leftover at once (processes listed below).
  - selection: its log has no such line, so I ran the one background loop. It found the leftover immediately, and I stopped it (below). left-04.txt shows the app and the 9223 and 5180 listeners.
  - colour-refill: no such line, and the loop found nothing (left-06.txt reads "done" only).
- After each stop, no spatial-ide-shell.exe ran and nothing listened on 5180 or 9223.
- e2e/out files copied:
  - publish: ss-03-out-tauri.e2e.conf.json, ss-03-out-verify-approved-1796882526184.json, ss-03-out-verify-filtered-1796882529710.json. No app.err.log exists, and app.log is still 0 B.
  - selection: ss-04-out-selection-scratch.parquet, ss-04-out-tauri.e2e.conf.json.
  - colour-refill: ss-06-out-tauri.e2e.conf.json.
- Session logs copied (each had at least one new log, listed below).
- Nothing removed.

**Step 7 (after all).** Taken at 06:34:00Z.
- Fixtures: the sorted sha256 list matches the one before (diff empty, ss-07-fix-after.txt).
- HEAD is H and the porcelain is empty.
- df: C: 47,729 MB free, D: 79,954 MB free. Both stayed above their floors at every boundary.
- Top-level folders under tmp: node-compile-cache, spatial-colour-refill-j3rOrK, spatial-store-4qSbtD, spatial-store-qtxYoE.

## Step lines (verbatim, masked; cut at about 420 characters with …)

**publish**
- `e2e: the launched app's store is D:\wt-data\m5a-series2-1210\tmp\spatial-store-qtxYoE (fresh)`
- `[OPEN] PASS (410ms): admitted; window.__SPATIAL_E2E__.publishPrepareWithDestination now registered (dataset-scoped)`
- `[APPROVED'] PASS (2944ms): prepared+executed with attempt de489fc3806893cbc27b7dbed6e0d064; bundle verified (2000 rows, 1 partitions); 2 audit lines (intent+outcome success, approval_route shell-dialog, destination "D:/wt/m5a/target/e2e-publish-out/approved-1796882524313-478116/bundle", no credential needle); prepare-to-execute 8ms`
- `[REFUSED'] PASS (38ms): prepared with attempt 91adcf936dd2a7952bdb834814517e29, refused on the wrong phrase; no bundle directory, no .staging-* debris under D:\wt\m5a\target\e2e-publish-out\refused-1796882527256-736425; audit pair intent+outcome refused, error_kind ApprovalRefused; prepare-to-execute 4ms`
- `[EXPIRED'] SKIP: no TTL-shortening env/test knob exists for PENDING_ATTEMPT_TTL (600s, publish.rs); sleeping out the TTL for one E2E assertion is not cheap (NEXT-CUT.md P4 permits skipping with a stated reason). The property is unit-tested instead: publish.rs::tests::a_pending_attempt_past_its_ttl_is_treated_as_unknown (backdated created_at, no sleep) -- part of this piece's own required `cargo test --lib` run.`
- `[FILTERED'] PASS (3018ms): filter_scope null under whole-file with the filter on; manifest.operation.filter={"kind":"whole-file"}; bundle rows=2000 == full dataset (2000) both by the manifest's own claim and the reader's independent decode -- the filter did not leak; prepare-to-execute 5ms`
- It also printed: `publish: audit log for this run: C:\Users\<user>\AppData\Local\spatial-ide\audit\publish.jsonl`.
- No fixture sha256 lines are printed by publish.

**selection**
- `e2e: the launched app's store is D:\wt-data\m5a-series2-1210\tmp\spatial-store-4qSbtD (fresh)`
- `[E-SCENE] PASS (16389ms): camera at zoom-in notch 1; features 836, 333`
- `[E-CLICK] PASS (513ms): Navigate click inspected id 836, equal to the oracle; selection 0`
- `[E-CLICK-FAST] PASS (890ms): a click at 333 (pressed at B with no move to B first) inspected 333; the hover readout stood on 836 through the click`
- `[E-SELECT] PASS (621ms): Selected 1; alpha-255 pixels 129 -> 206`
- `[E-NODRAG] PASS (1344ms): out-and-back drag kept Selected 1; 1 pan(s) moved the box (outside 1); Selected 1`
- `[E-ZOOMSEL] PASS (1985ms): outside 1 -> 0; alpha-255 pixels 129 -> 3968 (floor 1002)`
- `[E-SEL-PAN] PASS (1133ms): Selected 1 after the pan away and after the pan back`
- `[E-SEL-FILTER] PASS (23709ms): Selected 6; hidden 4 under the filter and 0 after Clear`
- `[E-REFUSED] PASS (8458ms): refused click at CSS (624, 374): the named state shown, Selected 6 -> 6`
- `[E-GEN] PASS (17839ms): reopen: 6 dropped, a dataset was opened; source change: 1 dropped, the source file changed`
- `[E-KINDS] PASS (58567ms): multipolygon: 3 id(s) over 7 pixels; two pixels of id 0 gave Selected 1; point: 3 clicks, 3 ids; line: 3 clicks, 3 ids`
- `[E-EXPORT] PASS (14662ms): row scope "row scope: the whole file — every row the dataset contains" and 2000 rows with a selection and without; prepare-to-execute 4ms 3ms`
- `[E-SCOPE] PASS (4131ms): execute refused after the filter changed; no bundle directory, no staging debris; prepare-to-execute 69ms`
- `[E-ASK] PASS (90076ms): the ask showed; Keep exporting left the 100k layer and the export ended success; Cancel and go on admitted filter-zoned, the old close_dataset row followed the outcome (refused); prepare-to-execute 3ms 3ms`
- `[E-ASK-STATEMENT] PASS (80490ms): the statement named D:\wt\m5a\target\e2e-selection-out\ask-1796883660437\bundle, whose manifest.json exists; filter-zoned was admitted; prepare-to-execute 2ms`
- `[E-ASK-TWO] PASS (154966ms): two statements, D:\wt\m5a\target\e2e-selection-out\ask-1796883741260\bundle then D:\wt\m5a\target\e2e-selection-out\ask-two-1796883817165\bundle, both manifests on disk; filter-zoned was admitted; prepare-to-execute 3ms 4ms`
- `[E-STATUS-HEIGHT] PASS (44206ms): the canvas stayed 388 x 712 (A, B, C) and the bar 48 px; recorded, not asserted: A's canvas height 712; in B the bar's scrollHeight 47 against its clientHeight 47; the residency item present in B: true; inner size after the resize 880 x 800; inner size after the restore 1280 x 800`
- `[E-DBLCLICK] PASS (17553ms): a double-click zoomed (-0.8155298414577508 -> 1.1844701585422492), inspected nothing in Navigate and selected nothing in Select; a single click inspected id 836`
- `[selection] 18 PASS, 0 FAIL: E-SCENE=PASS E-CLICK=PASS E-CLICK-FAST=PASS E-SELECT=PASS E-NODRAG=PASS E-ZOOMSEL=PASS E-SEL-PAN=PASS E-SEL-FILTER=PASS E-REFUSED=PASS E-GEN=PASS E-KINDS=PASS E-EXPORT=PASS E-SCOPE=PASS E-ASK=PASS E-ASK-STATEMENT=PASS E-ASK-TWO=PASS E-STATUS-HEIGHT=PASS E-DBLCLICK=PASS`
- `[EXPORT-TODAY] SKIP: phase A's recorded observation (the form's Amendment 4 item 2); after B3 the reopen meets the open-during-export ask, which E-ASK and E-ASK-STATEMENT cover.`
- The suite also printed many `[hover-barrier]` lines. They are in the log and not repeated here.
- No fixture sha256 lines are printed by selection.

**Steps that read the canvas refusal or the session-ended block**
- E-GEN passed. It reads the session-ended notice: "reopen: 6 dropped, a dataset was opened; source change: 1 dropped, the source file changed".
- E-REFUSED passed. It reads the named canvas refusal: "refused click at CSS (624, 374): the named state shown, Selected 6 -> 6".
- E-SCENE, E-SEL-FILTER, E-REFUSED and E-GEN each print hover-barrier lines whose last state is the refusal text "Features here are below pick resolution — zoom in to inspect them."
- E-STATUS-HEIGHT's ended-selection notice reading is in its own PASS line.
- Selection's session log has one warn line (below), which is the source-change step.

**colour-refill**
- `colour-refill: fixture D:\wt\m5a\target\fixtures\manual-walkthrough\colour-refill-300k.parquet sha256 2ce715fd1a9e797099bcbe252b462069a523f390fd7561a99de813818830af84; LOCALAPPDATA=D:\wt-data\m5a-series2-1210\tmp\spatial-colour-refill-j3rOrK; session logs read from C:\Users\<user>\AppData\Local\dev.spatialide.shell\logs`
- `e2e: the launched app's store is D:\wt-data\m5a-series2-1210\tmp\spatial-colour-refill-j3rOrK (kept)`
- `zoom-out notches taken: 5; the generator's feature count (restated, not read from the file): 300000; the not-held status stands: true`
- `fit box {xmin:2599736.3419350097,ymin:1198567.6607502818,xmax:2602462.3310699314,ymax:1201473.2060557671} at {"w":668,"h":712}; pre-view box {xmin:2555624.147464014,ymin:1169191.5327260531,xmax:2624041.7742155655,ymax:1242115.7097426765} at {"w":668,"h":712}; a pixel's world span 102.42159693346004; the pre-view differs from the fit by 44112.19447099557`
- `planned box {xmin:2555624.147464014,ymin:1169191.5327260531,xmax:2624041.7742155655,ymax:1242115.7097426765} at {"w":668,"h":712}; the pre-view box {…} at {"w":668,"h":712}` (the pre-view box in this line is identical to the planned box; I cut it at the "…")
- `PASS  (a) the planned box after the Colour by equals the view shown before it, within a pixel's world span  ::  largest edge difference 0 against a pixel's world span 102.42159693346004`
- `PASS  (b) the resident feature count after the plan exceeds the first look's 10000  ::  resident 300000`
- `PASS  (c) the not-held status still stands  ::  the .attributes-not-held element is mounted`
- `fixture sha256 2ce715fd1a9e797099bcbe252b462069a523f390fd7561a99de813818830af84 (unchanged)`
- `the scratch store is kept: D:\wt-data\m5a-series2-1210\tmp\spatial-colour-refill-j3rOrK; the session log read: C:\Users\<user>\AppData\Local\dev.spatialide.shell\logs\session-1796884102.log`
- `==== 3/3 PASS ====`

**No red, inconclusive or VOID**, so no app.err.log or app.log tails were needed. app.err.log does not exist, and app.log is 0 B (dated 2026-11-29).

## Session logs
All are copies in ss.
- session-1796882521.log (publish; ss-03-session-session-1796882521.log): 257 lines, no warn or error lines.
- session-1796883411.log (selection; ss-04-session-session-1796883411.log): 2487 lines. One warn line, verbatim: `1796883487986 warn tile-session-ended-source-changed: engine.source_changed: [P6 placeholder] the advisory source watcher ended this dataset's session (observed-change)`. It falls in the E-GEN source-change step, whose own source change is intended and which passed.
- session-1796884102.log (colour-refill; ss-06-session-session-1796884102.log): 1532 lines, no warn or error lines.

## Processes and pauses
Pauses: none. PAUSE was absent at every check, so there was no ACK and no wait loop for it.

Processes I stopped. Each name was on the allowed list. Each command line held `wt\m5a\` or `wt-targets/m5a`. Each was created after the start of its suite (the creation time is in local +0100).

After publish (start 07:00:35):
- spatial-ide-shell.exe, pid 60160, created 07:02:01, command line `"D:/wt-targets/m5a\debug\spatial-ide-shell.exe"`. Stopped.
- node.exe, pid 83956, created 07:01:56, vite.js under wt\m5a\frontends\shell\node_modules. Stopped.
- node.exe, pid 63448, created 07:01:55, tauri.js `dev --config D:\wt\m5a\frontends\shell\e2e\out\tauri.e2e.conf.json`. Stopped.
- cmd.exe, pid 35104, created 07:01:55, `tauri dev --config …tauri.e2e.conf.json`. Already gone.
- node.exe, pid 2504, created 07:01:54, npx-cli.js `tauri dev --config …`. Stopped.
- cmd.exe, pid 50940, created 07:01:54, `npx tauri dev --config …`. Already gone.

After selection (start 07:02:49):
- spatial-ide-shell.exe, pid 74748, created 07:16:51. Stopped.
- node.exe, pid 72152, created 07:16:46, vite. Stopped.
- node.exe, pid 74960, created 07:16:45, tauri.js. Stopped.
- cmd.exe, pid 63132, created 07:16:45. Already gone.
- node.exe, pid 25896, created 07:16:43, npx. Already gone.
- cmd.exe, pid 5532, created 07:16:42. Already gone.

The 9223 listener (pids 29048 and 19888) is not one of the allowed names. It was not in the list of processes I stopped, and it was gone once the app was stopped.

After colour-refill: none found.

## Files read, and departures
Read:
- ss files I wrote.
- D:/wt-data/m5a-series2-ref/fixtures-first-part.txt, in full.
- The log folder's file listing, and the new session logs.
- D:/wt/m5a/frontends/shell/package.json: grep of the e2e script lines.
- D:/wt/m5a/frontends/shell/e2e/README.md: grep of the section headings, then the whole "Selection spec" and "Colour by refill keeps the view spec" paragraphs and "The store of a launched app". I did not read the publish section or the full Publish spec, and relied on the brief for the command.
- The fixtures folder under C:\dev\spatial-ide: listing and sha256 only.
- D:/wt-data/port-1130: listing, and PAUSE existence only.

Departures and observations:
- Selection's log carries no "stays RUNNING" line even though the app was left running. I ran the leftover loop as the brief says for that case, and it ended at once.
- Publish, by its own line, audits to the user's own store, `C:\Users\<user>\AppData\Local\spatial-ide\audit\publish.jsonl`. The README describes this. I wrote to it indirectly through the suite's launch and did not read it. I did not touch the app's own store under the real %LOCALAPPDATA%\spatial-ide.
- The session-log folder the suites read is the user's own `...\dev.spatialide.shell\logs`, as the README describes.
- selection-scratch.parquet in e2e/out was copied as the suite changed it, and it is a large file.
- Hold files m-03 to m-06 have the MACHINE_WAITING, MACHINE_HOLD and MACHINE_RELEASED lines only for this project. I did not read any other project's lines.
- No git write, no build and no install.

REPORT PATH: state/consults/gates/2026-12-10-shell-migration-milestone-5-pr-a-series-at-3f4cbcff-second-part-tester-report.md

No call was refused.
