# text-id-opens-for-the-session-by-row-position: the tester's report of the second series at 8acd4015 (ADV-2026-12-01-02 item 5)

*Filed by the custodian from the tester's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The tester (claude-sonnet-5-5) was dispatched as logged at 2026-12-01T05:44:16Z, and its message was received before 2026-12-01T05:59:19Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T05:43:59Z to 2026-12-01T05:58:46Z, 88 on claude-sonnet-5-5; its calls: Bash 102, Write 4, Read 2, SubagentHandback 1; the script lists 57 places that name the main checkout: 51 as the shell's starting folder only, and 6 as the shared fixtures folder, which its brief let it list and hash. 11053 bytes, sha256 ec232409f13e0d3065dd5aaf692db4fb7eec369fa6c6629a4df477a6ecd115a7. This report is no gate verdict and takes no gate-log row. Its words are the tester's.*

---

TEXT-ID SERIES 2: E-1 admission 12/12 green, TEXTID' PASS; M-25 TEXTID' failed at "TEXTID' (a): the choice was not offered within 10s (last: null)"; M-d TEXTID' red at (d) "TEXTID' (d): the reopen's refusal opened a declaration form; only the choice is offered"; M-a TEXTID' red at (a) "TEXTID' (a): the refusal's declaration form was not on the page within 10s (last count: 0)"; worktree clean

Model: Sonnet 5.5 (claude-sonnet-5-5), no override, no handoff. No usage figures at hand.

All logs, copies and scripts are in D:/wt-data/textid/ts2-1201/. The step 1 record is ts2-01-before.txt.

**Four failure classes, as they apply to this harness**
- Interface: every run used the suite's own launch (`npm run e2e:admission`) and the app's real DOM. Mutations were applied only through the committed-nowhere script, and I started no other app.
- Result claims: each claim below points to a log in the folder above.
- Operator-facing lines: the lines quoted are the logs' own lines from this commit's runs.
- Assertion reached: in the three mutation runs, TEXTID' failed at its own check line. The three mutation runs ended with rc=1, and the E-1 run ended with rc=0.

**Step 1: before state**
- HEAD was 8acd4015624bd32d2c58f652795d22e09039427e, and the porcelain was empty.
- df -m: C: 41183 MB free and D: 50115 MB free.
- No spatial-ide-shell.exe was running, and there were 0 LISTENING rows on 5180 and 9223.
- No PAUSE file was ever present in D:/wt-data/port-1130, so there was no pause and no ACK.
- The fixture folder was listed, and text-id-no-integer-refused.parquet was 25267 bytes with sha256 b7b11a29…ba7b, as expected.
- The newest three session logs were session-1796091784.log, session-1796087458.log and session-1796087164.log.
- D:/wt-targets/textid existed. e2e/out held two render-trace jsons from 01:26 and 01:31, an empty app.log from 01:06, and tauri.e2e.conf.json (305 bytes).
- The temp folder had 84 `spatial-` folders (the full list is in the before file).
- All six mutation files matched the sizes and hashes in the brief, and AdmissionPanel.tsx matched a561150d….

**Step 2 and 3: npm ci and builds**

| Step | Exit code |
|---|---|
| npm ci, bundle-viewer | 0 |
| npm ci, shell | 0 |
| bundle-viewer build | 0 |
| shell build | 0 |

- The last 10 lines of the bundle-viewer npm ci log were:
```
added 31 packages, and audited 32 packages in 12s
3 packages are looking for funding
  run `npm fund` for details
found 0 vulnerabilities
npm warn allow-scripts 1 package has install scripts not yet covered by allowScripts:
npm warn allow-scripts   esbuild@0.28.2 (postinstall: node install.js)
npm warn allow-scripts
npm warn allow-scripts Run `npm approve-scripts --allow-scripts-pending` to review, or `npm approve-scripts <pkg>` to allow.
```
- The shell npm ci log ended with:
```
4 vulnerabilities (2 moderate, 2 high)
To address all issues, run:
  npm audit fix
Run `npm audit` for details.
npm warn allow-scripts 1 package has install scripts not yet covered by allowScripts:
npm warn allow-scripts   esbuild@0.25.12 (postinstall: node install.js)
npm warn allow-scripts
npm warn allow-scripts Run `npm approve-scripts --allow-scripts-pending` to review, or `npm approve-scripts <pkg>` to allow.
```
- The bundle-viewer build log ended with:
```
  dist\app.js  325.3kb
⚡ Done in 358ms
dist/index.html + dist/app.js + dist/NOTICE.txt + dist-metafile.json
scan-dist: 3 files scanned, 2 findings, all reviewed; record written
scan-dist: reviewed row NOTICE.txt credential 19092: matched
scan-dist: reviewed row NOTICE.txt local-filesystem-path 111337: matched
scan-dist: reviewed row app.js local-filesystem-path 7291: not found
```
- The shell build log ended with the vite chunk-size warning and `✓ built in 6.08s`.
- viewer-asset-hashes.json (261 bytes) and src/generated/NOTICE.txt (3506979 bytes) both exist.
- Each npm ci and build ran in its own hold. The hold and release lines are in files ts2-02/04, ts2-06/08, ts2-09/11 and ts2-12/14.

