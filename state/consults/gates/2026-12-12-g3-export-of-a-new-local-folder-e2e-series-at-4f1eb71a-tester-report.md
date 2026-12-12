# G3 (cut/g3-export-of-a-new-local-folder): the e2e series at 4f1eb71a, tester report

*Filed by the custodian. The report of the tester (Sonnet), G3's e2e series once at the final head 4f1eb71a (ADV-2026-12-12-05 item 4); by the facts script its first call was at 2026-12-12T03:43:52.715Z and its last at 2026-12-12T04:12:17.612Z, on claude-sonnet-5-5 alone, its calls Bash 94, SubagentHandback 1; the 47 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the script lists 8 of its commands as naming the fixtures folder under the main checkout's target, which its brief let it list and hash in place. Received before 2026-12-12T04:13:05Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (13662 bytes, sha256 fe9fd7c774b47ad7e1c0a7cb1fd37f9be6cfc78b616b193e03ab2bf4a5cf9d20). Nothing is changed. The custodian checked its claims against its own folder: each end file reads exit 0, and the step lines are as quoted. Under e2e:publish its "04:50:06" is a slip for 03:50:06, as its end file and its own parenthesis say.*

---

G3 E2E SERIES AT 4f1eb71a: 6 of 6 green; red none; VOID none; warm-up up

Model: Sonnet 5.5, no override, no context handoff. Times are UTC. The folder t below is D:/wt-data/g3-e2e4-1212/t.

Four failure classes for this harness:
- The harness uses the product's own interface. The suites drive the real app through CDP on port 9223, and publish uses the dev-only export seam that its header names.
- Every result claim below points to a log in t.
- No results file was written. The step lines are byte-copied from the suite logs, with long ones cut with `…`.
- Each suite exited 0 after reaching its assertions. The assertion lines are in the logs.

**Step 1 (before)**
- HEAD was 4f1eb71ae3e0dd6b5bc45eed688ad6fb70ae06c6 and the porcelain was empty. node_modules existed in frontends/shell and renderer/bundle-viewer. File: t-01-before.txt.
- df -m: C: 45764 MB free, D: 131315 MB free.
- Exe before: sha256 94888601f70400550acb5854d8d02fe05c5b54bfb998a1057b8490a671f352cd, 92040704 bytes, 2026-12-12 02:52:19.37 +0100.
- Overlay sha256 71f983bb5c50758ced7a233b2532ff98c426a55a9f506e933ca5d51300a73094.
- Fixtures: 100 files hashed. The 28 top-level files are identical to fixtures-first-part.txt (diff empty). The sorted lists before and after the series are identical.
- No process matched the step 2 check. PAUSE did not exist before any launch.

**Builds** (each in its own hold, PREFIX set, porcelain 0 after each)

| Build | Command | Exit | End | Log |
|---|---|---|---|---|
| 1 | `npm --prefix renderer/bundle-viewer run build` | 0 | 03:44:57 | t-02-build-viewer.log, 500 B |
| 2 | `npm --prefix frontends/shell run build` | 0 | 03:45:38 | t-03-build-shell.log, 2936 B |
| 3 | `cargo build --locked -p spatial-kernel --example verify-bundle` | 0 | 03:46:25 | t-04-build-example.log, 211 B |

- Build 1 started about 03:44; I didn't note the exact start.
- Build 2 started at the time in note-start-b2.txt.
- Build 3 took 39.14s.

