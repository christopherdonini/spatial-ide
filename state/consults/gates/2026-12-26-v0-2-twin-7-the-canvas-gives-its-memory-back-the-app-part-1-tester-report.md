TWIN 7, THE APP, PART 1: T1 at the base: contexts 4, canvases 4, listeners 4; the canvas follows the window yes; opens admitted 4 of 4; windows lost none; floors held yes

**Model and handoff.** I observe Sonnet 5.6 (`claude-sonnet-5-6`). I know of no model override. There was no context handoff. Usage figures are not at hand.

**T1 against section 5's prediction.** Predicted: contexts 4, canvases 4, listeners 4, and the canvas's `width` and `height` change. All matched, so by section 5 the instrument sees the fault in this tree. One life, mode `size`, measure build, Windows.

Counts after the forced collection and the rest, verbatim:
- `COUNT|4-after-collection|contexts=4|canvases=4|sockets=0|socket readyStates=[]`
- `LISTENERS|4-after-collection|{"queriesNoted":4,"queriesLiving":4,"listenersNoted":4,"listenersLiving":4,"livingByOpen":{"1":1,"2":1,"3":1,"4":1}}`

**The opens.** Each answer was `{"kind":"admitted"}`.

| Open | File | residentCounts: features / vertices | How the quiet ended |
|---|---|---|---|
| 1 | A | 400000 / 2000000 | not quiet at the 120 s limit (120182 ms) |
| 2 | A | 400000 / 2000000 | not quiet at the limit (120043 ms) |
| 3 | B | 4143 / 432677 | quiet (3817 ms) |
| 4 | A | 400000 / 2000000 | not quiet at the limit (120127 ms) |

- The form says file A waiting to the limit is expected.
- At open 3 the status text read "10960 features loaded" while `residentCounts` read 4143. I report both as printed and did not look into it.

**The change of the window's size** (the page saw it: true; canvas changed: true).

| Reading | canvas width x height | client width x height | ratio | canvas minus client x ratio | inner window |
|---|---|---|---|---|---|
| before | 668 x 712 | 668 x 712 | 1 | 0 px | 1280 x 800 |
| after | 828 x 792 | 828 x 792 | 1 | 0 px | 1440 x 880 |

**Page errors.** None (`page errors=0`). No `REQUEST-FAILED` and no `HTTP-STATUS` line was printed. The 404 that main's runs saw before the first open did not show here. The response listener starts when the driver attaches, so a request answered before that would not be printed.

**The window** stayed to the end (`window lost=false`). The driver stopped the app itself and exited 0.

**The store and the audit folder.** `store/spatial-t1` held no file after the run, and `audit` held none. By reading `engine/src/app_dirs.rs`, the kernel takes its data folder from `LOCALAPPDATA`. I did not establish whether this run had anything to write there. The app's first output line names a folder under the profile (not printed, as briefed).

**The driver**
- Source: `D:/wt-data/canvasfree-runs-1226/t/t-02-memrun-drive.mjs`, sha256 `15881310511acc2c7165872cb3f2d1516df03739fa4a521d76a5642c4006d42a`.
- Copy used: `D:/wt-data/twin7-runs-1226/t/t-02-memrun-drive.mjs`, sha256 `047142bb088644d950259f988ef771b8301f6fda7af0f9ad5f297fac48009e6b`. The hash was the same after the run.
- Helper: `t-01-proclist.ps1`, a byte copy of main's `t-03-proclist.ps1` (both sha256 `c31589ebbbe6d1d7f6ead7ffa0158a3cee470c91aa9f021e67b4efcf0a3d7c0e`). The driver calls it only at a loss of the window.
- It takes the checkout and the kind as arguments and the target from `CARGO_TARGET_DIR`, so it serves T1 to T3 unchanged. `node --check` passed.

The whole difference, verbatim (`t-03-driver.diff`):

