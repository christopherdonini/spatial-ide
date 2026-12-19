WIDE DECIMAL E2E: R2 at 4c4a085c red at E-OPEN (exit 1); R7p exit 0/0/0; W equal at both yes; src-tauri exit 0, 131/0; R7 at b8d4db80 PASS (exit 0), E-OPEN pass, E-FILTER pass, E-REOPEN pass; reopen PASS (exit 0); warm-ups 2; main's fixture unchanged yes

This is one final report for the resumed brief under ADV-2026-12-19-17. My first report, which stopped at step 5, is kept and not repeated here; only its facts for the first two R2 starts are summarised.

R2's result is the run of its third start, the first start in which the app ran (ADV-2026-12-19-17 item 3). I judge nothing beyond what the runs printed, and I propose no cause or fix.

## R2: all three starts at 4c4a085c (product code as on main; porcelain empty)
| Start | Log | Hold | Result |
|---|---|---|---|
| 1 | t-07-r2.log | m-05 | rc=1, ended at the attach wait with `never came up within 300000ms`. Warm-up. |
| 2 | t-12-r2b.log | m-06 | rc=1, the same line at the attach wait. This was the VOID that stopped my first report. |
| 3 | t-19-r2c.log | m-08 | rc=1, ran to a step: E-OPEN FAIL. This is R2's result. |

- Starts 1 and 2 are those of my first report. For both, `e2e/out` held only `app.log` (0 bytes) and `tauri.e2e.conf.json`, and no step name was printed.
- The prebuild was step B and sat between starts 2 and 3. Its command is under step B below.
- Before start 3 I made the checks of step 4: no PAUSE (`ls` rc=2), no spatial-ide-shell.exe, nothing LISTENING on 5180 or 9223, floor above. The command was step 5's, as in the first report: PREFIX plus `SPATIAL_E2E_WIDE_DECIMAL_FIXTURE=D:/wt/wd-build/target/fixtures/manual-walkthrough/wide-decimal.parquet`, `timeout 1800`, in a hold with `-Minutes 30`.

## Third R2 start: the failing step, in full
The failing step is E-OPEN, at revision 4c4a085cadde08e4c8f78477deacba125fb10cc6. The assertion is "the field list shows d with the type "Float64", expected "Decimal256(39, 0)"". It was not run again. The log t-19-r2c.log, whole except the blank lines (16 lines in all), with the step's time figure masked as <t>:
```
> spatial-ide-shell@0.1.0 e2e:wide-decimal
> node e2e/wide-decimal.mjs

wide-decimal: the store for this run is D:\wt-data\wd-e2e-1219\t\tmp\spatial-wide-decimal-hnjjhQ; the project folder is D:\wt-data\wd-e2e-1219\t\tmp\spatial-wide-decimal-project-RaSpp8; wide-decimal.parquet sha256 0b1c41cf3d367fa402de0374294eb407d4856f0980b27f8c99dc1af3c27da28a
e2e: the launched app's store is D:\wt-data\wd-e2e-1219\t\tmp\spatial-wide-decimal-hnjjhQ (kept)
(node:70432) [DEP0190] DeprecationWarning: Passing args to a child process with shell option true can lead to security vulnerabilities, as the arguments are not escaped, only concatenated.
(Use `node --trace-deprecation ...` to show where the warning was created)
wide-decimal: waiting for the app to mount (up to 90000ms)...
[E-OPEN] FAIL (<t>): E-OPEN: E-OPEN: the field list shows d with the type "Float64", expected "Decimal256(39, 0)"

== Summary ==
E-OPEN      FAIL    E-OPEN: E-OPEN: the field list shows d with the type "Float64", expected "Decimal256(39, 0)"
FIXTURES    PASS    wide-decimal.parquet sha256 0b1c41cf3d367fa402de0374294eb407d4856f0980b27f8c99dc1af3c27da28a -> 0b1c41cf3d367fa402de0374294eb407d4856f0980b27f8c99dc1af3c27da28a
Full console ledger: D:\wt\wd-build\frontends\shell\e2e\out\wide-decimal-console-ledger-1797663974850.json
rc=1
```
- The ledger copy is t-21-out-wide-decimal-console-ledger-1797663974850.json. It records the same E-OPEN FAIL and FIXTURES PASS results.
- In the ledger the console entries are 137 debug, 1 info and 1 error. The one error entry reads: "Failed to load resource: the server responded with a status of 404 (Not Found)".
- `app.log` stayed at 0 bytes (copy t-21-out-app.log), so it has no ` warn ` or ` error ` lines.
- After the start: HEAD stayed at 4c4a085c, the porcelain was empty, the floor was above, no spatial-ide-shell.exe ran, and nothing was LISTENING on 5180 or 9223. One new name appeared in the app's log folder, session-1797663968.log. I listed it by name only.

