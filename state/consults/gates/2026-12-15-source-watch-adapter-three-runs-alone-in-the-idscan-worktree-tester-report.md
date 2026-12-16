IDSCAN OBS, source_watch_adapter x3 at 25eea59e with the worker's tree: run 1 PASS rc 0; run 2 PASS rc 0; run 3 PASS rc 0; tree unchanged

(Model: Sonnet 5.5 per my harness note. No override, no handoff. Report path given in the brief: state/consults/gates/2026-12-15-source-watch-adapter-three-runs-alone-in-the-idscan-worktree-tester-report.md. I wrote no report file, as the brief says "write no report file", so the caller files this message. No usage figures.)

Four failure classes, as they apply here: (1) the harness is the real cargo test binary `source_watch_adapter`, run alone with the worker's target, TMP and worktree config; (2) every result below points to a log in D:/wt-data/idscan-obs-1215; (3) the lines below describe this run at HEAD 25eea59e plus the worker's three uncommitted files; (4) each run reached its pass/fail line (`test result:` and rc).

**Step 1 (t-01-before.txt)**
- HEAD 25eea59ef311728b34aa0cfc0534bfbbd0f66611. Porcelain was exactly the three lines ` M engine/src/cancel.rs`, ` M engine/src/dataset.rs` and ` M engine/src/index.rs`.
- sha256: cancel.rs bd9c69e3025a86cf…59a8a; dataset.rs 7376ef0d33e6347f…84b; index.rs 21e8c6d87894429877573b…2a7 (full values in t-01).
- df -m before: C: 42115 MB available, D: 219843 MB available. Both were above the floors.
- TMP top-level names: 30 (list in t-01b-tmpnames.txt).
- No `source_watch_adapter` process was running ("No tasks are running which match"). No other project's copy was listed.

**Step 2 (t-02-norun.log)**
- rc=0.
- Compiling lines: 0. It ran Finished in 0.55s, so nothing was compiled.
- The Executable line, verbatim: `Executable tests\source_watch_adapter.rs (D:/wt-targets/idscan\debug\deps\source_watch_adapter-d323135b0d993919.exe)`

**Runs.** Times are UTC. The start time file was written before the hold wait, so the real start is later. The end is the log's last write (the file clock shows local time, UTC+1).
- **Run 1** (t-04-run1.log, hold file m-03): rc=0. Written 15:05:26Z, end about 15:05:21Z by the log's mtime. Cargo reported `finished in 111.63s` for the tests.
  - `test result:` line, verbatim: `test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 111.63s`
  - Only 2 tests printed ok before the `running for over 60 seconds` block: `a_differently_cased_name_renamed_over_the_source_signals_change ... ok` and `a_disarmed_watch_delivers_nothing_and_releases_the_directory ... ok`.
  - These 11 tests then printed `has been running for over 60 seconds`, each verbatim as `test <name> has been running for over 60 seconds`: a_forced_overflow_signals_coverage_lost; a_modification_time_touch_signals_change; a_same_size_in_place_write_with_restored_mtime_signals_change_while_the_descriptor_still_matches; a_sibling_change_signals_nothing_and_a_later_source_write_does; a_source_reached_through_a_junction_is_watched_at_its_final_path; a_temp_write_renamed_over_the_source_signals_change; an_unlistable_directory_arms_checks_only_with_its_reason; deleting_the_source_signals_change; deleting_the_watched_directory_succeeds_and_signals; renaming_the_source_away_signals_change; renaming_the_watched_directory_succeeds_and_signals_change.
  - All 11 then printed `... ok`. In total 13 ok lines, 0 FAILED.
  - A pass, but slow: the same five tests as the worker's hang were among the slow ones, and the run finished in 111.63s, not before 60s.
- **Run 2** (t-07-run2.log, hold file m-06): rc=0. Started about 15:05:32Z, ended 15:36:14Z by the log mtime. This includes the hold wait.
  - `test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 13.98s`
  - 13 ok lines, 0 FAILED, no `running for` lines.
