THE MEMORY FROM OPEN TO OPEN: the app's own process: branch same-page mixed, branch reload grows, main same-page mixed, main reload mixed; its handles flat, mixed, flat, flat; the web view's processes grows in renderer and GPU process (private bytes, both same-page runs; in none in both reload runs; handles grow in none); opens admitted 32 of 32; windows lost none; floors held yes

**Answer.** On the branch, the app's own process grew under the rule when the page was reloaded before each open, and not when the file was opened again in the same page.
- This is one run per case.
- Main did not grow under either act.
- The two same-page runs did rise in the app's process (253 to 368 MB and 246 to 310 MB from point 2 to point 8, unevenly), and so did main reload (245 to 366 MB). The rule calls all three mixed.
- I name no cause: no line I printed shows one.
- R1 did not grow under the rule, so the ruling's further runs for that case are not triggered by it. I started none.

**Model.** I observe claude-sonnet-5-6 (Sonnet 5.6). I know of no override. There was no context handoff. I have no usage figures.

**Tables.** MB is 1,048,576 bytes of private bytes; h is the handle count. "Rest end" is UTC on 2026-12-26; each rest began 30 s earlier. A value is the lowest in the last 15 s of the rest. "App highest" is the highest app value since the point before.

R1, branch, same-page

| pt | rest end | app MB | app h | renderer MB | rend h | GPU MB | GPU h | browser MB | br h | app highest MB |
|---|---|---|---|---|---|---|---|---|---|---|
|0|03:45:40|6.3|361|110.2|334|36.8|455|34.7|1283|6.3|
|1|03:46:34|189.8|396|599.9|346|360.4|477|33.9|1291|4140.4|
|2|03:47:30|252.8|392|1068.3|349|630.9|479|33.7|1276|3978.0|
|3|03:48:25|323.8|408|1538.9|352|907.6|482|33.7|1275|4383.4|
|4|03:49:23|283.7|392|2133.8|377|1186.2|488|33.6|1274|3960.1|
|5|03:50:23|284.1|392|2476.7|358|1456.5|489|33.8|1288|4255.0|
|6|03:51:23|366.6|412|2941.7|361|1729.0|492|33.8|1282|4244.2|
|7|03:52:53|329.2|396|3533.3|382|2007.8|495|33.8|1277|4550.6|
|8|03:54:03|367.7|408|3875.0|367|2282.1|496|33.8|1272|4324.7|

R2, branch, reload

| pt | rest end | app MB | app h | renderer MB | rend h | GPU MB | GPU h | browser MB | br h | app highest MB |
|---|---|---|---|---|---|---|---|---|---|---|
|0|04:02:04|6.1|362|109.1|334|36.8|455|35.0|1281|6.1|
|1|04:02:58|220.4|393|606.3|345|360.3|477|34.2|1295|4006.4|
|2|04:03:53|362.9|409|610.1|345|359.1|475|34.0|1278|3390.9|
|3|04:04:48|543.1|445|611.4|345|359.0|475|34.2|1277|4326.8|
|4|04:05:44|761.7|482|611.3|340|358.9|475|34.2|1276|4624.6|
|5|04:06:42|974.8|506|612.4|340|359.0|473|34.2|1276|4820.4|
|6|04:07:40|976.7|526|620.0|340|359.5|473|34.4|1283|5014.0|
|7|04:08:38|1051.4|550|617.8|340|361.1|473|34.5|1279|5124.3|
|8|04:09:37|1073.3|566|615.3|340|361.3|475|34.3|1274|4983.0|

R2's app handles rose at every step, but by 1.38 times from point 2 to point 8, so the rule says mixed. Its private-byte steps from point 5 on are smaller than the earlier ones (974.8, 976.7, 1051.4, 1073.3).

R3, main, same-page