## Step A (t-16-checkA.txt)
HEAD printed 4c4a085cadde08e4c8f78477deacba125fb10cc6 (rc 0), the porcelain printed nothing (rc 0), and no spatial-ide-shell.exe ran. The t-09-mine.ps1 listing printed only `listing done`, so no process of mine. Nothing was LISTENING on 5180 or 9223 (counts 0), both floors were above, and the machine status printed `holds none` and `bookings none` with rc=124.

## Step B, the prebuild (t-17-prebuild.log, hold m-07, `-Minutes 60`)
The command was `PREFIX timeout 3600 cargo build --locked --manifest-path D:/wt/wd-build/frontends/shell/src-tauri/Cargo.toml > D:/wt-data/wd-e2e-1219/t/t-17-prebuild.log 2>&1`, run in the brief's hold shape. The exit was 0. After it the porcelain printed nothing. D:/wt-targets/wd-build-1219/debug/spatial-ide-shell.exe exists: yes. Last lines, with the time figure masked as <t>:
```
   Compiling libduckdb-sys v1.10505.0
   Compiling spatial-ide-shell v0.1.0 (D:\wt\wd-build\frontends\shell\src-tauri)
   Compiling duckdb v1.10505.0
   Compiling spatial-engine v0.0.0 (D:\wt\wd-build\engine)
   Compiling spatial-kernel v0.0.0 (D:\wt\wd-build\kernel)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in <t>
rc=0
```

## Step 7 and step 8
- Step 7: `git -C D:/wt/wd-build checkout -q cut/wide-decimal-above-precision-38-read-as-a-number` returned rc 0. HEAD then printed b8d4db809f5e26c379484ee7befe1bb77df3fccf and the porcelain printed nothing.
- Step 8, the generator at the head (t-22-fixture-w-at-b8d4db80.log, hold m-09, rc 0). Its lines, with times masked as <t>:
```
   Compiling spatial-engine v0.0.0 (D:\wt\wd-build\engine)
   Compiling spatial-kernel v0.0.0 (D:\wt\wd-build\kernel)
    Finished `test` profile [unoptimized + debuginfo] target(s) in <t>
running 1 test
wrote D:\wt\wd-build\kernel\../target/fixtures/manual-walkthrough\wide-decimal.parquet (4442 bytes)
test generate_the_wide_decimal_fixture ... ok
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 25 filtered out; finished in <t>
rc=0
```
- Fixture W:

| Revision | Size | sha256 |
|---|---|---|
| 4c4a085ca (step 3) | 4442 bytes | 0b1c41cf3d367fa402de0374294eb407d4856f0980b27f8c99dc1af3c27da28a |
| b8d4db80 (step 8) | 4442 bytes | 0b1c41cf3d367fa402de0374294eb407d4856f0980b27f8c99dc1af3c27da28a |

- Equal: yes. I compared them by script, which printed "W sha256 equal to step 3's".

