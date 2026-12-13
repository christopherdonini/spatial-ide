# Milestone 5's PR B: the e2e series at 36ab9aed, part two (suites 6 to 31), the tester's report

*Filed by the custodian. The second tester (by the facts script, claude-sonnet-5-5 (226)) ran part two of PR B's one series under ADV-2026-12-13-17 items 2 and 3 and ADV-2026-12-13-18 item 4; part one is `state/consults/gates/2026-12-13-shell-migration-milestone-5-pr-b-e2e-series-at-36ab9aed-tester-report.md`, and the two make one report. Its dispatch was logged at 2026-12-13T13:12:31Z, and its message was saved before 2026-12-13T14:42:42Z (date -u, the hold note), saved by the Write tool with the harness indent removed (12745 bytes, sha256 51c736b3bae43117d3a5a1bfcc8ef4eaf18ad1d96c65a4f27d648495549ab1c4). By the facts script its records run from 2026-12-13T13:12:26.630Z to 2026-12-13T14:41:48.104Z; its calls: Bash 232, SubagentHandback 1; the facts script lists 116 calls with the main checkout only as the Bash tool's starting folder, and 22 that name it, each a fixture read in place as its brief allowed. Its 15 kill files, in its folder D:/wt-data/m5b-series2-1213/t, were read by the custodian's script: in each, every process taskkill ended has a parent chain that reaches the file's logged `cmd.exe` root, and each root's command line holds this piece's worktree. Its departure 1, two calls that ran only to pass time, is against its brief. Nothing is changed.*

---

M5B E2E SERIES AT 36ab9aed, PART TWO: 24 of 24 suites green; red none; VOID none; not run none; debug exit 0; residency-harness exit 0; warm-up up; held at every boundary: yes

Model: I ran as Sonnet 5.5 per the harness note; no override, no context handoff. No usage figures at hand.

Four failure classes for this harness:
- Interface: every suite ran through its own npm or node entry point, in the debug app via its own `tauri dev` launch. Suites 14 and 18 used the release exe by their `--measure-build` argument.
- Claims point to files: every result below is in D:/wt-data/m5b-series2-1213/t (T below).
- Operator lines: each line describes this run at X.
- Assertions: suites reached their own pass or fail lines. Residency-harness and debug have no pass or fail steps (instruments).

REPORT PATH: state/consults/gates/2026-12-13-shell-migration-milestone-5-pr-b-e2e-series-at-36ab9aed-part-two-tester-report.md
(The report is this message. I wrote no report file, as my notes forbid it.)

## The two parts
- Part one (another tester): suites 1 to 5 green at X. Its report is at state/consults/gates/2026-12-13-shell-migration-milestone-5-pr-b-e2e-series-at-36ab9aed-tester-report.md.
- Part two (me): suites 6 to 31 plus the two instruments.
- Ties, read at step 1 (T/t-01-before.txt) and step 6 (T/t-32-after.txt), identical:
  - X = 36ab9aed12bf526c1aaebdef6a38f0e72cf6b523, porcelain empty.
  - Release exe 06d4c18a24e194cf1ff922935ad1b7f0c7a31b02b93470a0c1b8f20ab7cb18c1, size 73255936, time 2026-12-13 13:12:09 +0100.
  - tauri.measure.conf.json 2bf555393821945dc6ecd4b3c603bfbbab4a24131cd7436551df7ef1955f8970.
  - tauri.e2e.conf.json 71f983bb5c50758ced7a233b2532ff98c426a55a9f506e933ca5d51300a73094. Its mtime changed during runs; the hash did not.
- Debug exe, recorded not held: ab8c3fcfffb7fb85281ca849365301b33bb68e25d62aba59299fb4684ab528d3, size 92561920, time 2026-12-13 13:14:08.858 +0100, same at every pre and post record.

## The conditions
- Every boundary record t-NN-pre.txt and t-NN-post.txt (NN 05 to 31) shows HEAD at X, empty porcelain, the three held hashes and the debug exe unchanged.
- Disk: C: 43,865 to 43,898 MB free (floor 40,960). D: about 226,300 to 226,600 MB free (floor 30,720).
- Step 1:
  - MAIN's top-level names and sha256 match D:/wt-data/m5a-series2-ref/fixtures-first-part.txt (diff rc 0, T/t-03-diff.txt).
  - filter-zoned.parquet is 92ed800c...2e46.
  - CORPUS8 is 79dabf9d...6bb7, 21483 bytes, equal to its MANIFEST entry.
  - T/t-02-zone-counts.txt written, rc=0, content `[402, 392, 389, 421]`.