- **Run 3** (t-10-run3.log, hold file m-09): rc=0. Started about 15:36:24Z, ended about 15:37:12Z by the log mtime.
  - `test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 27.34s`
  - 13 ok lines, 0 FAILED, no `running for` lines.

Each run's compile step was a no-op, and I did not print runs 2 and 3's individual ok lines. They are counted (13 each).

**Between-run checks.** After each run: no `source_watch_adapter` process and no cargo.exe whose command line matched `wt/idscan` or `wt-targets/idscan`. df after run 1: C: 42141 MB, D: 202865 MB. After run 2: C: 42140 MB, D: 203591 MB. After run 3: C: 42135 MB, D: 203648 MB.

**Holds (masked).** Each m- file holds one MACHINE_HOLD line and one MACHINE_RELEASED line, plus MACHINE_WAITING lines (counts below). The waiting lines carry no times, only the holder's start time.
- m-02 (step 2): waiting lines named the holder's pid and "since" time. Verbatim examples: `MACHINE_WAITING shared: turn of SpatialIDE held by pid 69820 since 2026-12-15T13:57:53.517Z; earlier request of SpatialIDE waiting, pid 76572; earlier request of SpatialIDE waiting, pid 31944`, then holders pid 72992 (since 14:11:59.881Z) and pid 69236 (since 14:25:12.460Z). The wait ended with `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:50044 also=bash.exe:52708 (commands started from now on inherit it; release when done)` and `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:50044 affinity=FF (cores 0-7)`. The waiting lines were 6, then 17, then 14 for the three holders, 37 in all.
- m-03 (run 1): 23 waiting lines, then `MACHINE_HOLD ... shell=bash.exe:13420 also=bash.exe:84596 ...`, then `MACHINE_RELEASED ... shell=bash.exe:13420 ...`.
- m-06 (run 2): 29 waiting lines, then `MACHINE_HOLD ... shell=bash.exe:54004 also=bash.exe:63896 ...`, then `MACHINE_RELEASED ... shell=bash.exe:54004 ...`.
- m-09 (run 3): 1 waiting line, then `MACHINE_HOLD ... shell=bash.exe:46320 also=bash.exe:19228 ...`, then `MACHINE_RELEASED ... shell=bash.exe:46320 ...`.
- The waiting lines show only SpatialIDE's own requests and holders. No other project's name appeared in them.

**Processes I stopped.** None.

**TMP names added.** None for any run. The top-level count stayed at 30 after each run, and the sorted list diffed against t-01b-tmpnames.txt showed no new name.

**Step 4 (after all)**
- HEAD 25eea59ef311728b34aa0cfc0534bfbbd0f66611. Porcelain was the same three lines. The three sha256 values equal step 1's (bd9c69e3…, 7376ef0d…, 21e8c6d8…).
- df -m: C: 42135 MB, D: 203648 MB.

**Files I wrote**, all in D:/wt-data/idscan-obs-1215: t-01-before.txt, t-01b-tmpnames.txt, t-02-norun.log, t-03-run1-start.txt, t-04-run1.log, t-05-run2-start.txt, t-07-run2.log, t-08-run3-start.txt, t-10-run3.log, m-02-hold.txt, m-03-hold.txt, m-06-hold.txt, m-09-hold.txt. I made the folder first, with the one command in the brief.

**Departures from the brief**
- The numbering of t- and m- files is not consecutive (t-03, t-06 and t-09 are not used, and the m- numbers are 02, 03, 06, 09). The start-time files took some numbers.
- The "start" time for each run is the date taken before the hold wait began. The true start of the cargo command is later than that, and I have no timestamp for it.
- I did not read w-05's log (D:/wt-data/idscan-fix-1215/idscan-fix-1215/w/w-05-engine-test.log). The brief made it read-only, and I did not need it.
- I did not write the report file, because the brief said both "write no report file" and gave a report path.
- Process listings used PowerShell Get-CimInstance for the command lines, as the brief asked, but one filter used a `.` wildcard in the path match.
- The Bash call for step 2 and each run set the three environment variables at the head of the command, as the brief's PREFIX said. I did not run any other cargo command.

No call was refused.