## Step 9, src-tauri cargo tests at b8d4db80 (t-23-srctauri.log, hold m-10, exit 0)
The command was `PREFIX timeout 3600 cargo test --locked --manifest-path D:/wt/wd-build/frontends/shell/src-tauri/Cargo.toml > D:/wt-data/wd-e2e-1219/t/t-23-srctauri.log 2>&1`. The `test result:` lines, times masked as <t>:
```
test result: ok. 129 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in <t>
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in <t>
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in <t>
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in <t>
rc=0
```
That is 131 passed and 0 failed. No test failed.

## Step 10, R7 at b8d4db80 (t-25-r7.log, hold m-11, exit 0)
Step 4's checks were clean before it (no PAUSE, no shell process, nothing LISTENING on 5180 or 9223). The suite ran at the first start with no warm-up. Whole log lines with a step name or pass or fail, step times masked as <t>:
```
wide-decimal: waiting for the app to mount (up to 90000ms)...
[hover-barrier] wide-decimal: standing before {"state":"clear","text":null,"id":null,"marker":null}; found clear already; confirmed id 4
[E-OPEN] PASS (<t>): the field list shows d as Decimal256(39, 0); the Feature tab's line reads "Fields not shown in this view: d."; the Table's columns ["id","k","zone"]; Colour by offers ["","zone"]
[E-FILTER] PASS (<t>): "d" = 1 was refused as skp.filter_column_not_filterable; "k" = 3 applied ({"texts":["\"k\" = 3"],"applied":"Applied: \"k\" = 3"})
[E-REOPEN] PASS (<t>): the reopen was admitted; the strip, whole: "skp.filter_column_not_filterablerefused: `d` cannot be filtered on — refused: `d` cannot be published as an attribute — type is Decimal256(39, 0), which is not in the admissible set for a published attribute (utf8, boolean, the 8/16/32/64-bit integers, float64). Nothing is cast, widened or stringified to make a column fit; a conversion the caller did not ask for is the silent conversion docs/01 principle 8 forbidsDismiss"; the filter panel's line: "Saved with the project, not applied to the map: \"d\" = 1"; the Feature tab, whole: "No feature is inspected.Selected, ignoring filter: 0Outside the view: 0In the view, not drawn: 0Zoom to selectionClear selectionZoom to selection acts on: Selected, ignoring filter"
== Summary ==
E-OPEN      PASS    the field list shows d as Decimal256(39, 0); the Feature tab's line reads "Fields not shown in this view: d."; the Table's columns ["id","k","zone"]; Colour by offers ["","zone"]
E-FILTER    PASS    "d" = 1 was refused as skp.filter_column_not_filterable; "k" = 3 applied ({"texts":["\"k\" = 3"],"applied":"Applied: \"k\" = 3"})
E-REOPEN    PASS    the reopen was admitted; the strip, whole: "skp.filter_column_not_filterablerefused: `d` cannot be filtered on — refused: `d` cannot be published as an attribute — type is Decimal256(39, 0), which is not in the admissible set for a published attribute (utf8, boolean, the 8/16/32/64-bit integers, float64). Nothing is cast, widened or stringified to make a column fit; a conversion the caller did not ask for is the silent conversion docs/01 principle 8 forbidsDismiss"; the filter panel's line: "Saved with the project, not applied to the map: \"d\" = 1"; the Feature tab, whole: "No feature is inspected.Selected, ignoring filter: 0Outside the view: 0In the view, not drawn: 0Zoom to selectionClear selectionZoom to selection acts on: Selected, ignoring filter"
FIXTURES    PASS    wide-decimal.parquet sha256 0b1c41cf3d367fa402de0374294eb407d4856f0980b27f8c99dc1af3c27da28a -> 0b1c41cf3d367fa402de0374294eb407d4856f0980b27f8c99dc1af3c27da28a
Full console ledger: D:\wt\wd-build\frontends\shell\e2e\out\wide-decimal-console-ledger-1797664518881.json
rc=0
```
- E-REOPEN's three window strings are the three parts of its note above, byte for byte:
  - The strip begins "skp.filter_column_not_filterablerefused: ..." and ends "...silent conversion docs/01 principle 8 forbidsDismiss".
  - The filter panel's line is "Saved with the project, not applied to the map: "d" = 1".
  - The Feature tab reads "No feature is inspected.Selected, ignoring filter: 0Outside the view: 0In the view, not drawn: 0Zoom to selectionClear selectionZoom to selection acts on: Selected, ignoring filter".