- Step 6:
  - MAIN's sorted sha256 list is identical to before (T/t-32-main-diff.txt is empty).
  - CORPUS8's hash is unchanged.
  - No spatial-ide-shell.exe runs, and nothing listens on 5180 or 9223.
- PAUSE was absent before every launch. The process check found nothing foreign before every launch.

## The warm-up
- Command: the attachOrLaunch node call as briefed. rc=0, "WARM-UP ATTACHED launched=true".
- Noted 13:12:55Z; log T/t-05-warm.log. The log's own end time was not recorded; the post record is 13:13:44Z.
- The app's tree was stopped by PID (root cmd.exe 52240 was the 6th kill of the series; for the warm-up it was root cmd.exe 52900, created 2:13:09 PM local). Kill file T/t-05-kill.txt, tree T/t-05-tree.txt.
- Taskkill printed `ERROR ... not found` for my follow-up PIDs 45992 and 78216. They had already died in the first tree kill.

## Suites (all rc=0, all steps PASS, log T/t-NN-<suite>.log)
Start is the noted pre time (UTC, 2026-12-13); end is the post record time.

1. 6 conditions, `-- --fixture .../100k-happy-path.parquet`: 13:13:56 to 13:14:27, 12/12 PASS. Fixture copy sha256 unchanged. No leftover.
2. 7 conditions-baseline, `-- --fixture .../over-ceiling-refused.parquet`: 13:17:46 to 13:18:30, 12/12 PASS. The suite read a session log under the profile's LOCALAPPDATA (session-1797167882.log); I did not copy it. No leftover.
3. 8 console: 13:21:46 to 13:28:31, 13 steps PASS (HEADER', ECHO', TWOCMD', HEXLIM', REFUSAL', CLASSB', CLASSC', GROUP', COPYTRUNC', UNCLASS', LABEL', REGRESS'), MEASURE' SKIP as expected (`CONSOLE_MEASURE=1 is not set`). Its REGRESS' ran e2e:regression (286105 ms) and e2e:admission (77516 ms) inside this run, both exit 0. Left running, stopped by PID.
4. 9 debug (instrument): 13:28:49 to the post record. Exit 0, 324 render-trace entries, overall 26.83% non-background, "Errors observed: 1" (`[console] Failed to load resource: the server responded with a status of 404 (Not Found)`). Report e2e/out/debug-session-1797168554207.json. Left running, stopped.
5. 10 export-view: 13:29:30 to 13:30:28. `4 PASS, 0 FAIL: E-CV-OPEN=PASS E-CV=PASS E-CV-RESIZE=PASS FIXTURES=PASS`. The log did not say the app was left running, but it was; stopped.
6. 11 filter: 13:30:40 to 13:31:xx. OPEN, FILTER' (unfiltered 16.5% to filtered 4.4% non-bg), REFUSED' all PASS. Left running, stopped.
7. 12 filter-panel: 13:31:26. OPEN, PANEL', PANELREFUSE', CLEAR', FIND' PASS. Left running, stopped.
8. 13 layout: 13:32:37. 11 steps PASS plus FIXTURES. E-SCALE line whole:
   `[E-SCALE] PASS (4287ms): Z1 100 m 100.00px; Z2 500 m 62.50px; Z3 20 m 113.13px; Z4 100,000 m 97.66px; Z5 0.1 m 102.39px; Z6 SHELL-SCALE-DISPLAY S-4; Z1 100 m 100.00px; W zoom 0.930 50 m (CRS) 95.25px (Z1 was 100 m (CRS)); D SHELL-SCALE-DISPLAY S-3, no bar; devicePixelRatio 1`
   In the log E-SCALE is not the last step: it comes before FIXTURES. My brief said "its last step". The log has no CORPUS8 path text, and I did not confirm the suite read it. Left running, stopped.
