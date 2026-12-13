# G3 round 11: the publish suite at 1d096648, green, and under M-WF, failing as predicted

*Filed by the custodian. The report of the tester (Sonnet), the publish suite at 1d096648 and under M-WF, each after a warm-up build (ADV-2026-12-11-10 item 7); by the facts script its first call was at 2026-12-11T09:43:37.040Z and its last at 2026-12-11T09:52:05.259Z, on claude-sonnet-5-5 alone, its calls Bash 66, SubagentHandback 1; the 33 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; its 6 commands that name the main checkout's target/fixtures/manual-walkthrough folder list and hash the fixtures there, which its brief names as read in place. Received before 2026-12-11T09:53:51Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (10300 bytes, sha256 c6680c1024afbb0538bc035442bb97251f531b3f80974fb0eaf71fdb9c1c9bb5). Nothing is changed.*

---

G3 ROUND 11 AT 1d096648: run A green; run B (M-WF) as predicted

Observed model: Sonnet 5.5 (claude-sonnet-5-5). No model override and no context handoff. No usage figures at hand.

Four failure classes for this harness:
- Interface: the suite is `npm run e2e:publish`, which launches the real app (tauri dev, port 5180, CDP 9223). I drove nothing else.
- Result claims: every claim below points to a log or file in D:/wt-data/g3-r11e-1211/t, which exists.
- Operator-facing lines: the step lines are copied from this commit's logs.
- Assertion reached: FILTERED' ran to its filter_scope assertion in both runs. It passed in A and failed at that assertion in B.

**Step 1 (t-01-before.txt)**
- HEAD was 1d096648edbd1b1389a1f6339119990b33da3ade, and the porcelain was empty.
- node_modules existed in frontends/shell and renderer/bundle-viewer. No PAUSE file existed.
- The patch is 653 bytes with sha256 b692c934...5264afb, as specified.
- Before-state of the exe: sha256 7d668c91...a35975, 91884544 bytes, 2026-12-11 10:35:56 +0100. This was not W's build.
- The overlay sha256 was 71f983bb...3094 at every check.
- The 28 top-level fixtures matched fixtures-first-part.txt (TOP-MATCH).
- The logs folder held 2039 session-*.log files before. The list is in sessions-before.txt.
- df before: C: 46390 MB free, D: 144654 MB free.

**Warm-up A** (log t-02-warm-a.log, 1511 bytes)
- Start 09:44:24Z. It compiled in 1m30s with 0 errors.
- The wait file shows 09:46:11Z with HTTP 200 on 9223.
- Exe before: 7d668c91..., 10:35:56 +0100. After: 7a59d2e5aca2de12ad8cb251b7e55ab2e608686b66fe3604f0c3e4e1314120ae, 91864064 bytes, 10:45:56 +0100.
- Overlay sha256 unchanged. df after: C: 46387 MB, D: 147053 MB.
- Stopped by (c): node.exe pid 62368, created 10:44:27 local, command line `node ...@tauri-apps\cli\tauri.js dev --config e2e/out/tauri.e2e.conf.json`, with its whole tree. The launch call then exited 1, which is expected after the kill.
- Last 20 lines of the warm log, ANSI codes removed and a progress line cut:
```
  VITE v6.4.3  ready in 1304 ms
  ➜  Local:   http://localhost:5180/
  ➜  Network: use --host to expose
     Running DevCommand (`cargo  run --no-default-features --color always --`)
        Info Watching D:\wt\g3\frontends\shell\src-tauri for changes...
   Compiling spatial-ide-shell v0.1.0 (D:\wt\g3\frontends\shell\src-tauri)
    Building [=======================> ] 570/571: spatial…  Finished `dev` profile [unoptimized + debuginfo] tar…
     Running `D:/wt-targets/g3\debug\spatial-ide-shell.exe`
[spatial-ide-shell] session log: C:\Users\<user>\AppData\Local\dev.spatialide.shell\logs\session-1796982364.log
[spatial-ide-shell] data-plane expected origin (config mirror): http://localhost:5180
npm notice
npm notice New major version of npm available! 11.16.0 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```
- Departure: although LOCALAPPDATA was set to warm-a, the app wrote its session log to the real logs folder. The brief expected the real folder for the suite's runs.

