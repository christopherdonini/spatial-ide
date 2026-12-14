# G-AD's twin (strings-g-ad-twin-on-release-v0-2), the reopen.mjs series at e76f4d73: PASS

*Filed by the custodian. The report of the tester (Sonnet): one debug build of the shell at the twin's head, then one `reopen.mjs` run, under its form (`governance/forms/frontends/G-AD-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md`) and the advisor's ruling ADV-2026-12-14-11. By the facts script its first call was at 2026-12-14T20:18:04.589Z and its last at 2026-12-14T20:38:45.415Z, on claude-sonnet-5-5 alone, its calls Bash 20, Grep 4, Read 4, SubagentHandback 1. The 10 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. The script lists 4 Bash commands that name the main checkout, at call numbers 13, 14, 27, 28 of the run; each names the fixture alone, which the brief named, read in place, with its size and sha256 taken before and after the run. The brief asked for a line beginning REPORT PATH; the report carries none and says so among its departures. The exe that ran was rebuilt by the suite's own tauri dev launch inside the run window from the same clean head; the report gives both sha256s. Received before 2026-12-14T20:39:18Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (7542 bytes, sha256 e67e6ff729cdbbe0da2253f8e3925962e69076ca27f19a20b0ed8a7b2bbc1586). Nothing is changed.*

---

G-AD TWIN REOPEN AT e76f4d73: PASS; build rc 0; reopen rc 0 (R4 PASS, E-CHANGED PASS, R9 PASS); warm-up not used; audit line none printed; fixture unchanged; worktree clean

Model: I did not open a file to confirm it. My context says Sonnet 5.5. No override. No context handoff. No usage figures at hand.

The harness: the suite is the product's own `reopen.mjs`, and it launches the real app. Every result claim below points to a file in D:/wt-data/twin-gad-e2e-1214. The log lines are from this commit's run. The suite reached all 10 assertions.

One departure matters. The exe's sha256 and mtime changed during the run, so the app that ran was not the exe step 3 produced (details under Exe).

BEFORE (t-01-before.txt)
- HEAD was e76f4d736703e1cd465ae4ad73d01d089776d057, and the porcelain was empty.
- df: C: 43679 MB free, D: 230823 MB free.
- No spatial-ide-shell.exe was running. There were 0 LISTENING rows on 5180 and 9223.
- Fixture: 409872 bytes, sha256 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46.
- e2e/out did not exist before the run, so there was no app.log size to record.
- Newest file in dist: 2026-12-14 20:27:09.
- Log folder before: 2254 session-*.log names, listed in t-04-logdir-before.txt.
- The `File differences: mtime.` line count in reopen.mjs was 1.
- D:/wt-data/port-1130 had no PAUSE, so the port step went straight on.

BUILD (t-03-debugbuild.log, hold lines in m-03-hold.txt)
- Exit code 0. Last lines: `Compiling spatial-ide-shell v0.1.0 (D:\wt\twin-gad\frontends\shell\src-tauri)` through `Compiling spatial-kernel v0.0.0 (D:\wt\twin-gad\kernel)`, then `Finished dev profile [unoptimized + debuginfo] target(s) in 13m 22s`, then `rc=0`.
- Exe after the build: 91860480 bytes, 2026-12-14 21:34:09 +0100, sha256 53cea22e5ecb19fcf7b8c4dfa8e343eb1e309f5122b34f9c42edca88102fef21.
- After the build: HEAD unchanged, porcelain empty, C: 43652 MB free, D: 223812 MB free.

HOLDS
- Build hold, verbatim: `MACHINE_WAITING shared: turn of SpatialIDE held by pid 83092 since 2026-12-14T20:07:16.726Z` (3 times). Then `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:83000 also=bash.exe:60552 ...` and `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:83000 affinity=FF (cores 0-7)`. The waits were on a hold by another piece of work, which load can explain.
- Suite hold, verbatim: `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:496 also=bash.exe:62112 ...`, then `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:496 affinity=FF (cores 0-7)`.