| pt | rest end | app MB | app h | renderer MB | rend h | GPU MB | GPU h | browser MB | br h | app highest MB |
|---|---|---|---|---|---|---|---|---|---|---|
|0|04:19:16|6.2|362|115.5|334|37.0|455|35.2|1282|6.3|
|1|04:20:10|230.2|395|605.7|351|361.5|477|34.4|1291|3876.0|
|2|04:21:02|245.7|389|1074.6|354|636.9|477|34.2|1278|3724.6|
|3|04:21:57|335.9|407|1544.0|357|911.7|482|34.2|1278|4133.0|
|4|04:22:52|300.2|391|2141.6|377|1187.6|485|34.2|1276|4266.8|
|5|04:23:48|363.5|409|2477.8|358|1459.4|489|34.2|1276|4213.8|
|6|04:24:47|439.2|409|3059.0|377|1734.6|494|34.3|1283|4520.6|
|7|04:25:45|311.9|397|3528.2|380|2013.4|493|34.3|1279|4393.4|
|8|04:26:46|310.0|397|3989.1|383|2287.5|504|34.4|1275|4452.4|

R4, main, reload

| pt | rest end | app MB | app h | renderer MB | rend h | GPU MB | GPU h | browser MB | br h | app highest MB |
|---|---|---|---|---|---|---|---|---|---|---|
|0|04:32:37|6.2|364|110.5|334|36.8|455|35.7|1281|6.3|
|1|04:33:28|227.8|411|606.4|340|358.8|477|34.3|1288|2734.5|
|2|04:34:20|245.3|393|611.8|340|361.1|475|34.2|1278|3967.5|
|3|04:35:13|280.1|393|613.3|340|359.6|475|34.4|1277|3979.4|
|4|04:36:09|252.3|393|620.6|340|359.4|475|34.5|1276|3971.7|
|5|04:37:05|265.1|393|618.9|340|359.2|475|34.3|1276|4068.6|
|6|04:38:02|297.4|393|622.2|345|360.7|475|34.5|1284|4080.2|
|7|04:39:00|264.7|399|619.1|345|362.2|473|34.6|1279|4141.8|
|8|04:40:00|365.9|415|617.5|345|363.0|475|34.7|1279|4243.8|

**Other processes and checks on the runs**
- The two utility processes and the crashpad handler were flat in private bytes and handles in all four runs.
- Each of the app, renderer, GPU and browser kinds had one process id for its whole run. No process was listed as orphan.
- All 32 opens answered `{"kind":"admitted"}`.
- At points 1 to 8 of every run the residency sentence was this, verbatim: "Showing 400000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."
- The status bar also held the source-watch placeholder line, and on main a scale line.
- The page's time origin stayed the same through R1 and R3 and changed before every open in R2 and R4, so each act happened as named.
- The residency instrument read back as not enabled at every point.
- Lowest free memory of the machine, as a share of the run's first reading: R1 75, R2 85, R3 73, R4 86 percent.

**What the four runs do not show**
- What holds the memory, or why.
- Whether R2's growth repeats or levels off; there is one run per case and eight opens.
- Anything about a release build. These were `tauri dev` runs with a debug Rust build and the Vite dev server.
- Anything about another file, a filter, a Cancel, a pan or a drag.
- Why branch reload and main reload differ. The two checkouts differ in many files, and no change is tied to the difference.
- How much of the same-page renderer figure comes from the harness. The copied page instrument keeps its event lists for the life of the page, and a debugger connection was attached throughout.
- VRAM. The GPU process figure is its private bytes.
- Peaks shorter than the sampling interval of about 2 s.

**The four failure classes, although this goes to no gate**
- Interface: the open is the dev-build test hook `openPath`, which runs the app's own admit path, not the file dialog. The reload is a driver reload, not a user action.
- Claims: each table comes from the logs named below, which exist.
- Operator-facing lines: I wrote no results file.
- Reaching the end: all four runs reached point 8.

