CANCEL, R1 AND THE OVER-BUDGET LINE at a0dc4da81: R1 STOPPED: the launch did not open the port again, so no start was made and the fault was neither shown nor refuted. Valid tries 0, of starts 0. OB cannot say: not run, 0 of 0 starts with a tile that had rows and no end, on no file. The control's sentence at rest: none, not reached. Warm-ups 2 (the two ended attach waits of the first report; the third ended one, in this report, is the stop that you ordered as the end). Processes stopped: no, none of mine were left. Floors held: yes.

Model: I observed myself as Sonnet 5.5 (claude-sonnet-5-5). There was no override and no context handoff. No token figures are at hand.

Nothing was measured, so there are no R1 or OB numbers and no pictures. No result claim here points to a results file. On the four failure classes, the harness uses the product's own launcher and the page's own hooks. The other three have no measurement to apply to.

**Step 1: the launcher's own build, seen**
- Hold m-05, log t/t-07-cargo-nodefault.log. The command was `PREFIX timeout 3600 cargo build --no-default-features --color never --locked --manifest-path D:/wt/cancel-runs-1224/frontends/shell/src-tauri/Cargo.toml`. It finished: `Finished dev profile [unoptimized + debuginfo] target(s) in 13m 34s`, rc=0. It compiled duckdb, spatial-engine and spatial-kernel again, although the first build had just built them. I did not look for why.
- On the flags: `npx tauri dev --help` names no cargo flags, only `--features`. So the help does not confirm `--no-default-features`.
- The process list below does confirm it, in what the launcher runs: `cargo run --no-default-features --color always --`, a child of the tauri CLI. The `--locked` flag and the manifest path are not in what the launcher printed, so those are mine.

**Step 2: one launch by the driver (hold m-06, appfree "app free after 0 s", log t/t-09-all.log)**
- The driver is t/drive-cancel2.mjs, with the process-list writer added. The lists are in t/t-08-procs.log, at 60, 150 and 280 s of the wait.
- The wait ended with `attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms -- see e2e/out/app.log`, rc=1. The app never started; app.log is again 0 bytes (t/appout-r2-app.log).
- What the three lists show, by their content (t/t-08-procs.log is 28,729 bytes):
  - A chain of `cmd`, `npx`, `tauri dev --config D:\wt\cancel-runs-1224\frontends\shell\e2e\out\tauri.e2e.conf.json`, then `npm run dev` and vite with its esbuild.
  - Under the tauri CLI, `cargo.exe run --no-default-features --color always --` (pid 20156 at all three times).
  - `build-script-build.exe` of `libduckdb-sys-336538165bfca2a1` (pid 22376), with a fan of `clang-cl.exe` children compiling duckdb sources. That is 17 children at 60 s, 17 at 150 s and 17 at 280 s, a different set of pids each time.
  - No shell exe, no `rustc` for the shell's library, and no cargo child other than that build script appear in any of the lists.
- So at 280 s the launcher's cargo was still inside the duckdb build script. I do not give a cause for why it rebuilds duckdb after the 13m 34s build of the same flags. The two things that differ are the launcher's environment and its working folder.
- This is the end per your order. No further launch was made.

**Closing check (t/t-10-after.txt)**
- HEAD is a0dc4da81b03185f491033ae9c77a37fa8ba62ac and the status is empty.
- H.parquet's hash is d87b65d8...199f41, unchanged. The floors held, before and after, in every hold.
- No spatial-ide-shell.exe runs, and no process with cancel-runs-1224 in its command line remains.
- A listener on 5180 stands (pid 66016, vite of D:\wt\firstlook-b-1224), and `cargo run --no-default-features` and rustc of another worker are running. They are not mine and I left them.

**Driver:** t/drive-cancel2.mjs, 18,713 bytes, sha256 6c3fa216313fbca315f6040cd76657bcc165bbafa8dc9aeccaad3852802ffd7c. It is drive-cancel.mjs (27,190 bytes, 8cc58ee78432f8dde31a02301ee7ec58157a75135f30280edb1788bacc28139f) plus the 60, 150 and 280 s process lists, an `all` mode (R1, then OB on H.parquet, then polygons-100k.parquet if H gave fewer than two starts with a tile that had rows and no end), and `let WHICH`. Its test logic (the press, the voids, OB) has still never run. The stand-in for a tile that has ended, the instrument being on, and a start being a page reload are as I said in the first report.

**Commands (rc):**
- hold m-05 build (rc 0)
- hold m-06 launch (rc 1, the stop above)
- earlier: the npm and cargo builds (rc 0), and the two first launches (rc 1 each)

**Choices I made:**
- run-05-all.sh, the script that starts the launch, was written by a shell heredoc, not by the Write tool.
- Every new file is under t, none overwritten.

**Departures from the brief:** the heredoc above; the placeholder call of the first report; otherwise none.

**Files:** all in D:/wt-data/cancel-runs-1224/t (t-07, t-08, t-09, t-10, m-05, m-06, run-04, run-05, drive-cancel2.mjs, appout-r2-app.log).

REPORT PATH: state/consults/2026-12-24-a-cancel-just-after-a-move-run-r1-and-the-over-budget-line-after-a-cancel-second-start-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed as it arrived, (5173 bytes, sha256 33a40ee54924c340d3687032304642903539ec0cf00b9cf1a7b02c96db695b56). Two sizes in it are changed one for the other: t/drive-cancel2.mjs has 28,729 bytes and t/t-08-procs.log has 18,713; the driver's hash is right. The cause, read by the custodian afterwards in the build folder: cargo reads the worktree's .cargo/config.toml from the folder it is started in, the brief's command named the manifest and no folder, and so the builds made beforehand compiled the bundled DuckDB without the compiler and the flag that the file sets, and the launcher compiled it again inside its own time. A fault of the brief; it is corrected in the briefs not yet sent, and the tester goes on. The third report has the runs.
