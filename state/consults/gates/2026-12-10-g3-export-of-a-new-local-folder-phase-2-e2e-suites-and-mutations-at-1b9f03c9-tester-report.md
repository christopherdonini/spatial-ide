# G3: the tester's report at 1b9f03c9: six suites of six green; the mutations stopped at row 2, with three rows and the closing run not started

*Filed by the custodian. The report of the tester (Sonnet) on the six suites and the recorded mutations of phase 2 at 1b9f03c9; by the facts script its first call was at 2026-12-10T15:27:47.022Z and its last at 2026-12-10T17:45:50.641Z, on claude-sonnet-5-5 alone, its calls Bash 204, Read 4, SubagentHandback 1; the 102 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the 30 listed entries that name the folder of the fixtures in the main checkout are its hashes and listings of that folder, which its brief has it make. Received before 2026-12-10T17:47:17Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (25970 bytes, sha256 37f5f720690023151b39f8cccc39911de0cffec69b9d3ee902eb50edef083e2d). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*Three notes by the custodian.*

- *The compile line. The brief made a host row with no compile line of spatial-ide-shell a VOID. The launcher leaves e2e/out/app.log empty, so no run could have met that rule. It was the custodian's rule and it was wrong.*
- *Row 2. The step CHANGED' asserts the approval_route of its own outcome record (the last assertion of `stepChanged` in publish.mjs), so this mutation must fail it too. The prediction left that step out.*
- *D:. The fall of about 18.6 GB during row 1 falls in the time of the Rust build of text-id's worker, whose own df readings went from 91199 to 72550 MB.*

*Whether rows 2 and 9 stand as they ended is with the advisor.*

---