**Scripts** (all in `D:\wt-data\memrun-1226\t`; bytes, sha256)
- `t-02-check.sh`, 785, `2605a9cb0af0d787992be16cc73647cbb506b0c2770d6363bce744634332106a`
- `t-03-proclist.ps1` (copy), 1234, `c31589ebbbe6d1d7f6ead7ffa0158a3cee470c91aa9f021e67b4efcf0a3d7c0e`
- `t-04-memrun-drive.mjs`, 11139, `6d86c5543bffc6e4d5a3f5b1b22ee25db494784d2bf1eb8d988822c8f4a45a86`
- `t-05-sampler.ps1`, 2774, `72e63da87aff77843960173b1d2bddd2fdbcac205857ebf285eee680d712349e`
- `t-06-run.sh`, 719, `a1c23faacda1cfdb95f55c4ac33e6512b4a98f77bc41be31dc7bc8bb977a0e12`
- `t-07-table.mjs` (holds the rule; written and tried before R1), 4748, `a46c7ebbabbb6abbaaa749acb50ca31afe8ca8e381a4568c75b192bfa0d6a7b8`
- `t-08-trial.mjs` (made-up input, output in `t-11-trial.log`), 1163, `cd9db8150058727988fbe46ff2aa3a837a5252d187dcd3bd4fc3e9480dfd33f9`
- `t-22-leftovers.ps1`, 732, `02f297933415d41a4a096bf4e15d48de2dd88d44b7cecfe02da83be150c8d007`

Sampler diff against `t-07-sampler.ps1`, verbatim:
```
39c39,40
<   [Console]::WriteLine(("{0}|n={1}|{2}" -f (Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ss.fffZ'), $parts.Count, ($parts -join ';')))
---
>   $free = (Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory
>   [Console]::WriteLine(("{0}|n={1}|{2}|free={3}" -f (Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ss.fffZ'), $parts.Count, ($parts -join ';'), $free))
```

**Logs** (same folder)
- R1: `t-13-run-R1.log`, `t-14-sampler-R1.log`
- R2: `t-15-run-R2.log`, `t-16-sampler-R2.log`
- R3: `t-18-run-R3.log`, `t-19-sampler-R3.log`
- R4: `t-20-run-R4.log`, `t-21-sampler-R4.log`

**Builds.** `t-12-build-branch.log` and `t-17-build-main.log` both end with `build rc=0`. Each compiled one crate, `spatial-ide-shell`, so DuckDB was not compiled from the start and both targets were whole.

**Holds** (`m-01-hold.txt` to `m-04-hold.txt`). Each shows the hold taken with affinity FFFF, both disks above floor before and after, "app free after 0 s", and the release. There were 6, 7, 6 and 5 waiting lines. Each run ended with driver rc 0, sampler rc 0 and rc 0. No start was repeated.

**Opening and closing checks** (`t-01-before.log`, `t-23-after.log`), the same both times:
- Branch HEAD `18036c1ea63847358e701efe11908581c5249877` and main HEAD `a0dc4da81b03185f491033ae9c77a37fa8ba62ac`, both porcelains empty.
- File 1025956625 bytes, sha256 beginning d87b65d8.
- Floor held on both disks.
- No `spatial-ide-shell.exe`, and nothing listening on 5180 or 9223.

**Processes stopped.** None. The listing (`t-24-leftovers.log`) matched only three `bash.exe` processes belonging to my own listing call, which I left alone.

**Departures from the brief:**
- The store folders are `store/spatial-r1` to `spatial-r4`, not the bare run names. Main's `e2e/lib.mjs` keeps a given `LOCALAPPDATA` only when its last name begins `spatial-`, and otherwise makes its own. R3 and R4 print the store as kept.
- The driver leaves out the Navigate click in `freshOpen`, because you asked for no click.
- The copied page instrument is installed in same-page runs too, once, before point 0. `quiet` needs it.
- The app's own output was not captured. The `app.log` copies (`appout-R1.log` to `appout-R4.log`) are 0 bytes, and the branch checkout's `e2e/out/app.log` is itself 0 bytes. So I cannot say from it what `tauri dev` compiled, and no profile folder line was printed.
- I added a trial of the table script (`t-08`) before the first run.

REPORT PATH: state/consults/2026-12-26-the-memory-of-the-app-from-open-to-open-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed as handed back, unchanged. The custodian computed the private memory of every process kind at every point again from the samplers' lines, by a script of its own, and every value it compared is as the report's tables have it, rounded. These are development builds with the development server, one run for each case; no figure here is a claim of performance, and none is held against docs/08.


