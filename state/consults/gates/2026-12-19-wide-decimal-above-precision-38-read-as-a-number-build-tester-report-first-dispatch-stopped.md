WIDE DECIMAL E2E: STOP at step 5 (R2, second start): both starts of the e2e suite ended at the attach wait with `never came up within`, so by the brief's warm-up rule the second end is a VOID.

Nothing past step 5 ran. The suite printed no step name and never reached E-OPEN. The checkout was not moved to the head, and the generator at the head, src-tauri cargo tests, R7 and reopen.mjs were not run. Per the brief's headline template, "R2 red at E-OPEN" is not established: the suite never got that far, so the red-first result is unobserved.

I have not read any cause into this and I propose no fix. The facts are below.

## Step 1 (t-01-before.txt, full file in my folder)
Each check ran in a foreground script, with `echo rc=$?` after it:
```
== HEAD
4c4a085cadde08e4c8f78477deacba125fb10cc6
rc=0
== porcelain
rc=0
== branch
b8d4db809f5e26c379484ee7befe1bb77df3fccf
rc=0
== floor
/c above floor
/d above floor
rc=0
== tasklist
INFO: No tasks are running which match the specified criteria.
rc=0
== LISTENING 5180 count
0
rc=1
== LISTENING 9223 count
0
rc=1
== main fixture size
409872
rc=0
== main fixture sha256
92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46 *C:/dev/spatial-ide/target/fixtures/manual-walkthrough/filter-zoned.parquet
rc=0
== machine status
holds none
bookings none
rc=124
```
- The `rc=1` after the two `0` counts is grep -c's exit code for no match.
- The machine-status check passes: both required lines are present and rc is 124.
- The app's log folder under the profile held 2264 session-*.log names before. I list it by name only: the list is saved as t-01b-logfolder-before.txt, and I opened nothing in the folder.

## R7p, the shell preparation (each in its own hold, rc from the log's last line)
| Step | Log | rc |
|---|---|---|
| `npm --prefix D:/wt/wd-build/renderer/bundle-viewer ci` | t-02-npm-ci-bundle-viewer.log | 0 |
| `npm --prefix D:/wt/wd-build/frontends/shell ci` | t-03-npm-ci-shell.log | 0 |
| `npm --prefix D:/wt/wd-build/frontends/shell run build` | t-04-npm-build-shell.log | 0 |