**Warm-up** (t-05-warm.log, 1716 B)
- Noted time 03:46:30. The launch started at 03:46:38 and the log was created by 03:46:46.
- It compiled with 0 errors (spatial-engine, spatial-ide-shell, spatial-kernel; "Finished ... in 2m 22s").
- The port answered 200 by 03:49:13. The exe was rebuilt at 04:49:00 +0100, which is 03:49:00Z, after the noted time.
- Exe after: sha256 f05db78862e1c2045f7c6c1caae0bc9369bb579232c3d725d6d45c4bfc44b17a, 92020736 bytes, 2026-12-12 04:49:00.425 +0100.
- The overlay sha256 is unchanged before and after.
- I stopped pid 68872 (node npx-cli.js tauri dev --config e2e/out/tauri.e2e.conf.json), created 2026-12-12T04:46:38.928+01:00, with `taskkill /T /F`. 17 processes ended (t-06-stopped.txt). Its parent was my own bash.
- After the warm-up, no spatial-ide-shell.exe ran and nothing listened on 5180 or 9223. df: C: 45755 MB, D: 132947 MB.
- The log's last 20 lines are vite ready on http://localhost:5180/, "Running DevCommand", the Compiling lines, Finished in 2m 22s, `Running D:/wt-targets/g3\debug\spatial-ide-shell.exe`, "session log: C:\Users\<user>\AppData\Local\dev.spatialide.shell\logs\session-1797047348.log" and "data-plane expected origin (config mirror): http://localhost:5180". No warm-up step ran.
- The warm session log went to the real per-user logs folder even though LOCALAPPDATA was set. I did not read it.

**Suites**
- All six reused the warm-up's exe (sha256 f05db788…, unchanged after every suite, so none rebuilt it).
- The overlay was rewritten by each suite. Its sha256 stayed 71f983bb…. Porcelain was 0 after each.
- Each suite's app was stopped afterward and the check was clean. The df lines are at the end.

1. **e2e:publish**: exit 0, 03:49:45 to 04:50:06 (end-07.txt reads 03:50:06, and the run took about 21 s). Log t-07-publish.log, 3011 B.
```
[OPEN] PASS (668ms): admitted; the summary and the export seam are registered (dataset-scoped) and the open Export section shows a summary
[APPROVED'] PASS (2870ms): summarised+exported; bundle verified (2000 rows, 1 partitions); 2 audit lines (intent+outcome success, approval_route shell-picker, destination "D:/wt/g3/target/e2e-publish-out/approved-1797047400116-143766/bundle", no credential needle)
[TAKEN'] PASS (34ms): name-taken; no audit line added; the existing folder holds its one file, byte for byte
[CHANGED'] PASS (255ms): summary-changed on the kept digest; no destination, no .staging-* debris under D:\wt\g3\target\e2e-publish-out\changed-1797047403019-685876; audit pair intent+outcome refused, ApprovalRefused, shell-picker
[FILTERED'] PASS (3012ms): filter_scope equals WHOLE_FILE_FILTER_SENTENCE under whole-file with the filter on; manifest.operation.filter={"kind":"whole-file"}; bundle rows=2000 == full dataset (2000) both by the manifest's own claim and the reader's independent decode -- the filter did not leak
```

2. **e2e:selection**: exit 0, 03:50:32 to 04:00:00. Log t-08-selection.log, 14366 B. The suite's own summary line:
```
[selection] 18 PASS, 0 FAIL: E-SCENE=PASS E-CLICK=PASS E-CLICK-FAST=PASS E-SELECT=PASS E-NODRAG=PASS E-ZOOMSEL=PASS E-SEL-PAN=PASS E-SEL-FILTER=PASS E-REFUSED=PASS E-GEN=PASS E-KINDS=PASS E-EXPORT=PASS E-SCOPE=PASS E-ASK=PASS E-ASK-STATEMENT=PASS E-ASK-TWO=PASS E-STATUS-HEIGHT=PASS E-DBLCLICK=PASS
```
The per-step PASS lines are in the log. The export, ask and scope ones that matter for G3:
```
[E-EXPORT] PASS (15190ms): row scope "row scope: the whole file — every row the dataset contains" and 2000 rows with a selection and without
[E-SCOPE] PASS (4314ms): export refused after the filter changed; no bundle directory, no staging debris
[E-ASK] PASS (96301ms): the ask showed; Keep exporting left the 100k layer and the export ended success; Cancel and go on admitted filter-zoned, the old close_dataset row followed the outcome (cancelled)
[E-ASK-STATEMENT] PASS (88069ms): the statement named D:\wt\g3\target\e2e-selection-out\ask-1797047700500\bundle, whose manifest.json exists; filter-zoned was admitted
[E-ASK-TWO] PASS (154500ms): two statements, D:\wt\g3\target\e2e-selection-out\ask-1797047788876\bundle then D:\wt\g3\target\e2e-selection-out\ask-two-1797047864557\bundle, both manifests on disk; filter-zoned was admitted
```
The log ends with `[EXPORT-TODAY] SKIP: phase A's recorded observation (the form's Amendment 4 item 2) ...`. I did not cut the other step lines; they are in the log.