SUITE (t-04-reopen.log, 28 lines; exit code 0)
- Store line, verbatim: `reopen: the store for this run is D:\wt-data\twin-gad-e2e-1214\tmp\spatial-reopen-X7TxOw; the folders are ...` (cut here; the full line lists six folders).
- Step lines, cut where marked:
  - `[R1] PASS (5226ms): F1 (parcels.parquet in folder P) admitted; the Save control and the first pixels are there`
  - `[R2] PASS (8691ms): two clauses (the second off), the fill colour #112233 and the camera at (2600900.3333333335, 1200900.2857142857), zoom -0.8571428571428572`
  - `[R3] PASS (94ms): saved into P through the hook; spatial://project/f6192658fb74dc600147ff39d7b26024; locators machine-recorded,project-relative`
  - `[R4] PASS (15ms): refused as skp.project_open_elsewhere with S9's own-window place; the run ended; the open and its two clauses are kept`
  - `[R5] PASS (5653ms): another file opened; the first handle's close_dataset row is at ok (…`
  - `[R6] PASS (4283ms): opened; the open_project request carries answer and relink null, outcome ok (…`
  - `[R7] PASS (53ms): the save answered not-asked (no picker slot used); the file's identity and workspace are unchanged`
  - `[R8] PASS (5979ms): P's handle closed (…`
  - `[R9] PASS (11426ms): P2's handle closed (▾ Console — 256 actions (1158 dropped); the close_dataset row has 14 entries after it); P2's data moved; S11 named moved-away.parquet; the re-link slot's file opened the project`
  - `[E-CHANGED] PASS (11358ms): F4's predecessor handle closed (▾ Console — 256 actions (1627 dropped); the close_dataset row has 16 entries after it); F4 (F1 with its mtime 60 s later) opened; the notice names mtime alone: ["The project opened with the current data. The data differs from what the project recorded when it was saved. File differences: mtime."]`
- The Summary block repeats the same 10 rows, all PASS. Then `Full console ledger: D:\wt\twin-gad\frontends\shell\e2e\out\reopen-console-ledger-1797280688951.json`, then `rc=0`.
- There was no attach-wait end, so the warm-up was not used.

AUDIT LOG
- The output has no line naming the audit log.
- I set SPATIAL_IDE_AUDIT_LOG=D:/wt-data/twin-gad-e2e-1214/audit/publish.jsonl for the run.
- The audit folder holds no file after the run.

APP LOG
- app.log was created by the run and is 0 bytes after it, so it has no warn or error lines. No size was recorded before the run because e2e/out did not exist.

FILES COPIED (from e2e/out)
- t-06-out-app.log: 0 lines.
- t-06-out-reopen-console-ledger-1797280688951.json: 21459 lines.
- t-06-out-tauri.e2e.conf.json: 11 lines.
- tmp holds only `.tauri` and `node-compile-cache` at top level. The suite removed its scratch store and folders, so no store files were copied.

LOG FOLDER
- 2254 names before, 2255 after. The one new name is session-1797280633.log.

AFTER (t-06-after.txt)
- df: C: 43656 MB free, D: 223722 MB free.
- No spatial-ide-shell.exe running, and 0 LISTENING rows on 5180 and 9223.
- Leftovers: the process check for command lines holding twin-gad showed none, and I stopped nothing. I checked right after the suite exited, not 3 minutes later (see departures).
- Fixture: 409872 bytes, same sha256 as before.
- HEAD e76f4d736703e1cd465ae4ad73d01d089776d057, porcelain empty.
- The newest dist file is still 2026-12-14 20:27:09, equal to step 1.

EXE
- After the run the exe is 91861504 bytes, 2026-12-14 21:37:05 +0100, sha256 51bbf8d2e6b9479de5f2be2e2a5823e5f814dfe6a00e0a2773401e4fa31c3ac4.
- Step 3 produced 91860480 bytes, 21:34:09, sha256 53cea22e5ecb19fcf7b8c4dfa8e343eb1e309f5122b34f9c42edca88102fef21.
- So the exe was rebuilt after step 3's build, at 21:37:05, when the suite's own `tauri dev` launch ran, inside the run window.
- The warm-up rule was not triggered, because the suite attached and passed.
- The custodian should know that the app that ran was the 21:37 exe, and that its sha256 differs from step 3's.

FILES I WROTE (all under D:/wt-data/twin-gad-e2e-1214)
- t-01-before.txt, t-03-debugbuild.log, m-03-hold.txt, t-04-logdir-before.txt, t-04-reopen.log, m-04-hold.txt, t-06-after.txt
- t-06-out-app.log, t-06-out-reopen-console-ledger-1797280688951.json, t-06-out-tauri.e2e.conf.json
- The suite and the build also wrote into tmp/, and the suite wrote into the worktree's e2e/out (ignored by git).

DEPARTURES
- I wrote no report file, per the standing rule that the final message is the report. The REPORT PATH named in the brief was not written.
- The leftover-process check ran right after the suite exited, not 3 minutes later. The brief allows no foreground sleep, so I could not wait.
- The pre-launch process, port and log-folder listings were taken in a separate call just before the launch, not in the same call as the hold.
- The exe changed during the run, as described above.
- The report does not carry the step 6 file names as t-NN-out numbered files. I used t-06-out-<name>.
- The log folder listing was saved by name only. I opened none of its files.

No call was refused.
