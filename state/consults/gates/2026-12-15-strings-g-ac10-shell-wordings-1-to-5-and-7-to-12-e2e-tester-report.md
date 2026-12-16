G-AC10 SHELL E2E AT 3aa61263: PASS; build rc 0; attributes PASS rc 0 (PA-E1 PASS, PA-E3 PASS); warm-up one; audit line none printed; fixtures unchanged; worktree clean

Model: I am Sonnet 5.5 (claude-sonnet-5-5) per my environment note. There was no model override and no context handoff. No token figures are at hand.

Four failure classes for this harness:
- Interface: the suite launched the real app through its own `npm run e2e:attributes` entry, with `tauri dev` on the debug exe.
- Result claims: every claim below points to a log in D:/wt-data/gac10s-e2e-1215.
- Operator lines: they describe this run at HEAD 3aa61263.
- Assertions: PA-E1 and PA-E3 each reached their assertion and printed PASS.

## Before (t-01-before.txt)
- HEAD was 3aa61263de73e4f234ce77d5eaf34534cf14241b and the porcelain was empty.
- df: C: 42115 MB free, D: 219843 MB free.
- No spatial-ide-shell.exe was running and 0 LISTENING rows were on 5180 or 9223.
- e2e/out did not exist.
- The log folder held 2257 names, saved in t-02-logs-before.txt.
- Newest file in dist: 2026-12-15 13:45:45.
- No PAUSE file existed, so there was no ACK and no pause.
- Fixtures (name, size, sha256):
  - attributes-multitype.parquet, 610134 bytes, afbd4b909a22a416f88002dcbd81edf3117a642141954724eac4cc41c459a1d2
  - attributes-multitype.oracle.json, 5971 bytes, 29e54fec6fcb583f2c23fe6767390236724d930452660d24b39590c519f03a75
  - filter-zoned.parquet, 409872 bytes, 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46

## Build (t-03-debugbuild.log)
- Exit code 0, ending with `Finished dev profile [unoptimized + debuginfo] target(s) in 14m 18s`.
- Last lines (verbatim): `Compiling spatial-ide-shell v0.1.0 (D:\wt\gac10s\frontends\shell\src-tauri)`, `Compiling spatial-engine v0.0.0 (D:\wt\gac10s\engine)`, `Compiling spatial-kernel v0.0.0 (D:\wt\gac10s\kernel)`, then `Finished`, then `rc=0`.
- Exe: 92572672 bytes, 2026-12-15 15:39:24 +0100.
- After the build, HEAD and the porcelain were unchanged, and C: had 42085 MB free and D: 204932 MB.
- Hold (m-03-hold.txt): `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:69236 also=bash.exe:69396 (commands started from now on inherit it; release when done)`, then `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:69236 affinity=FF (cores 0-7)`. Before the hold there were 20 MACHINE_WAITING lines, which name only SpatialIDE's own turn.

## Warm-up: one
- The first start, t-04-attributes.log, ended at the attach wait before any step line. The log says `Error: attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms -- see e2e/out/app.log`, followed by `rc=1`.
- Its store line was `e2e: the launched app's store is D:\wt-data\gac10s-e2e-1215\tmp\spatial-store-w2xDCS (fresh)`.
- e2e/out/app.log was 0 bytes after it.
- Step 6 after that start: 0 LISTENING rows on 5180 and 9223, no spatial-ide-shell.exe, and no process whose command line holds gac10s.
- The cargo, node and cmd processes that were running belonged to others, and I stopped none of them.
- Hold for this start: m-04-hold.txt, a HOLD line and a RELEASED line with 18 MACHINE_WAITING lines.

## The suite's run (t-05-attributes.log)
- Exit code 0.
- Store line (verbatim): `e2e: the launched app's store is D:\wt-data\gac10s-e2e-1215\tmp\spatial-store-ksatjE (fresh)`.
- Hold (m-05-hold.txt, verbatim): `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:21584 also=bash.exe:21740 (commands started from now on inherit it; release when done)` and `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:21584 affinity=FF (cores 0-7)`.
- Step lines (verbatim):
  - `[PA-E1] notch 0: canvas {"left":266,"top":40,"width":668,"height":712}, cell 23.9 x 23.5 px, fitted from [222@(698,205) 30@(501,396) 34@(601,396) 26@(410,396) 38@(696,396) 42@(792,396) 325@(410,91) 329@(506,91)], aimed 242@(625,184) 240@(577,184) 241@(601,184) 263@(577,161) 264@(601,161)`
  - `[PA-E1] PASS (12839ms): 2 oracle ids (242 at notch 0, 240 at notch 0) reached by click showed the oracle's values in declared order, a NULL zone as the marker, in 12 hovers`
  - `[PA-E3] PASS (120884ms): unfiltered clicks showed ["No value recorded","residential","industrial"]; ids ["158","20","22","247","335","337"] each read the same zone again under id = N; under zone = 'residential' 3 clicks all showed residential`
  - `[attributes] fixtures hash-identical before and after: attributes-multitype.parquet afbd4b909a22, attributes-multitype.oracle.json 29e54fec6fcb, filter-zoned.parquet 92ed800ccbcc`
  - `[attributes] 2 PASS, 0 FAIL: PA-E1=PASS PA-E3=PASS`