3. **e2e:colour**: exit 0, 04:00:28 to 04:01:21. Log t-09-colour.log, 3093 B. Summary lines (PB-E1 cut):
```
PB-E1  PASS    coloured by zone through the Style tab (4 cases); legend agricultural | civic | industrial | residential | [P6 placeholder] No value | [P6 placeholder] Other; the dominant colour under each filter equals its swatch: …
PB-E5  PASS    the saved project.spatial holds the match on zone with 4 cases, equal to the page's style document
PB-E2  PASS    bundle D:\wt-data\g3-e2e4-1212\tmp\spatial-colour-bundle-sPZSCE\bundle; (i) the summary names zone; (ii) the section shows the summary's line; (iii) the manifest publishes zone; (iv) style.json carries the match; (v) the viewer draws the legend's colours
PB-E3  PASS    fill_color is the literal #4285f4; no legend; the layers lines went from 26 to 27 after the click; the dominant colour is 66,133,244,255
PB-E4  PASS    9 steps; the colour by step records the match on zone (4 cases) with the dependency zone: Utf8; the One colour step after it is the literal #4285f4
```
This suite closed its own app, so there was no leftover to stop.

4. **e2e:console**: exit 0, 04:01:37 to 04:08:01. Log t-10-console.log, 21033 B. Summary: HEADER', ECHO', TWOCMD', HEXLIM', REFUSAL', CLASSB', CLASSC', GROUP', COPYTRUNC', UNCLASS' and LABEL' PASS; REGRESS' PASS (e2e:regression exit 0 in 288496ms, e2e:admission exit 0 in 65135ms, both attached to this run's app). The one SKIP:
```
MEASURE'    SKIP    CONSOLE_MEASURE=1 is not set: MEASURE' is opt-in (section 6 of the Console form, governance/forms/frontends/CONSOLE-STREAM-LANE-PREREGISTRATION.md) and runs after the human's sitting
```
Full-length step lines are in the log. Two examples:
```
LABEL'      PASS    the label parses with D = S + O and S > 0: "▾ Console — 163 actions (595 dropped: 595 of data requests, cancels and log lines; 0 of other entries)"
REGRESS'    PASS    npm run e2e:regression exited 0 (288496ms); npm run e2e:admission exited 0 (65135ms); both attached to THIS run's own already-launched app (same fresh session)
```

5. **e2e:export-view**: exit 0, 04:08:16 to 04:08:53. Log t-11-export-view.log, 1127 B.
```
[E-CV-OPEN] PASS (4179ms): Current view is available after the first pixels, with no pan or zoom
[E-CV] PASS (8890ms): A [2599220.1312058372, 1198329.1104816883, 2600340.0181676373, 1199522.7624529488], F [2599779.6096260287, 1199346.3530761313, 2602019.99390408, 1201734.30757609]; EV5 (recorded, not asserted): Z [2599779.6096260287, 1199705.8142497868, 2602019.99390408, 1202093.768749745] differs from F
[E-CV-RESIZE] PASS (6986ms): F' [2599780.0746867373, 1198925.9364673186, 2602019.8486103383, 1201313.2404098392], R [2600095.2524544294, 1199127.1137658455, 2601704.670842646, 1201112.0631113122] at 1088x680
[export-view] 4 PASS, 0 FAIL: E-CV-OPEN=PASS E-CV=PASS E-CV-RESIZE=PASS FIXTURES=PASS
```

6. **e2e:command-bar**: exit 0, 04:09:07 to 04:11:12. Log t-12-command-bar.log, 5932 B. Summary: OPEN, E-CTRLK, E-SEARCH, E-HELP, E-BARFOCUS, E-REVEAL, E-SLASH, E-FIELD, E-AND, E-REFUSE, E-TOOLONG, E-ADV, E-PANEL, E-SEL and FIXTURES all PASS, with no SKIP. The last two:
```
E-SEL         PASS    one feature selected with a Select click; the card switched off; the count is still 1
FIXTURES      PASS    filter-zoned.parquet sha256 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46 -> 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46
```
The log ends "This run launched the app; it stays RUNNING on CDP port 9223."

**Session logs** (copied to t as t-NN-session-*; I searched all for ` warn ` and ` error `)
- session-1797047396.log (publish): no lines.
- session-1797047447.log (selection): one warn, verbatim:
  `656:1797047521010 warn tile-session-ended-source-changed: engine.source_changed: [P6 placeholder] the advisory source watcher ended this dataset's session (observed-change)`
- session-1797048042.log (colour), session-1797048108.log (console), session-1797048510.log (export-view), session-1797048562.log (command-bar): no lines.
- The warm-up's session-1797047348.log was not copied or read.
- Also copied to t as t-NN-out-*: the verify-approved and verify-filtered files, selection-scratch.parquet, the colour-console-ledger, the console, admission and regression render-traces, the command-bar results, and the overlay copies.

**Stopped processes** (all matched the three conditions: name, command line under wt\g3 or wt-targets/g3, created after the noted time)
- Warm-up: pid 68872 as above.
- After publish, selection, console, export-view and command-bar the app was left running, as the log's last line or the loop said. I stopped the whole tree each time with `taskkill /T /F` on the root `cmd.exe /c "npx tauri dev ..."`. The roots were 53260, 54004, 33240, 26588 and 44072. Each tree held the node npx, the tauri.js node, the vite node (5180), the spatial-ide-shell.exe and its msedgewebview2 children. Listings with pids, creation times and command lines are in stopped-07.txt, stopped-08.txt, stopped-10.txt, stopped-11.txt and stopped-12.txt.
- The colour suite closed its own app.

**Step 7**
- HEAD 4f1eb71a (full hash 4f1eb71ae3e0dd6b5bc45eed688ad6fb70ae06c6). Porcelain empty.
- Fixtures: the sorted lists before and after are identical (FIX-SAME).
- df -m at the end: C: 45737 MB free, D: 132782 MB free. At every boundary C: stayed at or above 45709 MB and D: at or above 131172 MB.
- The exe in the target is sha256 f05db78862e1c2045f7c6c1caae0bc9369bb579232c3d725d6d45c4bfc44b17a, built 04:49:00 +0100 (the warm-up's build). The overlay is unchanged.
- Nothing runs and nothing listens on 5180 or 9223.
- I removed D:/wt-data/g3-e2e4-1212/warm with `rm -rf`; `ls` then reports "No such file or directory".

**Files read**
- The step 1 files: fixtures-first-part.txt and the fixtures listing and hashes.
- package.json (script list), the first 30 lines of frontends/shell/e2e/publish.mjs, and the listing of frontends/shell/e2e.
- My own folder.
- The suites' own logs: the verify-approved and verify-filtered files and the other copies of the e2e/out files I made, plus session logs by grep for warn and error lines only.

**Departures from the brief**
1. I read only the publish suite's header and the directory listings, not the other five suites' headers or the README section "The store of a launched app".
2. In the leftover step, the 18-iteration loop was run once (after selection). For the other suites I read the log's last line, listed processes with `tasklist` and `netstat`, then stopped the trees with my script stop.sh. For colour I only checked that nothing was left, and I did not run the loop.
3. Before the console suite I put the process check (chk.sh) inside the background launch call, so I could not see its output. The prior step's check, about 10 seconds earlier, was clean.
4. For the warm-up I did not make the separate (a)/(b) pid log beyond t-06-stopped.txt. The timestamp in note-warm.txt is 03:46:30.
5. The suites' own overlay write changes the overlay file's mtime each time, but not its hash.
6. The warm-up's session log went to the real per-user logs folder despite LOCALAPPDATA. I did not open the real audit log.

REPORT PATH: state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-e2e-series-at-4f1eb71a-tester-report.md

No call was refused.