```
1,5c1,5
< // Driver for "memory from open to open, second" (2026-12-26): a build with the release profile, no page instrument.
< // Life "same-page": point 0 with no file open, eight opens of one file, then the prints.
< // Life "second": a wrap of matchMedia before the first open, four opens, the prints, the earlier canvases' listeners taken away,
< // the prints, and, only where no fall shows there, the living observers disconnected and the prints once more.
< // A copy of D:/wt-data/memrun-1226/t/t-04-memrun-drive.mjs (read only) with the changes named in the brief.
---
> // Driver for the app runs of v0.2 twin 7, "the canvas gives its memory back" (form section 5): one life of the app.
> // A wrap of matchMedia before the first open; four opens (A, A, B, A), each waited until quiet; a forced collection and a rest;
> // the counts of living contexts, canvases, sockets and listeners, with nothing removed; then the window made larger, and in mode a3
> // also an emulated change of the pixel ratio and the counts once more. Twin 7's runs use mode size.
> // A copy of D:/wt-data/canvasfree-runs-1226/t/t-02-memrun-drive.mjs (read only) with the changes that section 5 of the form lists.
7,8c7,8
< // It asserts nothing but what ends the run: it prints what the page said.
< // THE-CANVAS-GIVES-ITS-MEMORY-BACK section 5: a copy of D:/wt-data/memrun2-1226/t/t-04-memrun-drive.mjs, its second life, with the changes the form lists.
---
> // It asserts nothing but what ends the run: it prints what the page said, the address of every request that fails and of every
> // answer with a status of 400 or more included.
18c18
< const T = "D:/wt-data/canvasfree-runs-1226/t";
---
> const T = "D:/wt-data/twin7-runs-1226/t";
52c52
<       const out = childProcess.execFileSync("powershell.exe", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", `${T}/t-03-proclist.ps1`], { encoding: "utf8", timeout: 60000 });
---
>       const out = childProcess.execFileSync("powershell.exe", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", `${T}/t-01-proclist.ps1`], { encoding: "utf8", timeout: 60000 });
205a206,207
>   page.on("requestfailed", (r) => emit(`REQUEST-FAILED|url=${r.url()}|error=${r.failure()?.errorText ?? null}|wall=${new Date().toISOString()}`));
>   page.on("response", (r) => { if (r.status() >= 400) emit(`HTTP-STATUS|status=${r.status()}|url=${r.url()}|wall=${new Date().toISOString()}`); });
```

**The build at the base**
- `npm run build:measure` from `D:/wt/twin6-build-1226/frontends/shell`, `rc=0`.
- Program: `D:/wt-targets/twin7-base-1226/release/spatial-ide-shell.exe`.
- Compiler line, verbatim: `CXX_x86_64-pc-windows-msvc = Some(clang-cl)`. It is in the `libduckdb-sys` build script's `output` file under the target (`release/build/libduckdb-sys-6f12b9b82e30e21b/output`), not in npm's log.

**What the run does not show**
- Nothing at the head, and nothing on a development build.
- Nothing about the pixel ratio, a page zoom or the display's scale.
- No amount of memory and no speed.
- Nothing about the file dialog (opens were made by the test hook), or about macOS or Linux.
- It is one life.

**Holds and exit codes**
- Build, `m-01-hold.txt`: two `MACHINE_WAITING` lines, `MACHINE_HOLD shared ... affinity=FFFF`, floors above before and after, `MACHINE_RELEASED`. Command `rc=0`.
- T1, `m-02-hold.txt`: `MACHINE_HOLD shared ... affinity=FFFF`, floors above, `app free after 0 s`, floors above after, `MACHINE_RELEASED`. Command `rc=0`.

**Opening and closing checks**
- Before and after: HEAD `ce3a44000aed7555f437e0eb203d878863297ae7`; its tree and the tree of `87a21f463e61c46b0f6d321403766a881bedea76` are both `d144760544fd4bd4e2b63964dd60c0651e2a273d`; status empty.
- Before and after: file A `d87b65d8...9e2199f41` and file B `9ecd7924...f806ca6043`, matching the form's hashes.
- Before and after: floors above, no `spatial-ide-shell.exe`, nothing listening on 5180 or 9223. Closing checks are in `t-08-closing.log`.
- **Processes stopped:** none (`matches=0`).

