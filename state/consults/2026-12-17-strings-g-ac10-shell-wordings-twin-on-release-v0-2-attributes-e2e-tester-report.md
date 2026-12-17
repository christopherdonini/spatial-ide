G-AC10 SHELL TWIN ATTRIBUTES E2E AT c301f183: PASS (exit 0); PA-E1 pass; PA-E3 pass; other steps 0 of 0 pass; warm-up none; store under localappdata yes; fixtures unchanged yes

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5); no override and no context handoff. Token usage: not at hand.

Four failure classes for this harness (paraphrase):
- The harness is the product's own `npm run e2e:attributes`, which launches the app via `tauri dev` and drives it by CDP on port 9223.
- The results claim points to the log t-04-attributes.log, which exists.
- Every line below describes this run at c301f183.
- Both steps reached their assertions. Each printed PASS with a measured detail.

Run log: the suite's own lines for PA-E1 and PA-E3, verbatim. The log has 54 lines. The hover-barrier lines are omitted and are in t-04-attributes.log. The suite has two steps only.
```
[PA-E1] notch 0: canvas {"left":266,"top":40,"width":668,"height":712}, cell 23.9 x 23.5 px, fitted from [222@(698,205) 30@(501,396) 34@(601,396) 26@(410,396) 38@(696,396) 42@(792,396) 325@(410,91) 329@(506,91)], aimed 242@(625,184) 240@(577,184) 241@(601,184) 263@(577,161) 264@(601,161)
[PA-E1] PASS (12497ms): 2 oracle ids (242 at notch 0, 240 at notch 0) reached by click showed the oracle's values in declared order, a NULL zone as the marker, in 12 hovers
[PA-E3] PASS (119981ms): unfiltered clicks showed ["No value recorded","residential","industrial"]; ids ["158","20","22","247","335","337"] each read the same zone again under id = N; under zone = 'residential' 3 clicks all showed residential
[attributes] fixtures hash-identical before and after: attributes-multitype.parquet afbd4b909a22, attributes-multitype.oracle.json 29e54fec6fcb, filter-zoned.parquet 92ed800ccbcc
[attributes] 2 PASS, 0 FAIL: PA-E1=PASS PA-E3=PASS
rc=0
```
There was no failing step, no error line and no "never came up" line. The only other output was a Node DEP0190 deprecation warning and an npm "new major version" notice.

Heavy calls:
- Cargo build. Command: PREFIX `timeout 2700 cargo build --manifest-path <worktree>/frontends/shell/src-tauri/Cargo.toml --locked`, in hold m-01. Exit 0. Log t-03-cargo.log. Last lines:
```
   Compiling spatial-kernel v0.0.0 (D:\wt\gac10twin\kernel)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 13m 45s
rc=0
```
- The run. Command: PREFIX `LOCALAPPDATA=D:/wt-data/gac10twin-e2e-1217/t/localappdata timeout 1800 npm --prefix D:/wt/gac10twin/frontends/shell run e2e:attributes`, in hold m-02. Exit 0. Log t-04-attributes.log. Last line `rc=0`. I ran it once.

Hold and release lines (masked). The first pair is m-01-hold.txt and the second pair is m-02-hold.txt. Both holds were granted and released.
```
MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:28500 also=bash.exe:82872 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:28500 affinity=FF (cores 0-7)
MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:66764 also=bash.exe:75636 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:66764 affinity=FF (cores 0-7)
```

Audit log: none printed. The run's output has no line naming it. The audit folder D:/wt-data/gac10twin-e2e-1217/t/audit is empty; I made no other check of it.

app.log: e2e/out/app.log is 0 bytes, so it holds no ` warn ` or ` error ` lines. The app's stderr and the suite's report were not written to e2e/out. That folder holds only app.log and tauri.e2e.conf.json.

Where the app wrote its store and session log:
- The store is under localappdata, at spatial-ide/sessions/unsaved-2f793b8d97062bbb840056a94bd6eea5, with history.jsonl (6931 bytes) and locations.json (214 bytes).
- The session log was written under the profile's app log folder, not under localappdata. The folder gained one new name, `session-1797537956.log`. I opened nothing in it.
- localappdata also holds npm-cache: four _logs/*-debug-0.log files (1294, 927, 757 and 2982 bytes) and an empty _update-notifier-last-checked.

Before and after:
- Before: HEAD was c301f183bdee3e01f4e51cc6cd788f16c5da1735 and the porcelain was empty.
- Before: C: had 98268 MB free and D: 175604 MB.
- Before: no spatial-ide-shell.exe ran and no LISTENING rows were on 5180 or 9223 (0).
- Before: no PAUSE file existed, so step 3 was not needed.
- Before: the profile log folder held 2263 names.
- After: HEAD and the porcelain are unchanged.
- After: C: has 98276 MB free and D: 168494 MB.
- After the run and before my stops, the app was still running and two LISTENING rows existed (9223 and 5180).
- After my stops, the shell process is gone and there are 0 LISTENING rows.
- The three fixtures have the same size and sha256 before and after:
  - attributes-multitype.parquet: 610134 bytes, afbd4b90…a1d2.
  - attributes-multitype.oracle.json: 5971 bytes, 29e54fec…9f03a75.
  - filter-zoned.parquet: 409872 bytes, 92ed800c…12e46.

Processes stopped. The suite left them running after it ended. All matched the worktree path or the target folder. I stopped each tree with `taskkill //T //F //PID` on its root:
- Root 84468 (cmd.exe, `npx tauri dev --config D:\wt\gac10twin\...\tauri.e2e.conf.json`). This took its tree: node 79732, cmd 59164, node 32060 (the tauri CLI), the vite node and its esbuild, spatial-ide-shell.exe 74664 (`D:/wt-targets/gac10twin\debug\spatial-ide-shell.exe`) and its WebView2 children, which held 9223.
- Two follow-up taskkills on 10128 (vite) and 74664 returned "not found" because the first call had already ended them.

Files I wrote in D:/wt-data/gac10twin-e2e-1217/t:
- t-01-before.txt
- t-02-logs-before.txt
- t-03-cargo.log
- t-04-attributes.log
- t-05-logs-after.txt
- t-06-out-app.log (0 bytes)
- t-07-out-tauri.e2e.conf.json
- m-01-hold.txt
- m-02-hold.txt
- the empty tmp, audit and localappdata folders

The run itself wrote the localappdata contents above and the two e2e/out files in the worktree, which is gitignored (the porcelain stayed empty). I read the form (by git show), the e2e README headings, lib.mjs's attachOrLaunch and the logs above.

Paths needed and not given: none.

Departures from the brief:
- The suite left its tauri dev, vite and app processes running, so I stopped them.
- The whole run took about 2 minutes plus the build, within the budget.
- The session log landed under the profile's log folder, not localappdata.
- The brief asked for copies of the app's stderr and the suite's report from e2e/out. Neither exists there.
- The log-folder listing was written to file t-02 and t-05 and diffed, not printed whole.

REPORT PATH: state/consults/2026-12-17-strings-g-ac10-shell-wordings-twin-on-release-v0-2-attributes-e2e-tester-report.md

No call was refused.