- The log also holds many `[hover-barrier]` lines, which I did not repeat here.
- The PA-E1 PASS line does not print the not-projected line naming `d32` or the NULL marker text. The suite asserts them inside the step.
- The unfiltered PA-E3 clicks showed the text "No value recorded" as one of the zone values. That is probably New 4's NULL marker. I did not compare it with New 4's byte value, which is outside this brief.
- Audit log: none printed. Neither log has a line naming an audit log. The value I set was D:/wt-data/gac10s-e2e-1215/audit/publish.jsonl. That folder was empty after the run.
- app.log: 0 bytes before and after both starts, so there are no warn or error lines to quote. It is copied as t-04-out-app.log and t-05-out-app.log.
- Store files, from t-05-store-*:
  - history.jsonl, 8 lines
  - locations.json, 1 line
- The first start's store, spatial-store-w2xDCS, was also left under tmp.

## Log folder
- One new name after the runs: session-1797348813.log.

## Processes stopped
- After the suite exited it left its app running. The tree's root was cmd.exe 84864, running `npx tauri dev --config D:\wt\gac10s\frontends\shell\e2e\out\tauri.e2e.conf.json`.
- Before stopping it I listed the tree by command line:
  - cmd.exe 84864 and 77852
  - node.exe 63392 (npx), 30224 (tauri.js) and 61668 (vite)
  - spatial-ide-shell.exe 80592 (`D:/wt-targets/gac10s\debug\spatial-ide-shell.exe`)
- Stopped with one `taskkill //T //F //PID 84864`, which ended 19 processes. The output is in t-07-taskkill.txt.
- Afterwards no spatial-ide-shell.exe ran, 0 LISTENING rows were on 5180 and 9223, and no process whose command line holds gac10s remained.

## After (step 7)
- Fixtures: same names, sizes and sha256 as before (diff empty, t-06-fixtures-after.txt).
- HEAD was unchanged and the porcelain empty.
- df: C: 42141 MB free, D: 203591 MB free. Both were above their floors at every boundary.
- Newest file in dist: 2026-12-15 13:45:45, the same as step 1, so no build wrote there.
- Nothing was removed. The target, tmp and both stores are left for the custodian.

## Files I wrote (all in D:/wt-data/gac10s-e2e-1215)
- t-01-before.txt, t-02-logs-before.txt, t-03-debugbuild.log, t-04-attributes.log, t-05-attributes.log
- t-04-out-app.log, t-04-out-tauri.e2e.conf.json, t-05-out-app.log, t-05-out-tauri.e2e.conf.json
- t-05-store-history.jsonl, t-05-store-locations.json, t-06-fixtures-after.txt, t-07-taskkill.txt
- m-03-hold.txt, m-04-hold.txt, m-05-hold.txt
- The suite itself wrote e2e/out/app.log and tauri.e2e.conf.json in the worktree. Both are untracked or ignored, and the porcelain stayed empty.
- tmp/spatial-store-w2xDCS, tmp/spatial-store-ksatjE and tmp/node-compile-cache

## Departures from the brief
- The brief asked for the report at state/consults/gates/2026-12-15-strings-g-ac10-shell-wordings-1-to-5-and-7-to-12-e2e-tester-report.md. I wrote no report file, because my rules say the report is the final message. The custodian files it.
- Both hold calls started with `ls e2e/out` ahead of the hold line, in the same command.
- I listed the log folder by name only and saved the listing to a file. I counted its rows for the report.
- t-04-out-tauri.e2e.conf.json is a small file the suite wrote. I copied it as part of "each file the run wrote".
- The first start's attach wait coincided with other work holding the machine (the build had waited behind another turn). I did not look into why app.log stayed empty. The brief names the warm-up as the expected reading.

No call was refused.