**Command lines ready for part 2.** Each goes where `<command>` stands in the brief's hold line, after `appfree.sh`. `<head>` is the head's checkout and `<htarget>` its target; neither was named to me.

`PREFIX` below is `TMP=D:/wt-data/twin7-runs-1226/tmp TEMP=D:/wt-data/twin7-runs-1226/tmp SPATIAL_IDE_AUDIT_LOG=D:/wt-data/twin7-runs-1226/audit/audit.log CARGO_TARGET_DIR=<htarget> CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16`, written out in full.

- Head build, from `<head>/frontends/shell`: `PREFIX npm run build:measure`
- T2: `PREFIX LOCALAPPDATA=D:/wt-data/twin7-runs-1226/store/spatial-t2 MR_RUN=T2 MR_APPOUT=t-NN-appout-T2.log node D:/wt-data/twin7-runs-1226/t/t-02-memrun-drive.mjs <head>/frontends/shell measure 1200 size`
- T3 warm-up: `PREFIX LOCALAPPDATA=D:/wt-data/twin7-runs-1226/store/spatial-t3w node D:/wt-data/twin7-runs-1226/t/t-09-warmup.mjs <head>/frontends/shell`
- T3: `PREFIX LOCALAPPDATA=D:/wt-data/twin7-runs-1226/store/spatial-t3 MR_RUN=T3 MR_APPOUT=t-NN-appout-T3.log node D:/wt-data/twin7-runs-1226/t/t-02-memrun-drive.mjs <head>/frontends/shell dev 1200 size`
- T4, from `<head>/frontends/shell`: `PREFIX LOCALAPPDATA=D:/wt-data/twin7-runs-1226/store/spatial-t4 npm run e2e:regression`, then `PREFIX npm run e2e:reopen`

`t-09-warmup.mjs` is a byte copy of main's `t-06-warmup.mjs` (sha256 `408ac36900a80afa7dd3576972c360f3f0280c826b5fc14a2c143f12b48b9f88`).

**Two things part 2's message needs to settle**
1. **T4's fixtures are in an off-limits folder.** Both suites have fixture paths written into them under `C:\dev\spatial-ide\target\fixtures\manual-walkthrough` (`e2e/regression.mjs`, `e2e/reopen.mjs`). This brief puts `C:/dev/spatial-ide` off limits. T4 needs leave to read that folder.
2. **The cleanup script may miss head processes.** `t-05-leftovers.ps1` matches `twin7-runs-` and `twin7-base-` only. If the head's target is named otherwise, the app left running after `e2e:regression` will not be listed.

**Departures from the brief:**
- While the build ran I made one call that served only to wait (a line count of my own script). The brief bars that.
- In `D:/wt-data/canvasfree-runs-1226/t` I read more than the driver and the scripts it needs: `t-01-build-base.log`, `t-05-edit-driver.mjs`, `t-06-warmup.mjs`, `t-07-leftovers.ps1` and `m-09-hold.txt`, all read only. I also copied the warm-up script for T3.

**Four failure classes, for this harness**
1. Interface: the driver opens files by the app's test hook `openPath` on a measure build, not by the file dialog. It counts objects over the debugging port. It adds no hook to the app.
2. Claims point to reports that exist: the numbers above are in `t-06-run-T1.log` in `D:/wt-data/twin7-runs-1226/t`. No results file in the repository was written.
3. Operator-facing lines: the driver's header now describes this driver, at the base commit named above. I wrote no results-file line.
4. Assertions reached: the run reached all three counts and both size readings. The driver itself asserts only what ends the run, so I did the comparison with the prediction by reading its output.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-the-app-part-1-tester-report.md

No call was refused.

---

**Filed by the custodian as the tester gave it, unchanged. The custodian compared the three counts, the opens, the window's line and the driver's hash with the run's own log: each as the report says.**
