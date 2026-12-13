# G3: the e2e suites at 92647def: four of six green, two red at one step each; no mutation was run

*Filed by the custodian. The report of the tester (Sonnet) on the first runs of the new export in the real app; by the facts script its first call was at 2026-12-10T12:41:34.620Z and its last at 2026-12-10T13:23:19.826Z, on claude-sonnet-5-5 alone, its calls Bash 84, SubagentHandback 1; the 42 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; four listed calls name the folder of the fixtures in the main checkout, which its brief has it hash. Received before 2026-12-10T13:24:23Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (18304 bytes, sha256 5d4065da045f9827e0aa4ab92f107609477ad570a4f136098ebf5ee41de8d574). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*The custodian's reading of the two reds, from the code at that head and not from a run. Both causes are in the test rig, and neither is on the path of the user's click.*
- *colour, PB-E2 (ii): the step asks the hook for the summary of the whole file while the section's own choice stays at Current view. The section draws only a summary that belongs to its own choice, so it draws none.*
- *console, CLASSB': the step asks for the summary and calls the export in one call into the page. The test hook reads the staged scope from a reference that the page sets only after its next drawing, so it finds none and refuses.*

*Nothing is corrected and no suite runs again before the advisor has ruled.*

---

STOP: part one, two of six suites ended red (e2e:colour at PB-E2 (ii); e2e:console at CLASSB'); part two not started; suites green 4 of 6; mutations as predicted 0 of 11 (none run)

Model: I run as Sonnet 5.5 (claude-sonnet-5-5), no override, no context handoff. No token figures at hand.

Four failure classes for this harness:
- Interface: the suites' own real launch of the app.
- Results: every claim below points to a log in D:/wt-data/g3-e2e-1210/t.
- Operator lines: they describe this commit's runs only.
- Assertions: every suite reached its steps; the two reds failed at an assertion, not at setup.

REPORT PATH: state/consults/gates/2026-12-10-g3-export-of-a-new-local-folder-phase-2-e2e-suites-and-mutations-at-92647def-tester-report.md (not written by me)

## Part one table
All logs are in D:/wt-data/g3-e2e-1210/t. Port 5180 was free before each launch and PAUSE never existed. No warm-up was needed. The first launch of all started without a rebuild-wait.

| suite | command | exit | steps | start-end (UTC) | log | warm-up |
|---|---|---|---|---|---|---|
| publish | npm run e2e:publish | 0 | 5 of 5 PASS | 12:44:02-12:47:43 | t-05-publish.log | no |
| selection | npm run e2e:selection | 0 | 18 of 18 PASS | 12:48:17-13:10:56 | t-06-selection.log | no |
| colour | npm run e2e:colour | 1 | 4 PASS, 1 FAIL (PB-E2) | 13:11:14-13:12:37 | t-07-colour.log | no |
| console | npm run e2e:console | 1 | 11 PASS, 1 FAIL (CLASSB'), 1 SKIP | 13:13:00-13:19:01 | t-08-console.log | no |
| export-view | npm run e2e:export-view | 0 | 4 of 4 PASS | 19:21 to 19:55 on 13:19:21-13:19:55 | t-09-export-view.log | no |
| command-bar | npm run e2e:command-bar | 0 | 14 of 14 PASS | 13:20:11-13:22:13 | t-10-command-bar.log | no |

Correction to the export-view row: start 13:19:21Z, end 13:19:55Z.

## Step lines, verbatim (masked; cut at about 420 characters)

publish:
- [OPEN] PASS (758ms): admitted; the summary and the export seam are registered (dataset-scoped) and the open Export section shows a summary
- [APPROVED'] PASS (3335ms): summarised+exported; bundle verified (2000 rows, 1 partitions); 2 audit lines (intent+outcome success, approval_route shell-picker, destination "D:/wt/g3/target/e2e-publish-out/approved-1796906854797-237737/bundle", no credential needle)
- [TAKEN'] PASS (36ms): name-taken; no audit line added; the existing folder holds its one file, byte for byte
- [CHANGED'] PASS (286ms): summary-changed on the kept digest; no destination, no .staging-* debris under D:\wt\g3\target\e2e-publish-out\changed-1796906858167-606387; audit pair intent+outcome refused, ApprovalRefused, shell-picker
- [FILTERED'] PASS (3282ms): filter_scope null under whole-file with the filter on; manifest.operation.filter={"kind":"whole-file"}; bundle rows=2000 == full dataset (2000) both by the manifest's own claim and the reader's independent decode -- the filter did not leak
- FILTERED′ therefore matched the prediction in Amendment 7.

selection (the `[hover-barrier]` lines omitted):
- [E-SCENE] PASS (16700ms): camera at zoom-in notch 1; features 836, 333
- [E-CLICK] PASS (519ms): Navigate click inspected id 836, equal to the oracle; selection 0
- [E-CLICK-FAST] PASS (870ms): a click at 333 (pressed at B with no move to B first) inspected 333; the hover readout stood on 836 through the click
- [E-SELECT] PASS (643ms): Selected 1; alpha-255 pixels 129 -> 206
- [E-NODRAG] PASS (1333ms): out-and-back drag kept Selected 1; 1 pan(s) moved the box (outside 1); Selected 1
- [E-ZOOMSEL] PASS (2036ms): outside 1 -> 0; alpha-255 pixels 129 -> 3968 (floor 1002)
- [E-SEL-PAN] PASS (1137ms): Selected 1 after the pan away and after the pan back
- [E-SEL-FILTER] PASS (24238ms): Selected 6; hidden 4 under the filter and 0 after Clear
- [E-REFUSED] PASS (8366ms): refused click at CSS (624, 374): the named state shown, Selected 6 -> 6
- [E-GEN] PASS (17734ms): reopen: 6 dropped, a dataset was opened; source change: 1 dropped, the source file changed
- [E-KINDS] PASS (59838ms): multipolygon: 3 id(s) over 7 pixels; two pixels of id 0 gave Selected 1; point: 3 clicks, 3 ids; line: 3 clicks, 3 ids
- [E-EXPORT] PASS (14922ms): row scope "row scope: the whole file — every row the dataset contains" and 2000 rows with a selection and without
- [E-SCOPE] PASS (4339ms): export refused after the filter changed; no bundle directory, no staging debris
- [E-ASK] PASS (89139ms): the ask showed; Keep exporting left the 100k layer and the export ended success; Cancel and go on admitted filter-zoned, the old close_dataset row followed the outcome (cancelled)
- [E-ASK-STATEMENT] PASS (82127ms): the statement named D:\wt\g3\target\e2e-selection-out\ask-1796907954599\bundle, whose manifest.json exists; filter-zoned was admitted
- [E-ASK-TWO] PASS (160153ms): two statements, D:\wt\g3\target\e2e-selection-out\ask-1796908037204\bundle then D:\wt\g3\target\e2e-selection-out\ask-two-1796908114802\bundle, both manifests on disk; filter-zoned was admitted
- [E-STATUS-HEIGHT] PASS (44767ms): the canvas stayed 388 x 712 (A, B, C) and the bar 48 px; recorded, not asserted: A's canvas height 712; in B the bar's scrollHeight 47 against its clientHeight 47; the residency item present in B: true; inner size after the resize 880 x 800; inner size after the restore 1280 x 800
- [E-DBLCLICK] PASS (17534ms): a double-click zoomed (-0.8155298414577508 -> 1.1844701585422492), inspected nothing in Navigate and selected nothing in Select; a single click inspected id 836
- [selection] 18 PASS, 0 FAIL: E-SCENE=PASS E-CLICK=PASS … E-DBLCLICK=PASS
- [EXPORT-TODAY] SKIP: phase A's recorded observation (the form's Amendment 4 item 2); after B3 the reopen meets the open-during-export ask, which E-ASK and E-ASK-STATEMENT cover.

colour:
- [PB-E1] PASS (27267ms): coloured by zone through the Style tab (4 cases); legend agricultural | civic | industrial | residential | [P6 placeholder] No value | [P6 placeholder] Other; the dominant colour under each filter equals its swatch: agricultural 166,206,227,255; civic 31,120,180,255; industrial 178,223,138,255; residential 51,160,44,255; NULL 158,158,158,255
- [PB-E5] PASS (95ms): the saved project.spatial holds the match on zone with 4 cases, equal to the page's style document
- **[PB-E2] FAIL (23557ms): PB-E2: (ii) FAILED: waited 20000ms for the open section's .publish-columns; the last reading was null ; passed: (i) (iii) (iv) (v)**
- [PB-E3] PASS (2230ms): fill_color is the literal #4285f4; no legend; the layers lines went from 26 to 27 after the click; the dominant colour is 66,133,244,255
- [PB-E4] PASS (3778ms): 9 steps; the colour by step records the match on zone (4 cases) with the dependency zone: Utf8; the One colour step after it is the literal #4285f4
- Fixture sha256 after: unchanged (92ed800c…).
- Possible cause (my reading, not tested): the `.publish-columns` element the suite waits on (colour.mjs line 254) was absent in the open section. It may be missing from the re-pointed export flow, or it may only show after a click. I did not investigate further.

console:
- [HEADER'] PASS (14ms): expanded: standing header present with all 3 required phrases; collapsed: header (and .console-entries) absent from the DOM entirely (I9)
- [ECHO'] PASS (182ms): open_dataset request parses as JSON with exactly {skp, path, cancel_key, crs_assertion, identity}; crs_assertion/identity explicit null; label version "skp/0.14" === the entry's own parsed skp field (self-consistent, no hard-coded version anywhere in this suite)
- [TWOCMD'] PASS (234ms): both open_dataset AND describe entries present from the ONE openPath call; describe's request parses with exactly {skp, dataset}
- [HEXLIM'] PASS (3915ms): after a real pan: bbox 4x16-lowercase-hex (xmin=4143d932517d9467, ymin=413254c414617c23, xmax=4143d9a2647af3f8, ymax=413255a43a5c3b46), each verified quoted verbatim in the raw text; limit=null (digits-string-or-null, both allowed)
- [REFUSAL'] PASS (146ms): queryWithFilter("bogus_column_xyz = 1") refused skp.filter_unknown_column; .console-outcome reads "refused"; .console-refusal shows the SAME typed code + verbatim message the returned outcome itself carries (self-consistent)
- **[CLASSB'] FAIL (29ms): CLASSB': publishSummary then publishExportWithDestination returned {"status":"refused","message":"[P6 placeholder] The export was not run, because the view changed after the summary was shown. Nothing was written. Check the summary, then choose Export interactive map… again."}, expected {status:"name-taken"}**
- [CLASSC'] PASS (490ms): style.setFillColor #112233 -> a new class-A record_step entry (matching rows 0 -> 1) with outcome "ok"; no class-C entry with an ADR-022 owner
- [GROUP'] PASS (6459ms): 3 style edits -> window items (key, rows inside): ["single a:record_step x1","single c:[P6 placeholder] no API equivalent exi x1", …
- [COPYTRUNC'] PASS (110ms): NOT-REACHABLE (empirically confirmed, not just arithmetic): a near-cap crsAssertion.definitionJson (base catalog definition 1733 bytes, padded to exactly MAX_CRS_DEFINITION_BYTES=65536) driven through openPath rendered UNTRUNCATED at 66112 bytes < MAX_ENTRY_RENDER_BYTES=80000 …
- [UNCLASS'] PASS (38ms): .console-entry-unclassified count is 0 across the whole run so far (every group expanded first)
- [LABEL'] PASS (5126ms): the label parses with D = S + O and S > 0: "▾ Console — 162 actions (595 dropped: 595 of data requests, cancels and log lines; 0 of other entries)"
- [MEASURE'] SKIP: CONSOLE_MEASURE=1 is not set: MEASURE' is opt-in …
- [REGRESS'] PASS (329946ms): npm run e2e:regression exited 0 (293447ms); npm run e2e:admission exited 0 (36499ms); both attached to THIS run's own already-launched app (same fresh session)
- Possible cause (my reading, not tested): the same refusal text as in the selection suite's scope check. It fires because the summary digest differed from the one the CLASSB' step kept, or the scope-check changed between summary and export.

export-view:
- [E-CV-OPEN] PASS (4139ms): Current view is available after the first pixels, with no pan or zoom
- [E-CV] PASS (9113ms): A [2599220.1312058372, 1198329.1104816883, 2600340.0181676373, 1199522.7624529488], F [2599779.6096260287, 1199346.3530761313, 2602019.99390408, 1201734.30757609]; EV5 (recorded, not asserted): Z [2599779.6096260287, 1199705.8142497868, 2602019.99390408, 1202093.768749745] differs from F
- [E-CV-RESIZE] PASS (6992ms): F' [2599780.0746867373, 1198925.9364673186, 2602019.8486103383, 1201313.2404098392], R [2600095.2524544294, 1199127.1137658455, 2601704.670842646, 1201112.0631113122] at 1088x680
- [export-view] 4 PASS, 0 FAIL: E-CV-OPEN=PASS E-CV=PASS E-CV-RESIZE=PASS FIXTURES=PASS

command-bar:
- [OPEN] PASS (526ms): admitted; .working-canvas node stored for the identity checks
- [E-CTRLK] PASS (3929ms): Ctrl+K focused the bar; /lay, Tab, Enter flipped Layers' hidden; one layout.toggleLayers row; the map node is unchanged
- [E-SEARCH] PASS (2749ms): the plain text inspector listed its option on top of the map below the top bar, and ArrowDown then Enter flipped the Inspector; a label-only, upper-case text found Zoom to layer
- [E-HELP] PASS (1109ms): ? listed all 16 registry entries, every word and every chord label
- [E-BARFOCUS] PASS (2676ms): focus alone opened no list; Tab and Shift+Tab left the bar in one press; Escape closed the list, then returned the focus to the map region
- [E-REVEAL] PASS (5530ms): /export opened the Inspector and its Layer tab, expanded Export and focused .publish-open; no export started
- [E-SLASH] PASS (1123ms): / pressed from the map focused the bar with / in it; / typed in the Filter section's input stayed there
- [E-FIELD] PASS (1380ms): /filter @zo listed the field names (1); Tab put "zone" in double-quoted and removed the @; the list closed
- [E-AND] PASS (20263ms): A 4.4% non-bg (unfiltered 16.5%); A and B on: 0.00%, Applied the exact AND text, card B's commit added exactly one record_step row, at ok (Console after card A's wait: …)
- [E-REFUSE] PASS (15552ms): skp.filter_unknown_column shown by name in the bar; the cards and .filter-active unchanged; the map within 2 points (4.4% -> 4.4%)
- [E-TOOLONG] PASS (6417ms): card A (2098 bytes) admitted; card B refused skp.filter_too_long by name at 4209 combined bytes; A stays
- [E-ADV] PASS (6154ms): an expression beside a card that is on: the shell's line in the bar, nothing sent; the cards and .filter-active unchanged
- [E-PANEL] PASS (11054ms): with two cards, the panel's Apply left exactly one card holding its text; its Clear left none
- [E-SEL] PASS (28329ms): one feature selected with a Select click; the card switched off; the count is still 1
- The command-bar log has no "N PASS, M FAIL" summary line that my grep matched. Exit 0 and the 14 step lines are the evidence.

## Part two
Not started, under the brief's stop rule: a suite of part one ended red. The 11 mutations were not run and no patch was applied. The patches in mut2 and mutations.md were read only.

The two reds are at H and unmutated. They fail against the re-pointed flow, not because of a mutation. The mutation rows that target these steps are rows 7 and 8 (colour PB-E2) and none for CLASSB'. Rows 7 and 8 predicted PB-E2 would reach (i) and (iv). In the unmutated run PB-E2 (ii) already fails.

## For the reds: app.err.log and app.log
- No app.err.log exists in e2e/out.
- app.log is 0 bytes, copied as t-07-out-app.log and t-08-out-app.log; the last 40 lines are empty.
- The colour run's output was kept in D:/wt-data/g3-e2e-1210/t/t-07-colour.log. The step file is colour-console-ledger-1796908356250.json (t-07-out-…).

## Session logs
Copied as t-NN-session-<name> in D:/wt-data/g3-e2e-1210/t.
- session-1796906850.log (publish): no warn or error lines.
- session-1796907704.log (selection): one line:
  `1796907781313 warn tile-session-ended-source-changed: engine.source_changed: [P6 placeholder] the advisory source watcher ended this dataset's session (observed-change)`
- session-1796908296.log (colour): none.
- session-1796908390.log (console): none.
- session-1796908771.log (export-view): none.
- session-1796908822.log (command-bar): none.

## Steps 1, 3, 8, stops, pauses, df
- Step 1 (12:41:51Z):
  - HEAD was 92647defb5f57a9480f3b825c8e688e70f4e7fb8 and the porcelain was empty.
  - Both node_modules folders exist.
  - No spatial process ran and 0 rows were listening on 5180 or 9223.
  - The fixtures' sha256 matched fixtures-first-part.txt; none missing or new. The five folders in that directory were not hashed.
  - There were 2006 session logs before. Names are in session-names-before.txt.
  - df before: C: 46903 MB free, D: 64060 MB free.
- Step 3: all three builds were exit 0 with the porcelain empty.
  - bundle-viewer build: t-02.
  - shell build: t-03, 5.64 s.
  - verify-bundle with --locked: t-04, 22.20 s.
- Pauses: none. D:/wt-data/port-1130 was empty before every launch (no PAUSE), so no ACK was written.
- Stopped leftovers, each created after its run started, with a command line holding wt\g3 or wt-targets/g3. The first one is logged in stopped-05.txt and the rest in stopped-06.txt, stopped-08.txt, stopped-09.txt and stopped-10.txt; these are cmd.exe, node.exe and spatial-ide-shell.exe, one spatial-ide-shell.exe each. I did not make stopped-07.txt, because the colour run left nothing.
  - After publish, console, export-view and command-bar, the log said the app was left running. I stopped five or six processes each time (six listed in stopped-NN.txt: cmd, node, cmd, node, vite node, spatial-ide-shell). For publish a stop with taskkill left cmd 55756 and 79624 already gone.
  - Selection left them too; its app was stopped through stop.ps1.
  - After colour I found no leftover.
  - After every run no spatial-ide-shell.exe ran and nothing listened on 5180 or 9223.
  - msedgewebview2.exe processes remained; they are not on my allowed name list, so I left them.
- df at boundaries (free MB, C: / D:):
  - 12:41, before: 46903 / 64060.
  - After builds: 46902 / 64036.
  - After publish: 46888 / 63335.
  - After selection: 46882 / 63203.
  - After colour: 46877 / 63200.
  - After console: 46866 / 63178.
  - After export-view: 46866 / 63166.
  - After command-bar and at step 8: 46854 / 63151.
  - Both stayed above the floors.
- Step 8:
  - HEAD is still 92647defb5f57a9480f3b825c8e688e70f4e7fb8.
  - No patch was applied and the porcelain is empty.
  - The fixtures' hashes were diffed before and after: identical (*.parquet and *.json).
  - Top-level folders under D:/wt-data/g3-e2e-1210/tmp: node-compile-cache, spatial-store-T0RBSl, spatial-store-j6v1gm, spatial-store-pxd8mk, spatial-store-sYrXZN, spatial-store-x9AMIN.
  - The colour run's store spatial-colour-VQmYO3 (printed as "kept") is not in that listing. I did not look for it.
  - Nothing removed.

## Departures from the brief
- Step 6 for each run: I used a script of my own, stop.ps1 in my folder, to list and stop the qualifying processes (name, command line and creation time as in the brief). The listing before the first kill was done once by hand for publish. I did not use the left-NN.txt background loop; the logs said the app was left running (publish, selection, console, export-view, command-bar), and for colour I checked the process list and ports directly.
- Out-file copies per run: the copy script copies every file in e2e/out under that run's name if absent, so unchanged older files appear in later t-NN-out- copies.
- The nested regression and admission runs inside console were not separate part-one suites; their step lines are not in the report except as REGRESS'.
- The selection and console runs did not need a warm-up.
- I did not read any transcript, background output file, or file under the OS temp folder.

## Files read
- D:/wt-data/g3-p2b-1210/pb/mutations.md and its folder listing (mut2 file names).
- D:/wt-data/m5a-series2-ref/fixtures-first-part.txt.
- frontends/shell/e2e/README.md, selected sections; package.json scripts; publish.mjs lines 191-216.
- The session-log folder names, my own logs, and fixtures' names and hashes.

All logs are under D:/wt-data/g3-e2e-1210/t (t-01-before.txt to t-10-command-bar.log, rc-NN.txt, start-NN.txt, stopped-NN.txt, m-NN-hold.txt, fixtures-before.sha and fixtures-after.sha).

No call was refused.