- For ADV-2026-12-18-51 item 7 and Amendment 1 item 7, I record only what the Feature tab's text says. E-OPEN's Feature-tab line reads "Fields not shown in this view: d.", and the whole-tab text in E-REOPEN does not carry that line. I judge nothing further.
- After the run, `e2e/out` held the ledger t-27-out-wide-decimal-console-ledger-1797664518881.json (copy), `app.log` at 0 bytes (t-27-out-app.log) and `tauri.e2e.conf.json` (t-27-out-tauri.e2e.conf.json). HEAD stayed at b8d4db80 with an empty porcelain, and no shell process, nothing LISTENING, and floors above. The app's log folder gained session-1797664505.log. The suite wrote no other report file.

## Step 11, reopen.mjs once (t-29-reopen.log, hold m-12, exit 0)
The command was `PREFIX timeout 1800 npm --prefix D:/wt/wd-build/frontends/shell run e2e:reopen`. It ran at the first start with no warm-up. Each step line is cut here at its step name and status, with the step's own time masked; `rc=0` is the last line:
```
[R1] PASS (<t>)
[R2] PASS (<t>)
[R3] PASS (<t>)
[R4] PASS (<t>)
[R5] PASS (<t>)
[R6] PASS (<t>)
[R7] PASS (<t>)
[R8] PASS (<t>)
[R9] PASS (<t>)
[R10] PASS (<t>)
[E-CHANGED] PASS (<t>)
[E-REFUSED] PASS (<t>)
rc=0
```
- The full lines, with their notes, are in t-29-reopen.log. I did not paste them to avoid over-long output.
- After the run, `app.log` was 0 bytes (t-31-out-app.log). The folder gained reopen-console-ledger-1797664687472.json (about 1.2 MB, copied as t-31-out-reopen-console-ledger-1797664687472.json) and a new app-log-folder name, session-1797664608.log.

## Step 12, after all (t-32-after-all.txt)
- Main's fixture: 409872 bytes, sha256 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46. Both are the same as before, so unchanged: yes.
- HEAD prints b8d4db809f5e26c379484ee7befe1bb77df3fccf. The worktree is still on the branch checkout, and the porcelain prints nothing.
- Floors: `/c above floor`, `/d above floor`.
- No spatial-ide-shell.exe runs. Nothing is LISTENING on 5180 or 9223 (counts 0).
- Machine status: `holds none`, `bookings none`, rc=124.
- New names in the app's log folder over the whole job, by name only: session-1797663968.log, session-1797664505.log and session-1797664608.log. Nothing was opened or copied from it.

## The holds
All twelve holds printed the same two lines, masked. Pids are <pid>:
```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:<pid> also=bash.exe:<pid> (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FFFF (cores 0-15)
```
The files are m-01-hold.txt to m-12-hold.txt.

## Audit-log and app.log
- Audit log: none printed. The audit file I set under my folder was never created; the folder D:/wt-data/wd-e2e-1219/t/audit stayed empty.
- `app.log` was 0 bytes at every start, so it has no ` warn ` or ` error ` lines.
- The one console entry of type error in start 3's ledger (404) is quoted in the third-start section above.

## Processes I stopped
None. The t-09-mine.ps1 listing printed only `listing done` after every start.