**Step 4: mutation script**
- The script is ts2-05-mutate.mjs, 2554 bytes, sha256 ea489d9425f9936ecb986850278ff0b8941c65450267fd291a9e3f1feb465b2e. It was written once and not changed.
- `apply` saves the file to ts2-05-<name>-saved.bin. `revert` writes those bytes back and checks a561150d… again.

**Mutation diffs, verbatim**

M25 (ts2-19-diff-M25.txt):
```
@@ -726,7 +726,7 @@
-          {rowOffer !== null && (
+          {false && rowOffer !== null && (
```
Md (ts2-23-diff-Md.txt):
```
@@ -390,7 +390,7 @@
-        formFamily: options.reopen !== undefined ? null : nextFormFamily(priorFamily, outcome.refusal.code),
+        formFamily: nextFormFamily(priorFamily, outcome.refusal.code),
```
Ma (ts2-27-diff-Ma.txt):
```
@@ -709,7 +709,7 @@
-          {state.formFamily === "identity" && (
+          {state.formFamily === "identity" && splitCandidateColumns(fieldValue(state.refusal, "candidate_columns")).length > 0 && (
```
Each real diff had the full header (`diff --git`, `index dc21f9b6..…`, hunk context), and `git diff --stat` showed 1 file, 1 insertion, 1 deletion. After each revert, the porcelain and `git diff` were empty.

**Step 5 to 7: the runs**

None of the four runs had a warm-up, and none was a VOID. For all four, the hold line was `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:<pid> also=bash.exe:<pid> (…)`, and the release line was `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FF (cores 0-7)`. They are in ts2-15, ts2-20, ts2-24 and ts2-28 (the -hold and -release files). Disk stayed at C: ≥41151 MB and D: ≥50065 MB.

Step lines (bracket form with durations are in each log; ASSERT', PASTED', AXISTRAP', NODEF', MAP', DECLARE-SESSION', DUPKEY', BOTHNEEDED', CONFLICT', CANCELOPEN', NOPERSIST' and OVERBOUND' each read PASS):

| Run | Log | rc | TEXTID' result | Other steps |
|---|---|---|---|---|
| E-1 | ts2-15-admission-E1.log | 0 | PASS (17602ms) | all 12 steps PASS |
| M-25 | ts2-20-admission-M25.log | 1 | FAIL (10205ms) | no step before TEXTID' failed; the 7 steps after it PASS |
| M-d | ts2-24-admission-Md.log | 1 | FAIL (5983ms) | no step before TEXTID' failed; the 7 steps after it PASS |
| M-a | ts2-28-admission-Ma.log | 1 | FAIL (10217ms) | no step before TEXTID' failed; the 7 steps after it PASS |

- TEXTID''s own lines in full:
  - E-1: `[TEXTID'] PASS (17602ms): (a) text-id-no-integer-refused.parquet: refused with the declaration form on the page and no candidate under the panel, the choice offered and clicked, opened with S-3, drawn, the filter naming id refused as skp.filter_identity_alias_ambiguous; (d) project.spatial holds "identity": null and no set_aside, another file opened and the close of (a)'s open seen, the reopen refused with the choice's button present and no declaration form under the panel, opened with S-3 on a click; (b) dupkey-refused.parquet opened by the choice after the close of (d)'s open was seen; (c) no-id-column.parquet opened with no choice and no S-3`
  - M-25: `[TEXTID'] FAIL (10205ms): TEXTID' (a): the choice was not offered within 10s (last: null)`
  - M-d: `[TEXTID'] FAIL (5983ms): TEXTID' (d): the reopen's refusal opened a declaration form; only the choice is offered`
  - M-a: `[TEXTID'] FAIL (10217ms): TEXTID' (a): the refusal's declaration form was not on the page within 10s (last count: 0)`