- The porcelain was empty after each of them.
- Each of the three commands was the brief's hold shape with PREFIX written out and `timeout 1800`.
- Last lines of t-02 (the log's time figure is masked as <t>):
```
added 31 packages, and audited 32 packages in <t>
3 packages are looking for funding
  run `npm fund` for details

1 high severity vulnerability

To address all issues, run:
  npm audit fix

Run `npm audit` for details.
npm warn allow-scripts 1 package has install scripts not yet covered by allowScripts:
npm warn allow-scripts   esbuild@0.28.2 (postinstall: node install.js)
npm warn allow-scripts
npm warn allow-scripts Run `npm approve-scripts --allow-scripts-pending` to review, or `npm approve-scripts <pkg>` to allow.
rc=0
```
- Last lines of t-03:
```
  npm audit fix

Run `npm audit` for details.
npm warn allow-scripts 1 package has install scripts not yet covered by allowScripts:
npm warn allow-scripts   esbuild@0.25.12 (postinstall: node install.js)
npm warn allow-scripts
npm warn allow-scripts Run `npm approve-scripts --allow-scripts-pending` to review, or `npm approve-scripts <pkg>` to allow.
rc=0
```
  Its first line reads `added 198 packages, and audited 199 packages in <t>`.
- Last lines of t-04, with the colour codes stripped and the time masked:
```
✓ 957 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                     0.53 kB │ gzip:   0.37 kB
dist/assets/bootstrap-CNHkW9w7.css  16.29 kB │ gzip:   3.58 kB
dist/assets/index-B4Io4Blp.js       17.85 kB │ gzip:   5.42 kB
dist/assets/bootstrap-b9w81iVA.js   4,721.03 kB │ gzip: 538.50 kB
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rollupOptions.output.manualChunks to improve chunking: https://rollupjs.org/configuration-options/#output-manualchunks
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in <t>
rc=0
```

## Step 3, fixture W at 4c4a085ca (hold, 60 min, `timeout 3600`; log t-05-fixture-w-at-4c4a085ca.log, rc 0)
The cargo command ran exactly as step 3 gives it. The log, with <t> for each time figure:
```
   Compiling spatial-engine v0.0.0 (D:\wt\wd-build\engine)
   Compiling spatial-kernel v0.0.0 (D:\wt\wd-build\kernel)
    Finished `test` profile [unoptimized + debuginfo] target(s) in <t>
     Running tests\manual_walkthrough_fixtures.rs (D:/wt-targets/wd-build-1219\debug\deps\manual_walkthrough_fixtures-14c7e04e1a73ad55.exe)

running 1 test
wrote D:\wt\wd-build\kernel\../target/fixtures/manual-walkthrough\wide-decimal.parquet (4442 bytes)
test generate_the_wide_decimal_fixture ... ok

test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 25 filtered out; finished in <t>

rc=0
```
Fixture W: 4442 bytes, sha256 0b1c41cf3d367fa402de0374294eb407d4856f0980b27f8c99dc1af3c27da28a. The suite printed the same sha256 at both starts. Porcelain stayed empty. Step 8's comparison, "W equal at both", is not run.

## Step 5, R2 (the red run), both starts
- The command at each start was the brief's step-5 command: PREFIX plus `SPATIAL_E2E_WIDE_DECIMAL_FIXTURE=D:/wt/wd-build/target/fixtures/manual-walkthrough/wide-decimal.parquet`, `timeout 1800 npm --prefix D:/wt/wd-build/frontends/shell run e2e:wide-decimal`, in the hold shape, in the background.
- Before each start I checked that D:/wt-data/port-1130/PAUSE did not exist (ls rc=2), that no spatial-ide-shell.exe was running, and that nothing was LISTENING on 5180 or 9223. Both counts were 0 each time. Both floor checks printed `/c above floor` and `/d above floor`.
- Start 1 is t-07-r2.log, hold m-05. Start 2 is t-12-r2b.log, hold m-06. The two logs are identical apart from the store paths and the pid. The whole of start 2's log is:
```

> spatial-ide-shell@0.1.0 e2e:wide-decimal
> node e2e/wide-decimal.mjs

wide-decimal: the store for this run is D:\wt-data\wd-e2e-1219\t\tmp\spatial-wide-decimal-NYwy88; the project folder is D:\wt-data\wd-e2e-1219\t\tmp\spatial-wide-decimal-project-o42gEF; wide-decimal.parquet sha256 0b1c41cf3d367fa402de0374294eb407d4856f0980b27f8c99dc1af3c27da28a
e2e: the launched app's store is D:\wt-data\wd-e2e-1219\t\tmp\spatial-wide-decimal-NYwy88 (kept)
(node:71512) [DEP0190] DeprecationWarning: Passing args to a child process with shell option true can lead to security vulnerabilities, as the arguments are not escaped, only concatenated.
(Use `node --trace-deprecation ...` to show where the warning was created)
wide-decimal: could not attach to or launch the app: attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms -- see e2e/out/app.log
rc=1
```
- Start 1's store was spatial-wide-decimal-ZPWxiD, its project folder spatial-wide-decimal-project-c7dDXK, and its node pid 28904. Otherwise its lines are the same. Its last line is also `rc=1`.
- The brief's rule: the first end at the attach wait was a warm-up, and the second end is a VOID and a stop. I stopped there.
- After each start, the app's `e2e/out` folder held only `app.log` and `tauri.e2e.conf.json`. `app.log` was 0 bytes, so it holds no ` warn ` or ` error ` lines. The suite wrote no report file.
- Copies: t-10-out-app.log and t-10-out-tauri.e2e.conf.json for start 1, t-14-out-app.log and t-14-out-tauri.e2e.conf.json for start 2. The config copy contains the debugging port 9223 and the usual window settings.
- After each start the processes check was clean: no spatial-ide-shell.exe, nothing LISTENING on 5180 or 9223, and no new names in the app's log folder. The `.ps1` listing below found no process of mine, so I stopped none.
- Hold and release lines, masked (<pid> for the shell ids), identical in form for m-01 to m-06:
```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:<pid> also=bash.exe:<pid> (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FFFF (cores 0-15)
```
- Step 5's last 15 lines for each start are the whole logs above (10 lines each, the last being `rc=1`).

## Not run
Step 7 (checkout to the head), step 8 (generator at the head), step 9 (src-tauri cargo tests), step 10 (R7), step 11 (reopen.mjs).

Because I stopped, these have no result:
- src-tauri exit and the passed/failed counts;
- R7's exit, and the E-OPEN, E-FILTER and E-REOPEN outcomes;
- E-REOPEN's step notes (the strip, the filter panel's line and the Feature tab);
- the reopen regression.