STOP: row 2 (host, M-APPROVED) failed at its predicted step APPROVED' but also failed CHANGED' (not predicted), and no compile line exists in any log or app.log (the brief's VOID rule); suites green 6 of 6; mutations as predicted 6 of 11 (rows 1, 5, 6, 8, 10, 11 clean; row 9 is a partial mismatch on E-SLASH; row 2 stopped the work; rows 3, 4, 7 and the closing publish run were not run)

REPORT PATH: state/consults/gates/2026-12-10-g3-export-of-a-new-local-folder-phase-2-e2e-suites-and-mutations-at-1b9f03c9-tester-report.md (not written by me)

## Run facts
- I ran as Sonnet 5.5 (claude-sonnet-5-5). No model override. No context handoff. No usage figures at hand.
- H = 1b9f03c98f543c156b047b97f5d0198ed5e341d8, worktree D:/wt/g3. Both node_modules exist. The porcelain was empty at the start, after every reverse and at the end. No patch stands.
- The four failure classes as they apply to my harness:
  - Interface: the suites drive the real app, launched by their own `attachOrLaunch` with `tauri dev` (debug build) and CDP. They use the dev-only `publishExportWithDestination` seam, which stands in for the native Save picker. So none of the green results prove the native picker works. publish.mjs says the same about itself, and only MANUAL-WALKTHROUGH.md Part G does.
  - Result claims: every claim below points to a log in D:/wt-data/g3-e2e2-1210/t (t-NN-*.log). No results table was filled.
  - Operator-facing lines: every line below describes this run at H. The suites' own "stays RUNNING" lines are the suites' words, and I stopped those apps.
  - Assertions reached: green suites printed every step. Each failing mutation row reached its assertion (the failing step is named in the table).
- The app logs: e2e/out/app.log is 0 bytes (last written 13:44 local, before my run). No app.err.log exists. The launcher sends `tauri dev` output there, but nothing was captured. So no "Compiling spatial-ide-shell" line could be found for any run.

## Step 1 (t-01-before.txt)
- HEAD is H and the porcelain was empty.
- df -m before: C: avail 46801 MB, D: avail 91117 MB.
- No spatial process was running. 0 LISTENING rows on 5180 and 9223.
- The 28 top-level fixtures hashes equal fixtures-first-part.txt (diff empty, fx-top.txt against fx-ref.txt). All 100 files: a full sha256 list is saved in fixtures-now.txt (hash of the list b8366c8e…). No fixture was missing or new.
- Session logs before: 2012 files (the names are in sessions-before.txt).
- Port folder: PAUSE never existed at any check, so no ACK and no pause loop.

## Step 3, builds (each in its own hold, PREFIX)
- t-02: bundle-viewer build, exit 0. The scan-dist row "app.js local-filesystem-path 7291: not found" is a reviewed-row note in that log.
- t-03: shell build, exit 0.
- t-04: `cargo build --locked -p spatial-kernel --example verify-bundle`, Finished in 2.58s.
- Porcelain empty afterwards. I wrote the CARGO_TARGET_DIR wrong for t-02 only (D:/wt-data/g3, which npm's vite build does not use, and no such folder was created).

## Part one (all green, one start each, no warm-up needed, no VOID)
Times are from `date -u` on 2026-12-10. The start includes the wait for the machine hold. The end is when I read the notice.

| suite | command | exit | steps passed | start | end | log |
|---|---|---|---|---|---|---|
| publish | npm run e2e:publish | 0 | 5 of 5 | 15:39:40 | 15:41:40 | t-05-publish.log |
| selection | npm run e2e:selection | 0 | 18 of 18 (EXPORT-TODAY is a SKIP line) | 15:42:14 | 15:53:15 | t-06-selection.log |
| colour | npm run e2e:colour | 0 | 5 of 5 | 15:53:56 | 16:08:31 | t-07-colour.log |
| console | npm run e2e:console | 0 | 12 of 12 | 16:11:53 | 16:18:05 | t-08-console.log |
| export-view | npm run e2e:export-view | 0 | 4 of 4 | 16:18:13 | 16:33:25 | t-09-export-view.log |
| command-bar | npm run e2e:command-bar | 0 | 15 of 15 | 16:33:45 | 16:37:09 | t-10-command-bar.log |

df -m after each part-one run: C: avail 46795 (publish), 46779 (selection), 46777 (colour), 46763 (console), 46756 (export-view), 46758 (command-bar). D: avail 91041, 91224, 91221, 91187, 91176, 91146. C: stayed above 40960 and D: above 30720 throughout.

### Step lines of part one (verbatim, masked, cut at about 420 characters)
publish:
```
[OPEN] PASS (654ms): admitted; the summary and the export seam are registered (dataset-scoped) and the open Export section shows a summary
[APPROVED'] PASS (2241ms): summarised+exported; bundle verified (2000 rows, 1 partitions); 2 audit lines (intent+outcome success, approval_route shell-picker, destination "D:/wt/g3/target/e2e-publish-out/approved-1796917289570-315543/bundle", no credential needle)
[TAKEN'] PASS (39ms): name-taken; no audit line added; the existing folder holds its one file, byte for byte
[CHANGED'] PASS (232ms): summary-changed on the kept digest; no destination, no .staging-* debris under D:\wt\g3\target\e2e-publish-out\changed-1796917291850-277996; audit pair intent+outcome refused, ApprovalRefused, shell-picker
[FILTERED'] PASS (3016ms): filter_scope null under whole-file with the filter on; manifest.operation.filter={"kind":"whole-file"}; bundle rows=2000 == full dataset (2000) both by the manifest's own claim and the reader's independent decode -- the filter did not leak
```
This answers the FILTERED′ expectation: no filter sentence, whole-file in the manifest, 2000 rows. The suite also printed "publish: audit log for this run: C:\Users\<user>\AppData\Local\spatial-ide\audit\publish.jsonl".

selection (the hover-barrier lines left out):
```
[E-SCENE] PASS (15714ms): camera at zoom-in notch 1; features 836, 333
[E-CLICK] PASS (513ms): Navigate click inspected id 836, equal to the oracle; selection 0
[E-CLICK-FAST] PASS (892ms): a click at 333 (pressed at B with no move to B first) inspected 333; the hover readout stood on 836 through the click
[E-SELECT] PASS (599ms): Selected 1; alpha-255 pixels 129 -> 206
[E-NODRAG] PASS (1346ms): out-and-back drag kept Selected 1; 1 pan(s) moved the box (outside 1); Selected 1
[E-ZOOMSEL] PASS (1987ms): outside 1 -> 0; alpha-255 pixels 129 -> 3968 (floor 1002)
[E-SEL-PAN] PASS (1132ms): Selected 1 after the pan away and after the pan back
[E-SEL-FILTER] PASS (23805ms): Selected 6; hidden 4 under the filter and 0 after Clear
[E-REFUSED] PASS (8460ms): refused click at CSS (624, 374): the named state shown, Selected 6 -> 6
[E-GEN] PASS (17649ms): reopen: 6 dropped, a dataset was opened; source change: 1 dropped, the source file changed
[E-KINDS] PASS (58705ms): multipolygon: 3 id(s) over 7 pixels; two pixels of id 0 gave Selected 1; point: 3 clicks, 3 ids; line: 3 clicks, 3 ids
[E-EXPORT] PASS (15469ms): row scope "row scope: the whole file — every row the dataset contains" and 2000 rows with a selection and without
[E-SCOPE] PASS (4476ms): export refused after the filter changed; no bundle directory, no staging debris
[E-ASK] PASS (88840ms): the ask showed; Keep exporting left the 100k layer and the export ended success; Cancel and go on admitted filter-zoned, the old close_dataset row followed the outcome (canc…
[E-ASK-STATEMENT] PASS (83111ms): the statement named D:\wt\g3\target\e2e-selection-out\ask-1796917684763\bundle, whose manifest.json exists; filter-zoned was admitted
[E-ASK-TWO] PASS (161759ms): two statements, D:\wt\g3\target\e2e-selection-out\ask-1796917768202\bundle then D:\wt\g3\target\e2e-selection-out\ask-two-1796917847634\bundle, both manifests on disk; filter-zoned was admitted
[E-STATUS-HEIGHT] PASS (44596ms): the canvas stayed 388 x 712 (A, B, C) and the bar 48 px; recorded, not asserted: A's canvas height 712; in B the bar's scrollHeight 47 against its clientHeight 47; the residency item present in B: true; inner size after the resize 880 x 800; inner size after the restore 1280 x 800
[E-DBLCLICK] PASS (17576ms): a double-click zoomed (-0.8155298414577508 -> 1.1844701585422492), inspected nothing in Navigate and selected nothing in Select; a single click inspected id 836
[selection] 18 PASS, 0 FAIL: …
[EXPORT-TODAY] SKIP: phase A's recorded observation (the form's Amendment 4 item 2); after B3 the reopen meets the open-during-export ask, which E-ASK and E-ASK-STATEMENT cover.
```
colour:
```
[PB-E1] PASS (27173ms): coloured by zone through the Style tab (4 cases); legend agricultural | civic | industrial | residential | [P6 placeholder] No value | [P6 placeholder] Other; the dominant colour under each filter equals its swatch: agricultural 166,206,227,255; civic 31,120,180,255; industrial 178,223,138,255; residential 51,160,44,255; NULL 158,158,158,255
[PB-E5] PASS (47ms): the saved project.spatial holds the match on zone with 4 cases, equal to the page's style document
[PB-E2] PASS (3433ms): bundle D:\wt-data\g3-e2e2-1210\tmp\spatial-colour-bundle-2ONtiI\bundle; (i) the summary names zone; (ii) the section shows the summary's line; (iii) the manifest publishes zone; (iv) style.json carries the match; (v) the viewer draws the legend's colours
[PB-E3] PASS (2199ms): fill_color is the literal #4285f4; no legend; the layers lines went from 26 to 27 after the click; the dominant colour is 66,133,244,255
[PB-E4] PASS (3830ms): 9 steps; the colour by step records the match on zone (4 cases) with the dependency zone: Utf8; the One colour step after it is the literal #4285f4
```
colour also printed "fixture sha256 after 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46 (unchanged)". (PB-E2 (ii) and the CLASSB′ fixes of H are green.)

console (12 steps, the later lines cut at 420):
```
[HEADER'] PASS (12ms): expanded: standing header present with all 3 required phrases; collapsed: header (and .console-entries) absent from the DOM entirely (I9)
[ECHO'] PASS (180ms): open_dataset request parses as JSON with exactly {skp, path, cancel_key, crs_assertion, identity}; crs_assertion/identity explicit null; label version "skp/0.14" === the entry's own parsed skp field (self-consistent, no hard-coded version anywhere in this suite)
[TWOCMD'] PASS (239ms): both open_dataset AND describe entries present from the ONE openPath call; describe's request parses with exactly {skp, dataset}
[HEXLIM'] PASS (3700ms): after a real pan: bbox 4x16-lowercase-hex (xmin=4143d932517d9467, ymin=413254c414617c23, xmax=4143d9a2647af3f8, ymax=413255a43a5c3b46), each verified quoted verbatim in the raw text; limit=null (digits-string-or-null, both allowed)
[REFUSAL'] PASS (145ms): queryWithFilter("bogus_column_xyz = 1") refused skp.filter_unknown_column; .console-outcome reads "refused"; .console-refusal shows the SAME typed code + verbatim message the returned outcome itself carries (self-consistent)
[CLASSB'] PASS (155ms): publishExportWithDestination -> class-B entry names binding_publish_export_e2e_destination ("dev-only E2E test seam, compiled out of every release build (#[cfg(debug_assertions)] on both its definition and its handler registration): mirrors binding_publish_export but accepts a destination string directly, standing in for the native Save picker and for the approving click, which no CDP-driven E…
[CLASSC'] PASS (383ms): style.setFillColor #112233 -> a new class-A record_step entry (matching rows 0 -> 1) with outcome "ok"; no class-C entry with an ADR-022 owner
[GROUP'] PASS (6755ms): 3 style edits -> window items (key, rows inside): ["single a:record_step x1","single c:[P6 placeholder] no API equivalent exi x1","single a:viewport_query x1","single b:writes one diagnostic log line to a ho x1", …
[COPYTRUNC'] PASS (110ms): NOT-REACHABLE (empirically confirmed, not just arithmetic): a near-cap crsAssertion.definitionJson (base catalog definition 1733 bytes, padded to exactly MAX_CRS_DEFINITION_BYTES=65536) driven through openPath rendered UNTRUNCATED at 66112 bytes < MAX_ENTRY_RENDER_BYTES=80000 (margin 13888 bytes; the whole rendered request is only 576 bytes larger than the 65536-byte definition string alone …
[UNCLASS'] PASS (23ms): .console-entry-unclassified count is 0 across the whole run so far (every group expanded first)
[LABEL'] PASS (4935ms): the label parses with D = S + O and S > 0: "▾ Console — 163 actions (595 dropped: 595 of data requests, cancels and log lines; 0 of other entries)"
[REGRESS'] PASS (332615ms): npm run e2e:regression exited 0 (294219ms); npm run e2e:admission exited 0 (38396ms); both attached to THIS run's own already-launched app (same fresh session)
```
export-view:
```
[E-CV-OPEN] PASS (4223ms): Current view is available after the first pixels, with no pan or zoom
[E-CV] PASS (9307ms): A [2599220.1312058372, 1198329.1104816883, 2600340.0181676373, 1199522.7624529488], F [2599779.6096260287, 1199346.3530761313, 2602019.99390408, 1201734.30757609]; EV5 (recorded, not asserted): Z [2599779.6096260287, 1199705.8142497868, 2602019.99390408, 1202093.768749745] differs from F
[E-CV-RESIZE] PASS (7023ms): F' [2599780.0746867373, 1198925.9364673186, 2602019.8486103383, 1201313.2404098392], R [2600095.2524544294, 1199127.1137658455, 2601704.670842646, 1201112.0631113122] at 1088x680
[export-view] 4 PASS, 0 FAIL: E-CV-OPEN=PASS E-CV=PASS E-CV-RESIZE=PASS FIXTURES=PASS
```
command-bar:
```
OPEN          PASS    admitted; .working-canvas node stored for the identity checks
E-CTRLK       PASS    Ctrl+K focused the bar; /lay, Tab, Enter flipped Layers' hidden; one layout.toggleLayers row; the map node is unchanged
E-SEARCH      PASS    the plain text inspector listed its option on top of the map below the top bar, and ArrowDown then Enter flipped the Inspector; a label-only, upper-case text found Zoom to layer
E-HELP        PASS    ? listed all 16 registry entries, every word and every chord label
E-BARFOCUS    PASS    focus alone opened no list; Tab and Shift+Tab left the bar in one press; Escape closed the list, then returned the focus to the map region
E-REVEAL      PASS    /export opened the Inspector and its Layer tab, expanded Export and focused .publish-open; no export started
E-SLASH       PASS    / pressed from the map focused the bar with / in it; / typed in the Filter section's input stayed there
E-FIELD       PASS    /filter @zo listed the field names (1); Tab put "zone" in double-quoted and removed the @; the list closed
E-AND         PASS    A 4.4% non-bg (unfiltered 16.5%); A and B on: 0.00%, Applied the exact AND text, card B's commit added exactly one record_step row, at ok (Console after card A's wait: "▾ Console — 256 actions (572 dropped: 545 of data requests, cancels and log lines; 27 of other entries)"; after card B's map settled: "▾ Console — 256 actions (797 dropped: 768 of data requests, cancels and log lines; 29 …
E-REFUSE      PASS    skp.filter_unknown_column shown by name in the bar; the cards and .filter-active unchanged; the map within 2 points (4.4% -> 4.4%)
E-TOOLONG     PASS    card A (2098 bytes) admitted; card B refused skp.filter_too_long by name at 4209 combined bytes; A stays
E-ADV         PASS    an expression beside a card that is on: the shell's line in the bar, nothing sent; the cards and .filter-active unchanged
E-PANEL       PASS    with two cards, the panel's Apply left exactly one card holding its text; its Clear left none
E-SEL         PASS    one feature selected with a Select click; the card switched off; the count is still 1
FIXTURES      PASS    filter-zoned.parquet sha256 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46 -> 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46
```

## Part two (8 of 11 rows started; the work stopped after row 2)
All reverses were applied at once and the porcelain was empty afterwards. For each row I saved `git diff` (t-NN-diff-rowR.txt) and it was the row's one change. Start times include the hold wait.

| row | patch | suite | exit | failing line (verbatim, masked) | passed steps | as predicted? |
|---|---|---|---|---|---|---|
| 1 M-FLAG | mp-01 | publish (t-11) | 1 | `[FILTERED'] FAIL (20068ms): FILTERED': the wait for the summary hook to be replaced after the Apply did not end within 20000ms` | OPEN, APPROVED', TAKEN', CHANGED' | yes |
| 5 M-SEL-EXPORT | mp-05 | selection (t-12) | 1 | `[E-EXPORT] FAIL (14698ms): E-EXPORT: with a selection {"rowScope":"row scope: the whole file — every row the dataset contains","digest":"sha256:9bd8a180…588fe","rows":2000}, without {"rowScope":"row scope: the whole file — every row the dataset contains","digest":"sha256:0db96d1c…f5738","rows":2000}` | the other 17 | yes (only E-EXPORT failed) |
| 6 M-SEL-SCOPE | mp-06 | selection (t-13) | 1 | `[E-SCOPE] FAIL (4243ms): E-SCOPE: the export after the filter changed returned {"status":"summary-changed"}` | the other 17 | yes |
| 8 M-PB-E2 | mp-08 | colour (t-14) | 1 | `[PB-E2] FAIL (3327ms): PB-E2: (i) FAILED: published_columns is "Columns published: id and the geometry only.", expected "Columns published: id, the geometry, and zone." \| (iii) FAILED: manifest schema names after the first two read [], expected ["zone"] \| (iv) FAILED: style.json fill_color reads {"literal":"#4285f4"}, expected the match \| (v) FAILED: the viewer draws ["#4285f4","#4285f4","#4285f4","#4285f4","#4285f4"], the legend's swatches are ["#a6cee3","#1f78b4","#b2df8a","#33a02c","#9e9e9e"] ; passed: (ii)` | PB-E1, PB-E5, PB-E3, PB-E4; PB-E2's (ii) | yes ((i), (iii), (iv), (v) fail, (ii) passes) |
| 9 M-REVEAL | mp-09 | command-bar (t-15) | 1 | `[E-REVEAL] FAIL (5582ms): E-REVEAL: an export has started (.publish-preparing is showing)` | all other 14, including E-SLASH | partly: E-REVEAL failed with the first message the row names; the row says "E-SLASH fails too" and E-SLASH PASSED. Flagged below. |
| 10 M-CV-EV2 | mp-10 | export-view (t-16) | 1 | `[E-CV] FAIL (2702ms): E-CV EV2: before any filter, Current view's summary carried filter_scope "[P6 placeholder] this bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1); publishing publishes the viewport extent, not your filter", expected null` | E-CV-OPEN, E-CV-RESIZE, FIXTURES | yes |
| 11 M-CV-EV4 | mp-11 | export-view (t-17) | 1 | `[E-CV] FAIL (6437ms): E-CV EV4: after the Apply, Current view's summary carried filter_scope null, expected "[P6 placeholder] this bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1); publishing publishes the viewport extent, not your filter"` | E-CV-OPEN, E-CV-RESIZE, FIXTURES | yes |
| 2 M-APPROVED (host) | mp-02 | publish (t-18) | 1 | `[APPROVED'] FAIL (2456ms): APPROVED': outcome record's approval_route is "shell-dialog", expected "shell-picker"` and also `[CHANGED'] FAIL (245ms): CHANGED': the outcome record reads refused, ApprovalRefused, shell-dialog; expected refused, ApprovalRefused, shell-picker` | OPEN, TAKEN', FILTERED' | APPROVED' as predicted; CHANGED' also failed, not predicted. STOP. |

Row 1, 5, 6, 8, 10 and 11 each failed at the predicted step with the predicted message. Row 1, 5 and 6 results are in the table above.

- Row 9: the native Save picker was not answered. The app, and with it the picker, was stopped in step 6 (see stopped-15.txt). I read E-SLASH passing against the row's "E-SLASH fails too", which is a difference from the prediction. I counted it as failing at the predicted step and ran the next rows. If that should have stopped the work, it is a departure for you to rule on.
- Row 2 (host): the launch rebuilt the host.
  - Evidence the mutation was in the app: spatial-ide-shell.exe mtime went from 2026-12-10 16:41:17 +0100 (exe-before-row2.txt) to 18:43:51 +0100 (the launch), and the app wrote "shell-dialog" into the outcome records.
  - But there is NO "Compiling spatial-ide-shell" line in t-18-publish-row2.log, and app.log is 0 bytes, so no compile line exists to cite. Under the brief's rule that makes the run a VOID. I did not apply the rule myself, and I did not run row 2 again.
  - I stopped here: CHANGED' is a step the row does not predict, and the compile line is missing. Rows 3, 4 and 7 were not run, and neither was the closing e2e:publish run.
- The row 2 patch was reversed at once (porcelain=0). Its failure lines above are the whole of its evidence (the CHANGED' failure follows from the same approval_route change, which is my reading, not a measurement).

## For a red or VOID: app.err.log and app.log
- No app.err.log exists in e2e/out. app.log is 0 bytes (never written during this run). So there are no 40 lines to quote.

## Session logs (copied as t-NN-session-*.log; lines with ` warn ` or ` error `)
- Part one: only one run has any: selection (t-06-session-session-1796917437.log): `1796917512030 warn tile-session-ended-source-changed: engine.source_changed: [P6 placeholder] the advisory source watcher ended this dataset's session (observed-change)`. This is the E-GEN source-change step doing its job. No ` error ` line anywhere.
- Part two (not shown by part one): none new. The same warn line appears in rows 5 and 6 (t-12-session-session-1796923123.log, t-13-session-session-1796923683.log), from the same selection step. Rows 1, 8, 9, 10, 11 and 2 have no warn or error lines.
- Session names: part one session-1796917286 (publish), session-1796917437 (selection), session-1796918867 (colour), session-1796919127 (console), session-1796920377 (export-view), session-1796920514 (command-bar). Part two: session-1796921747 (row 1), session-1796923123 (5), session-1796923683 (6), session-1796924239 (8), session-1796924306 (9), session-1796924444 (10), session-1796924484 (11), session-1796924640 (2).

## Leftovers and stops (step 6)
- Every run leaves a `tauri dev` tree (cmd.exe, node.exe x3, spatial-ide-shell.exe) and the listeners on 5180 (vite) and 9223 (the WebView2 child). I stopped each one with stopleft.ps1, which stops only spatial-ide-shell/cmd/node/cargo/rustc processes whose command line holds `wt\g3\` or `wt-targets\g3` and whose creation time is after the start of the run. Each stop is logged by name, pid, creation time and command line in stopped-NN.txt. Example (publish): spatial-ide-shell pid 47720 created 15:41:24; cmd 78572, node 65208, cmd 55964, node 18132, node 44320 (vite) at 15:39:44 to 15:39:47.
- I stopped nothing else. After every run: no spatial-ide-shell.exe, nothing on 5180 or 9223. (The first publish run also showed taskkill "not found" for two cmd pids already gone.)
- The leftover-wait loop of step 6 was run for selection, colour and export-view. For the later runs I used stopleft.ps1 directly instead, since the tree was already there or already gone (departure, see below).
- No pause, no ACK, no PAUSE file at any check. No exit 96 to 99.

## Step 8 (t-99-after.txt)
- HEAD is H. Porcelain empty. No patch stands (a `git apply --check -R` of the row 2 patch fails, so it is not applied). No spatial-ide-shell process; nothing listening on 5180 or 9223.
- Fixtures: the full sha256 list (100 files) diffed against the one taken before: identical.
- df -m at the end: C: avail 46785 MB (used 439895), D: avail 71687 MB (used 405237). NOTE: D: used went from 385780 to 404375 MB between row 1 start and row 1 end (about 18.6 GB), while my logs and the target hold far less. I did not find the cause and I did not look in other projects' folders. D: stayed above the 30720 MB floor throughout.
- Top-level names under D:/wt-data/g3-e2e2-1210/tmp (13): OptaneIconOverlay.ico, node-compile-cache, spatial-store-3mMrk1, spatial-store-80MbIP, spatial-store-8W8QF0, spatial-store-HIVl5G, spatial-store-PjWwID, spatial-store-Zl2Cka, spatial-store-pRHAPR, spatial-store-qL4vXd, spatial-store-qQntRU, spatial-store-rNKh2M, spatial-store-xrk2xg, spatial-store-y7Btpj. Removed nothing.
- Files I wrote in the worktree: none tracked; the suites wrote ignored files under frontends/shell/e2e/out and target/ (e2e-publish-out, e2e-selection-out incl. a `scope-…` bundle from row 6), which I left.

## Files read (besides my own logs)
- D:/wt-data/g3-p2b-1210/pb/mutations.md, and the patches mp-01 to mp-11 (I read mp-02, mp-03, mp-04, mp-07 and mp-09 in full; the others only through git diff after applying).
- D:/wt-data/m5a-series2-ref/fixtures-first-part.txt. The fixtures folder (listing and hashes only). D:/wt-data/port-1130 (listing, PAUSE test).
- In D:/wt/g3: frontends/shell/e2e/README.md (the store section and the entries), publish.mjs (head, lines 195-205, 219-230, 472-491), lib.mjs (lines 246-317), console.mjs (1295-1320), frontends/shell/package.json (e2e scripts). The session logs under %LOCALAPPDATA%\dev.spatialide.shell\logs: the names only, plus my own copies. I did not open the audit log.

## Departures from the brief
1. t-02 build used CARGO_TARGET_DIR=D:/wt-data/g3 by a typing slip (harmless, npm build only).
2. I made helper scripts in my own folder (copyout.sh, prep.sh, post.sh, stopleft.ps1) to repeat steps 6 and 7 the same way each time. stopleft.ps1 applies the brief's three-part test in code.
3. In part two the leftover wait loop was not run; post.sh did the reverse, then stopleft, then checks. Where the app was already gone this does the same thing.
4. I polled a hold file and ran fixtures hashes a few times in the foreground while the first build waited for its machine hold, before I understood that the wait must be a bare wait for the notice. Roughly 20 short foreground calls, no sleeps, no harm to the machine. After that I waited only for notices.
5. The row 9 E-SLASH difference and the row 2 compile line and extra failing step are not resolved; I stopped on row 2 and did not rule on row 9 myself.
6. Rows 3, 4, 7 and the closing e2e:publish run (the check that the host is the committed one again after the host mutations) were not run. After row 2's reverse the host exe in D:/wt-targets/g3 is the mutated build (mtime 18:43:51 +0100); the committed host was not rebuilt, since no launch followed. The next suite start will rebuild it. Anyone using the target before then should know.

REPORT PATH: state/consults/gates/2026-12-10-g3-export-of-a-new-local-folder-phase-2-e2e-suites-and-mutations-at-1b9f03c9-tester-report.md

Refusals: No call was refused.