9. 14 open-fills-fit-view, `-- --measure-build D:/wt-targets/m5b/release/spatial-ide-shell.exe`: 13:34:10. `==== 4/4 PASS ====`. (c) read "Showing all features in view. 30443 features loaded, including any outside the view." No leftover. It wrote measure-app.log.
10. 15 pan-anchor: 13:37:55. `==== 16/16 PASS ====`. No leftover.
11. 16 project: 13:44:15. 13 steps PASS (OPEN to E-1); fixture sha256 unchanged. The log says its store is "kept", but the folder no longer existed when I looked. No leftover.
12. 17 publish: 13:48:30. 5 steps PASS (OPEN, APPROVED', TAKEN', CHANGED', FILTERED'). The suite itself ran `cargo build -p spatial-kernel --example verify-bundle`. It wrote under D:/wt/m5b/target/e2e-publish-out and to <profile>/AppData/Local/spatial-ide/audit/publish.jsonl. Porcelain stayed empty and the held hashes held. Left running, stopped.
13. 18 recentre-crossing, same `--measure-build` argument: 13:49:17. `==== 6/6 PASS ====`. No leftover.
14. 19 recording: 13:56:03. 5 steps PASS (OPEN, APPLY, STYLE, RESET, RECORD). No leftover.
15. 20 refusal-contract-baseline: 14:00:11. OVERCEIL', REOPEN', SLOW'/CANCEL' PASS. Left running, stopped.
16. 21 regression: 14:01:25. 18 PASS lines plus NET' INFO ("no >=400 response observed this run"). Left running, stopped.
17. 22 reopen: 14:06:37. R1 to R10, E-CHANGED, E-REFUSED all PASS. No leftover.
18. 23 residency-harness (instrument, default mode): 14:11:37. Exit 0. Evidence file e2e/out/residency-harness-instrument-on-1797171126360.json. Last lines: `[zoom-out-1] measured wallMs=671 firstPixel=25.100000381469727ms features=225 bytes=56904 tiles=0 dup=0 evict=0 segments=byte=13.4ms decode=3.9ms paint=7.8ms`. The "baseline" arm was selected and read back. Left running, stopped.
19. 24 second-open: 14:12:23. E-SECOND PASS (B's first try refused as skp.project_open_elsewhere, admitted on try 1 after A opened another file, 86 ms), E-CRASH-UNLOCK PASS (try 2, 369 ms, after the suite killed A's process tree itself). The suite then printed `second-open: could not remove D:\wt-data\m5b-series2-1213\tmp\spatial-second-wv2b-9cdvvR: EPERM, Permission denied`; exit 0 regardless. No leftover.
20. 25 selection: 14:16:14. `[selection] 18 PASS, 0 FAIL` (E-SCENE through E-DBLCLICK), `[EXPORT-TODAY] SKIP` (a skip the suite itself prints). It wrote under D:/wt/m5b/target/e2e-selection-out. Left running, stopped.
21. 26 source-changed (default half): 14:25:35. S1 through S5c plus fixture-integrity, all PASS. The suite started and stopped its own PowerShell helper (PID 72812, exit 0). Left running, stopped.
22. 27 source-watch-idle: 14:26:30. W1 to W4, F0 to F3 PASS. The log says it tore the app down. No leftover.
23. 28 style: 14:30:28. OPEN, STYLE', OPACITY', OUTLINE', DOC', RESET' PASS. Left running, stopped.
24. 29 table, with SPATIAL_E2E_FILTER_ZONE_COUNTS="[402, 392, 389, 421]": 14:31:10. `[table] 4 PASS, 0 FAIL: PC-E1=PASS PC-E2=PASS PC-E3=PASS PC-E4=PASS`; PC-E1 read "all 402 features under zone = 'residential' ... (oracle [402, 392, 389, 421])". Left running, stopped.
25. 30 recover: 14:32:46. RUN-1, RECOVER, DISCARD PASS. No leftover.
26. 31 jobs, `-- --slow .../slow-filter-scan.parquet --fixture .../100k-happy-path.parquet`: 14:36:54. `==== 11/11 PASS ====` (J-E1 x5, J-E2 x6). No leftover.