## After all (step 12; t-15-after-all.txt)
```
== main fixture size
409872
== main fixture sha256
92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46 *C:/dev/spatial-ide/target/fixtures/manual-walkthrough/filter-zoned.parquet
== HEAD
4c4a085cadde08e4c8f78477deacba125fb10cc6
== porcelain
rc=0
== floor
/c above floor
/d above floor
== tasklist
INFO: No tasks are running which match the specified criteria.
== LISTENING 5180 count
0
== LISTENING 9223 count
0
== machine status
holds none
bookings none
rc=124
```
- Main's fixture is unchanged (same size and sha256 as step 1).
- The app's log folder under the profile has no new names.
- The worktree is still at 4c4a085ca with an empty porcelain.
- No machine hold remains.
- The audit log: no output named an audit log or a path for one. The audit folder I set (D:/wt-data/wd-e2e-1219/t/audit) is empty.
- Processes stopped: none.

## Files
- Written, all under D:/wt-data/wd-e2e-1219/t:
  - Logs and notes: t-01-before.txt, t-01b-logfolder-before.txt, t-02-npm-ci-bundle-viewer.log, t-03-npm-ci-shell.log, t-04-npm-build-shell.log, t-05-fixture-w-at-4c4a085ca.log, t-06-prelaunch.txt, t-07-r2.log, t-08-after-r2a.txt, t-11-prelaunch2.txt, t-12-r2b.log, t-13-after-r2b.txt, t-13b-mine.txt, t-15-after-all.txt, m-01-hold.txt to m-06-hold.txt.
  - Copies from `e2e/out`: t-10-out-app.log, t-10-out-tauri.e2e.conf.json, t-14-out-app.log, t-14-out-tauri.e2e.conf.json.
  - Scripts: t-01-script.sh, t-06-prelaunch.sh, t-08-after-r2a.sh, t-09-mine.ps1, t-15-after-all.sh.
  - Folders: tmp and audit. tmp holds the suite's kept scratch stores.
- Written under D:/wt/wd-build, which git ignores: the npm installs, the shell build's dist folder, the fixture W file, and `frontends/shell/e2e/out` (`app.log`, `tauri.e2e.conf.json`). The porcelain stayed empty.
- Read: .claude/agents/tester.md; the form (§4 end to end, §5, §6, Amendment 1 item 9); frontends/shell/e2e/README.md ("Running it", "Evidence class", "Wide-decimal spec"); my own logs; main's fixture (size and sha256 only); the app's log folder (names only).
- Paths needed and not given: none.

## Departures from the brief
- In t-08-after-r2a.sh, the inline `powershell.exe -Command` process listing failed because bash expanded `$_`, so its printed section was an error (rc=1, kept in t-08-after-r2a.txt). I did not edit it and re-run it. I wrote a separate .ps1 file (t-09-mine.ps1) and ran it after each start, both times printing only `listing done` (no process of mine). The same inline failure repeated when I re-ran t-08-after-r2a.sh after start 2, and its error text is filtered out of t-13-after-r2b.txt.
- Time figures (an install, a build and a test duration) appeared in some of my logs and in two tail prints. I masked them as <t> above and claim nothing from them.
- The three npm lockfile steps and the generator ran as the brief says. The log-folder check by name was done once before and once after (and after the first start), as the "right after each run" rule has it.
- t-08-after-r2a.txt's copy-out (step 6) found only the two files listed above, because the suite wrote no report file.

No call was refused.

---

*Custodian's filing note (2026-12-19): the tester's first hand-back above is whole, as it arrived (11683 bytes, sha256 e66b644f4d4c22acf14cdda3ed004e0e466782c6c65f43ace030a1fe094487e4). The stop came from my brief, which had no build of the shell before the first launch on a fresh target. Before the resume I checked ADV-2026-12-19-17 item 2's condition: both copies of app.log are empty, and neither R2 log prints a step. The same agent then resumed under that ruling (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-17-the-wide-decimals-tester-resumes-with-a-prebuild.md`); its final report: `state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-build-tester-report.md`.*