**Run A**
- Command: `CARGO_TARGET_DIR=D:/wt-targets/g3 TMP=... TEMP=... timeout 2400 npm run e2e:publish`, in hold m-03.
- Started 09:46:38Z, and the Bash call returned about 09:47:47Z. Exit code 0 (rc-a.txt). Log t-03-publish-a.log.
- The exe was reused. It was 7a59d2e5, 10:45:56, the same file as after warm-up A, and was not rebuilt after the launch began. Overlay sha256 unchanged.
- Step lines (ANSI codes removed):
```
[OPEN] PASS (628ms): admitted; the summary and the export seam are registered (dataset-scoped) and the open Export section shows a summary
[APPROVED'] PASS (2683ms): summarised+exported; bundle verified (2000 rows, 1 partitions); 2 audit lines (intent+outcome success, approval_route shell-picker, destination "D:/wt/g3/target/e2e-publish-out/approved-1796982456401-56834/bundle", no credential needle)
[TAKEN'] PASS (40ms): name-taken; no audit line added; the existing folder holds its one file, byte for byte
[CHANGED'] PASS (238ms): summary-changed on the kept digest; no destination, no .staging-* debris under D:\wt\g3\target\e2e-publish-out\changed-1796982459124-658172; audit pair intent+outcome refused, ApprovalRefused, shell-picker
[FILTERED'] PASS (2954ms): filter_scope equals WHOLE_FILE_FILTER_SENTENCE under whole-file with the filter on; manifest.operation.filter={"kind":"whole-file"}; bundle rows=2000 == full dataset (2000) both by the manifest's own claim and the reader's independent decode -- the filter did not leak
```
- The log ended with "This run launched the app; it stays RUNNING on CDP port 9223". I stopped the leftovers, listed in stopped-03.txt:
  - spatial-ide-shell.exe pid 74420 (10:47:32)
  - node vite pid 69184 (10:47:27)
  - cmd.exe pid 67176 (10:47:25), with its tree: node 47396, cmd 79624 and node 59452