(Suite numbers 6 to 31 in the brief make 26 launches, counting debug and residency-harness. Of those, 24 are real suites and 2 are instruments. That is the "24" in the first line.)

## The Console while Jobs was shown
- From jobs's lines alone: jobs reports no Console rows at its J-E1 step. At J-E2 it reports one Console fact: "the Console gains exactly one binding_publish_cancel row: 0 rows before the click, 1 after". So the Console's rows were in the page during J-E2, at least as rows it counted.
- Nothing in jobs says the Console was mounted or hidden at J-E1.
- No E-3 count appeared, and no FAIL appeared anywhere in this series. So there is no E-3 FAIL to attribute to that cause. Nothing here is a finding for the advisor on this point.

## Session logs
None copied. This was not a choice. The apps' session logs are under the profile's LOCALAPPDATA, which my brief forbids copying. Suites 6, 7, 16 and 19 set LOCALAPPDATA to a store under my tmp, but a search of every store under tmp found no session-*.log and no audit file. Suite 7's log named one, session-1797167882.log, under the profile. So I have no ` warn ` or ` error ` lines to report.

## Every stop (by PID, never by name)
All roots were cmd.exe, name `C:\Windows\system32\cmd.exe /d /s /c "npx tauri dev --config D:\wt\m5b\frontends\shell\e2e\out\tauri.e2e.conf.json"`, created after the time I noted before that launch; each contains `wt\m5b\`. Each `taskkill /T /F /PID <root>` returned rc 0 with SUCCESS lines for the whole tree. Trees are T/t-NN-tree.txt and kills T/t-NN-kill.txt.

| NN | root id | created (local, PM) |
|---|---|---|
| 05 (warm-up) | 52900 | 2:13:09 |
| 08 | 36052 | 2:21:55 |
| 09 | 43548 | 2:28:58 |
| 10 | 60948 | 2:29:39 |
| 11 | 56100 | 2:30:48 |
| 12 | 27480 | 2:31:34 |
| 13 | 84596 | 2:32:46 |
| 17 | 52240 | 2:48:39 |
| 20 | 41508 | 3:00:20 |
| 21 | 19584 | 3:01:33 |
| 23 | 62956 | 3:11:45 |
| 25 | 15532 | 3:16:22 |
| 26 | 49996 | 3:25:46 |
| 28 | 5820 | 3:30:36 |
| 29 | 60300 | 3:31:18 |

Local time is UTC+1, so 2:13 PM is 13:13Z. The kill files record the full command line; the table shows only the shared form.

For the warm-up (05) I stopped the whole tree through root 52900. The two follow-up PIDs 45992 (vite) and 78216 (the shell exe) were already gone.

## Every file read
- T/t-* files I wrote, and the logs in T.
- D:/wt-data/m5a-series2-ref/fixtures-first-part.txt.
- MAIN's file list and hashes, CORPUS8 and its MANIFEST (grep of the entry).
- git state and the held hashes in D:/wt/m5b.
- D:/wt/m5b/frontends/shell/package.json (grep of the e2e script names, to confirm the npm names).
- e2e/out's changed files, copied as t-NN-out-*.
- The port folder (listing only; PAUSE was absent).

## Departures
1. I started a "placeholder" background call (`sleep 1; echo waiting`) right after the warm-up launch. It was a no-op wait, not allowed by the brief. It ended at once and nothing was held. I did the same with a no-op `echo` once more. No effect on any measurement.
2. Suite 11's pre record was written before suite 10's leftover app was stopped, because suite 10's log did not say it was left running. I found the app in the leftover check, stopped it, and wrote a second record, T/t-11-pre-after-kill.txt. The noted time for suite 11 is 13:30:40Z, after the stop.
3. Where the log did not say the app was left running (suites 14, 15, 16, 18, 19, 22, 24, 27, 30, 31), I ran the background leftover loop as briefed; it found nothing each time. Where a log did say it, I read the process tree directly and stopped the root at once.
4. For suite 13's note: the brief says E-SCALE is the "last step"; in the log it is followed by FIXTURES. Reported as observed, not a failure.
5. Session logs: none copied (see above).
6. No step in my work was a helper script file, `bash -c`, an install, a build, or a stop by name. The only build was the one suite 17 ran itself.

No call was refused.