## Files written, all under D:/wt-data/wd-e2e-1219/t
- Logs and notes: t-01-before.txt, t-01b-logfolder-before.txt, t-02 to t-05, t-06-prelaunch.txt, t-07-r2.log, t-08-after-r2a.txt, t-11-prelaunch2.txt, t-12-r2b.log, t-13 files, t-15-after-all.txt, t-16-checkA.txt, t-17-prebuild.log, t-18-prelaunch3.txt, t-19-r2c.log, t-20-after-r2c.txt, t-22-fixture-w-at-b8d4db80.log, t-23-srctauri.log, t-24-prelaunch-r7.txt, t-25-r7.log, t-26-after-r7.txt, t-28-prelaunch-reopen.txt, t-29-reopen.log, t-30-after-reopen.txt, t-32-after-all.txt, and m-01 to m-12 hold files.
- Copies from `e2e/out`: t-10, t-14, t-21, t-27 and t-31 files.
- Scripts: t-01-script.sh, t-06-prelaunch.sh, t-08-after-r2a.sh, t-09-mine.ps1, t-15-after-all.sh, t-16-checkA.sh.
- Folders: tmp (the suite's kept scratch stores) and audit (empty).
- Under D:/wt/wd-build (git ignores these): node_modules, the shell build's dist, fixture W, and `frontends/shell/e2e/out`. The porcelain stayed empty.
- Read: .claude/agents/tester.md, the form, frontends/shell/e2e/README.md, my own logs, main's fixture (size and sha256 only) and the app's log folder (names only).

## Paths needed and not given
None.

## Departures from the brief
- Starts 1 and 2 of R2 ended at the attach wait, which stopped my first report; this resume follows the coordinator's message under ADV-2026-12-19-17, which added the prebuild and the third start.
- Step 6 after the first two starts: the inline powershell process listing in t-08-after-r2a.sh failed (bash expanded `$_`). I used the t-09-mine.ps1 file instead, as told. The failed section is still in t-08-after-r2a.txt. Later step-6 checks reused the t-16-checkA.sh script, whose "mine" line runs that file.
- Some logs, and two of my tail prints, contained time figures (an install, a build, a test and a step duration). I masked each as <t> here and claim nothing from them.
- For the post-run checks I reused t-16-checkA.sh, which also runs the machine status. I filtered its machine lines out of t-20, t-26 and t-30 with grep. Step 12 ran the machine status in full (t-32).
- Step 10's R7 and step 11's reopen run each ran their step 6 after the run, as written, with the app log folder listed by new name only.
- I ran the W equality comparison by script twice (once beside step 9's command and once after it) so that the printed "equal" line comes from its comparison.

No call was refused.

---

*Custodian's filing note (2026-12-19): the tester's final hand-back above is whole, as it arrived (16243 bytes, sha256 7d404ca1702fb2a9507b04026d84692422da091a21cabbbed11deef8e9d7467b); its first hand-back, the stop at R2's second start, is filed whole beside it (`state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-build-tester-report-first-dispatch-stopped.md`), as ADV-2026-12-19-17 item 3 orders (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-17-the-wide-decimals-tester-resumes-with-a-prebuild.md`). One agent over both, claude-sonnet-5-5 alone by the facts script. Its calls on the main checkout: by working folder; two reads of its own definition, .claude/agents/tester.md, which it lists; and its own scripts, written in its run folder, which name main's fixture for its size and sha256 only, as the brief allowed. I read the run logs for their ends and their step lines: the prebuild ended rc=0; R2's third start at 4c4a085c ended rc=1 with one step line, E-OPEN FAIL; the generator at the head ended rc=0; the src-tauri cargo tests' result lines add to 131 passed and 0 failed, rc=0; R7 at b8d4db80 printed 3 E- step lines, each PASS, rc=0; reopen.mjs printed 12 step lines, each PASS, rc=0. Fixture W at the head by its sha256 is the report's; the worktree is at b8d4db80 with an empty porcelain. Nothing in it is a ruling.*
