# The reload piece's M-E1b alone at c166343b: as predicted; E-1 fails at the reopen after the second reload

*Filed by the custodian. The report of the tester (Sonnet), the reload piece's M-E1b alone at c166343b under the corrected patch (ADV-2026-12-11-07): a warm-up build, then the project suite once, on port 5180; by the facts script its first call was at 2026-12-11T04:42:42.918Z and its last at 2026-12-11T04:48:17.129Z, on claude-sonnet-5-5 alone, its calls Bash 36, SubagentHandback 1; the 18 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the 4 calls the script lists as naming the main checkout name its fixtures folder, which the brief lets it list and hash in place. Received before 2026-12-11T04:48:54Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (8281 bytes, sha256 4a999744bfdbc9f82d97b64e1f017317b92739f496613c945b38992c72df489f). Nothing is changed.*

*Run under `state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-07-the-reload-pieces-m-e1b-the-patch-corrected-in-one-token-alone-once-no-cargo-check-no-amendment-now.md`. The app left in the build folder is the mutated one, as the report records (item 6).*

---

RELOAD M-E1b AT c166343b: as predicted

Model observed: Sonnet 5.5 (claude-sonnet-5-5). No override, no context handoff. Usage figures: none at hand.

Four failure classes for this harness:
- Interface: the suite's own `npm run e2e:project` and the launcher's own `tauri dev` command, with the overlay unchanged.
- Results: every claim below points to a file in t/ (D:/wt-data/reload-e1b2-1211/t).
- Operator lines: the step lines are copied verbatim from the log of this run.
- Assertion: the run reached E-1's assertion and E-1 failed there, so the measurement test did reach its assertion.

**Warm-up (step 4)**
- Patch applied, then diff against H saved to t-02-diffH.txt. It holds the one changed line alone: `Some(opened.dataset.as_str().to_string())` became `None::<String>` for the Opened arm in open_project.
- Noted time 2026-12-11T04:43:13Z. Launch in hold, 60 minutes. The log began 04:43:32Z and the build was Finished with the port up at 04:46:10Z. It compiled, and the error count was 0.
- The port answered 200 at 04:46:10Z.
- Exe before: sha256 69fef9efe8c7a6f12a192ea9f04bbb4dcb1d9fb9527d6eb3a9f87008adbdc818, 91993088 bytes, 05:02:20 +0100.
- Exe after: sha256 8ea633d0a5534e5b0ef92593e553ae8201508cb84408ba5a6363b219ded6ec2b, 91992576 bytes, 2026-12-11 05:46:00 +0100 (04:46:00Z). This is the mutated build.
- Overlay sha256 before and after: 71f983bb5c50758ced7a233b2532ff98c426a55a9f506e933ca5d51300a73094.
- Stopped one tree: node.exe pid 48836, created 05:43:24 local, parent 52960 not a tauri node. Command line: `node npx-cli.js tauri dev --config e2e/out/tauri.e2e.conf.json`. The log is t-04-stopped.txt. `taskkill /T /F` ended 17 processes in the tree, which included spatial-ide-shell.exe pid 83984, cargo, vite and npm. All were mine, created after the noted time.
- Warm log: 1238 bytes, t-03-warm.log. Last 20 lines (masked), after the tool banner:
```
     Running BeforeDevCommand (`npm run dev`)

> spatial-ide-shell@0.1.0 dev
> vite

  VITE v6.4.3  ready in 518 ms

  ➜  Local:   http://localhost:5180/
  ➜  Network: use --host to expose
     Running DevCommand (`cargo  run --no-default-features --color always --`)
        Info Watching D:\wt\reload\frontends\shell\src-tauri for changes...
   Compiling spatial-ide-shell v0.1.0 (D:\wt\reload\frontends\shell\src-tauri)
    Building [=======================> ] 569/571: spatial…  Building [=======================> ] 570/571: spatial…
    Finished (profile link, truncated)
     Running `D:/wt/reload-target\debug\spatial-ide-shell.exe`
[spatial-ide-shell] session log: <profile>\AppData\Local\dev.spatialide.shell\logs\session-1796964368.log
[spatial-ide-shell] data-plane expected origin (config mirror): http://localhost:5180
```
- The launch call ended with exit 1, which is the kill. After it: no spatial-ide-shell.exe and nothing listening on 5180 or 9223.
- The warm-up app's session log, session-1796964368.log, went to the real <profile>\AppData\Local\dev.spatialide.shell\logs even though LOCALAPPDATA was set to the warm-store. I did not open it. This is a fact for the custodian: the app does not follow the env variable for its log folder.