- Nothing listens on 5180 or 9223 now, and no shell runs.
- Copies in t: t-04-out-verify-approved-1796982458026.json, t-04-out-verify-filtered-1796982461711.json and t-04-out-tauri.e2e.conf.json (rewritten at run start, identical bytes).
- New sessions: session-1796982364 (this is warm-up A's) and session-1796982452. Neither has any ` warn ` or ` error ` line. Copies are t-05-session-a-*.log.
- df after: C: 46363 MB, D: 147048 MB.

**Patch applied.** The porcelain was empty first. `git apply --check` and `git apply` both succeeded. Saved diff: D:/wt-data/g3-r11e-1211/diff-W-b.txt. It holds one changed line:
```
-            Self::WholeFile if filter_active => Some(WHOLE_FILE_FILTER_SENTENCE.to_string()),
+            Self::WholeFile if filter_active => None,
```

**Warm-up B**
- Start 09:48:12Z. It compiled in 1m50s with 0 compile errors. Its only warning is `constant WHOLE_FILE_FILTER_SENTENCE is never used`, which the mutation causes.
- The wait file shows 09:50:18Z with HTTP 200.
- Exe before: 7a59d2e5. After: 2d653fe9c3ae84881526c45f1f9e3f1a3255615a5dd1a606032c0322ba402af4, 91864064 bytes, 10:50:09 +0100. Overlay sha256 unchanged.
- Stopped: node.exe pid 51280, created 10:48:21 local, the same tauri.js command line, with its tree. The launch call then exited 1, which is expected.
- Log t-06-warm-b.log, 2108 bytes. Its last 20 lines are the same as warm-up A's apart from the warning block above, `Finished ... in 1m 50s` and session-1796982618.
- df after: C: 46362 MB, D: 147055 MB.

**Run B (M-WF)**
- Same command as run A, in hold m-07, log t-07-publish-b.log. Started 09:50:34Z and ended about 09:51:00Z. Exit code 1 (rc-b.txt).
- The exe was reused. It was 2d653fe9, warm-up B's build, not rebuilt.
- Step lines:
```
[OPEN] PASS (639ms): admitted; the summary and the export seam are registered (dataset-scoped) and the open Export section shows a summary
[APPROVED'] PASS (2254ms): summarised+exported; bundle verified (2000 rows, 1 partitions); 2 audit lines (intent+outcome success, approval_route shell-picker, destination "D:/wt/g3/target/e2e-publish-out/approved-1796982652597-819167/bundle", no credential needle)
[TAKEN'] PASS (34ms): name-taken; no audit line added; the existing folder holds its one file, byte for byte
[CHANGED'] PASS (226ms): summary-changed on the kept digest; no destination, no .staging-* debris under D:\wt\g3\target\e2e-publish-out\changed-1796982654884-421327; audit pair intent+outcome refused, ApprovalRefused, shell-picker
[FILTERED'] FAIL (1035ms): FILTERED': filter_scope is null, expected "[P6 placeholder] your filter is not applied to this export: the rows it hides on the map are exported too" under the whole-file scope with the filter on
```
- This matches the prediction: the FILTERED' line holds `filter_scope is null, expected` followed by the S-26 sentence.
- The summary table ended with the same "stays RUNNING on CDP port 9223" line. At my check no spatial-ide-shell.exe was running. Port 5180 was held by vite pid 73264 and the cmd/node tree under cmd 38280. I stopped that tree, listed in stopped-07.txt: cmd 38280 (10:50:42), node 15724, cmd 32592, node 54664, and vite 73264 (created 10:50:44). The second taskkill of 73264 said "not found" because the first tree kill had already taken it.
- Copies: t-08-out-verify-approved-1796982654232.json and t-08-out-tauri.e2e.conf.json.
- New sessions: session-1796982618 (warm-up B's) and session-1796982649. Neither has any ` warn ` or ` error ` line. Copies are t-09-session-b-*.log.
- df after: C: 46365 MB, D: 146752 MB (at step 7, after the throw-away stores were removed).

**Step 7**
- The patch was reversed with `git apply -R` at 09:51:01Z, right after run B. `git diff 1d096648 -- frontends/shell/src-tauri/src/publish.rs` prints nothing, and the porcelain has 0 lines. HEAD is 1d096648edbd1b1389a1f6339119990b33da3ade.
- Fixtures: the sha256 of every file under manual-walkthrough is identical before and after (diff of sorted lists: FIX-SAME).
- **The exe now in D:/wt-targets/g3 is warm-up B's mutated build**: 2d653fe9c3ae84881526c45f1f9e3f1a3255615a5dd1a606032c0322ba402af4, 10:50:09 +0100. It is not W's build, which was 7a59d2e5.
- `rm -rf` of warm-a and warm-b was run on those literal paths. The listing of D:/wt-data/g3-r11e-1211 now shows only diff-W-b.txt, pa, t and tmp, so both are gone.
- No spatial-ide-shell.exe runs, and nothing listens on 5180 or 9223.
- No process of another worktree or project was found. The step 2 check was clean before all four launches.

**Departures and notes**
- Run A's own build never happened inside run A. Warm-up A was the only build at W, and run A reused that exe.
- The suite writes to the real audit log, `...\spatial-ide\audit\publish.jsonl`. The suite reads it; I did not open it.
- Files read: the patch, fixtures-first-part.txt, the logs and copies in t, the e2e/out listing, and the session logs I copied. I wrote helper scripts pcheck.ps1, find-tauri.ps1 and cmd-all.ps1 in t. I also made the extra files fix-before.txt, fix-after.txt, fix-top.txt, ref-sorted.txt, sessions-before.txt, stopped-NN.txt, rc-a.txt, rc-b.txt, out-before-*.txt and the *-start.txt files.
- The step 1 command also saved the full fixture hash list (fix-before.txt) into my folder.

REPORT PATH: state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-round-11-publish-at-1d096648-and-m-wf-tester-report.md

No call was refused.