- The M-25 line is a prefix match of the predicted `TEXTID' (a): the choice was not offered within 10s …`.
- M-d and M-a failed at exactly the predicted lines, with no earlier step failing. So both checks are red at their own lines.
- The ASSERT' summary lines in the logs print an os-user name. Mask it as <user> if you quote them.
- No run failed or was VOID in a way that calls for the app.err.log and app.log tail. The e2e/out/app.log stayed 0 bytes with its 01:06 time, and no app.err.log was created. The three runs that exited rc=1 were the expected mutation failures.
- Session logs, with no ` warn ` or ` error ` lines in any of them. The copies are ts2-18-session-E1.log, ts2-22-session-M25.log, ts2-26-session-Md.log and ts2-30-session-Ma.log.

| Run | New session log | Lines |
|---|---|---|
| E-1 | session-1796104285.log | 1430 |
| M-25 | session-1796104414.log | 1079 |
| M-d | session-1796104507.log | 1152 |
| M-a | session-1796104592.log | 1083 |

- Out copies: each run wrote one new render-trace json plus an updated tauri.e2e.conf.json, copied to ts2-18-out-E1, ts2-22-out-M25, ts2-26-out-Md and ts2-30-out-Ma.

**Processes stopped (step 7)**
- After every run the suite left its app running, with LISTENING rows on 5180 and 9223.
- I stopped, with my script ts2-16-procs.ps1, the processes whose command lines matched. They are logged with names, pids and command lines in ts2-17-stopped-E1.txt, ts2-21-stopped-M25.txt, ts2-25-stopped-Md.txt and ts2-29-stopped-Ma.txt.
- Per run, that was one spatial-ide-shell.exe, a vite.js node.exe, a tauri.js node.exe, an npx node.exe, and two `cmd.exe /d /s /c … tauri dev --config D:\wt\textid\…` processes.
- One cmd.exe had already exited, so its Stop-Process printed a harmless "Cannot find a process" error each time.
- I did not stop cargo.exe or the msedgewebview2.exe processes, because their command lines do not match the brief's rule.
- After each stop, no shell process remained and no LISTENING row was left on 5180 or 9223.
- No pause was needed, and no PAUSE file was seen at any check.

**Step 9**
- The fixtures' names, sizes and sha256 were identical to step 1's: the diff was empty.
- HEAD was still 8acd4015…, and the porcelain was empty.
- Final df -m was C: 41151 MB free and D: 50065 MB free.
- The temp folder's `spatial-` listing was identical before and after (84 lines). The suite's own `spatial-textid-store-*` scratch folders were already gone. I removed nothing.

**Departures from the brief and notes**
- I ran two PAUSE checks as part of the run calls and one inside the M-25 call, so one ls was output-hidden. I repeated `ls` right after, and it was empty.
- The step 5 PAUSE check before M-a and M-d ran with the preceding commands, and the directory was empty each time.
- File numbering skipped some ts2-NN numbers, because I numbered by action. No file was overwritten.
- The suite sets LOCALAPPDATA to its own scratch store, yet the app's session logs still appeared in the real log folder under the profile. The webview process's `--user-data-dir` also pointed at the real <profile> EBWebView folder. I report this and made no change.
- No stops, no VOID and no hook refusals. One attempt to poll a background task's output file with a wait-loop was denied by the auto-mode classifier. I did not repeat it and waited with plain file checks on my own logs.

**Paths**
- Folder: D:/wt-data/textid/ts2-1201/
- Mutation script: D:/wt-data/textid/ts2-1201/ts2-05-mutate.mjs
- Run logs: D:/wt-data/textid/ts2-1201/ts2-15-admission-E1.log, ts2-20-admission-M25.log, ts2-24-admission-Md.log and ts2-28-admission-Ma.log
- Before record: D:/wt-data/textid/ts2-1201/ts2-01-before.txt
- Worktree: D:/wt/textid