**Suite (step 5)**
- Command: `PREFIX timeout 2400 npm run e2e:project` (PREFIX = CARGO_TARGET_DIR=D:/wt/reload-target and TMP/TEMP=D:/wt-data/reload-e1b2-1211/tmp), in a 30-minute hold.
- Noted time 2026-12-11T04:46:37Z. Ended 04:47:28Z. Exit code 1. The log is t-07-project.log, 4294 bytes, and the exit code and end time are in t-07-rc.txt.
- The exe was reused: sha256, size and time are unchanged from after the warm-up, so it was not rebuilt after the suite's launch began. The overlay is the same file by hash. Its mtime changed to 05:46:45 +0100 because the suite's launcher rewrites it.
- Step lines (verbatim, masked):
```
[OPEN] PASS (5162ms): admitted; the Save control and the first pixels are there
[CLAUSES] PASS (7501ms): three clauses, the second off; the Filter section reads Applied: ("zone" = 'residential') AND ("zone" IS NOT NULL); their 4 record_step rows reached ok
[STYLE] PASS (3525ms): opacity 0.37 and colour #112233 committed; their record_step rows reached ok
[POSE] PASS (3276ms): camera set to centre (2600900.3333333335, 1200900.2857142857), zoom -0.8571428571428572
[SAVE] PASS (102ms): answered "asked"; the folder holds project.spatial alone (2497 characters); spatial://project/782fbfd7f9a844af38d1bd3f2936f742
[READBACK-FILTER] PASS (0ms): the file holds the three clauses in order, the second off, and the filter ("zone" = 'residential') AND ("zone" IS NOT NULL)
[READBACK-STYLE] PASS (0ms): the file's style holds the fill colour #112233 and the applied opacity 0.37
[READBACK-VIEW] PASS (0ms): the file's view holds the pose's patterns: centre 4143d7e22aaaaaab, 4132530449249249, zoom bfeb6db6db6db6dc
[SECOND-SAVE] PASS (62ms): answered "not-asked"; the second folder stays empty; the first folder's project.spatial still reads back
[INSIDE-OPEN] PASS (5601ms): the copy under "parcels.parquet" in the third folder was admitted
[INSIDE-SAVE] PASS (67ms): answered "asked"; the third folder holds project.spatial and the copy; spatial://project/2fc8a8ccf1cb82232291a449ebffcefa
[NOTICE-S18] PASS (9ms): the save notices hold S18's text once; the dataset entry's locators read machine-recorded
[E-1] FAIL (6661ms): E-1: the reopen of the fourth folder after the second reload answered "skp.project_open_elsewhere", expected "admitted"
```
- E-1's line is whole as shown above.
- The suite reported the fixture sha256 after as unchanged: 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46.
- The patch was reversed right after the suite ended. This matches the predicted end exactly: exit 1, the twelve other steps pass, E-1 fails with project_open_elsewhere after the second reload.

**Session logs**
- New: session-1796964413.log (the suite's), 585 lines, copied to t-08-session-session-1796964413.log. It has zero lines with ` warn ` or ` error `.
- The warm-up's session-1796964368.log was not read.
- Out files copied: t-08-out-project-console-ledger-1796964447750.json and t-08-out-tauri.e2e.conf.json. Nothing in e2e/out was moved or deleted.

**Step 1 (t-01-before.txt)**
- HEAD was H and the porcelain was empty. Both node_modules folders exist.
- df before: C: 46441 MB, D: 38634 MB.
- Patch: 689 bytes, sha256 606f0f5f…169ee70, which matches.
- Fixtures: all 28 top-level files match fixtures-first-part.txt. The full hash list is in fix-before.txt.
- Session logs before the warm-up: the list ended at session-1796961748.log, after 11 earlier ones, all in t-01-before.txt.

**Step 7**
- `git diff H -- frontends/shell/src-tauri/src/commands.rs` is empty, the porcelain is empty, and HEAD is H.
- Fixtures' sha256 are identical before and after (diff of the sorted lists is empty).
- df at each boundary:

| Boundary | C: (MB free) | D: (MB free) |
|---|---|---|
| Before | 46441 | 38634 |
| After warm-up | 46439 | 38534 |
| Before suite | 46439 | 38534 |
| After suite and at the end | 46415 | 38531 |

- The exe now in D:/wt/reload-target is the mutated build (ADV-2026-12-11-07 item 6): sha256 8ea633d0a5534e5b0ef92593e553ae8201508cb84408ba5a6363b219ded6ec2b, 05:46:00 +0100. The target no longer holds run A's exe, so the next run on that target rebuilds from H.
- `rm -rf D:/wt-data/reload-e1b2-1211/warm-store` is done and the folder is shown gone.
- No spatial-ide-shell.exe runs and nothing listens on 5180 or 9223.

**Files read**
- The patch.
- fixtures-first-part.txt.
- My own folder's files.
- The fixtures, hashed in place.
- The logs folder listing, names only, plus session-1796964413.log (copied and grepped).
- The e2e/out files that I hashed or copied.
- The port-1130 folder, for a PAUSE check only. PAUSE was absent.

**Departures from the brief**
- The suite's hold line has `rc=$?` followed by an echo of the exit code and end date into t-07-rc.txt before the release. The suite command itself ran alone, as the one command after the hold.
- The process check was run twice before the warm-up, and once before the suite.
- The suite was not run before any other start, and nothing else was started.

REPORT PATH: state/consults/gates/2026-12-11-reload-ends-the-old-pages-opens-m-e1b-alone-at-c166343b-tester-report.md

No call was refused.
