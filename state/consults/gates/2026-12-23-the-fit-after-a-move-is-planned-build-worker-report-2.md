FIT AFTER A MOVE BUILD: STOPPED at step 8: before R6 a spatial-ide-shell.exe was running and LISTENING rows existed on 9223 and 5180, none of them mine. The brief says: any such process or row, start nothing, close nothing, stop. I started nothing and closed nothing.

STEP 8 CHECKS BEFORE THE RUN (time from `date -u`: first message of this round at 2026-12-23T09:02:36Z)
- Step 1, floor check by the brief's command: "/c above floor", "/d above floor". HEAD 2dfddc8417c8ec3b2f7a94f5168b7286e28aa7f8, branch cut/the-fit-after-a-move-is-planned, `git status --porcelain` empty. All three matched.
- sha256 of H.parquet, computed now: d87b65d811481e0d3ad764bc19fe91fe67af5f3237ce1dd254039825e2199f41. It equals the brief's value; the size 1025956625 bytes was checked in my first report.
- drive.mjs source: 26887 bytes, sha256 d4f395dec24779e2f94a58f3eddf9c8da4896f92add655dcf7534ceeafecde7c, read-only, as the brief says.
- Driver copy made at D:/wt-data/fit-build-1223/logs/drive.mjs. `diff` against the source shows only paths changed, in 4 places (lines 11, 12, 13 and 400):
  - SHELL: D:/wt/leads-ab-1222/frontends/shell becomes D:/wt/fit-build-1223/frontends/shell.
  - RUN: D:/wt-data/applypan-1222 becomes D:/wt-data/fit-build-1223.
  - EXE: D:/wt-targets/n1-build/debug/spatial-ide-shell.exe becomes D:/wt-targets/fit-build-1223/debug/spatial-ide-shell.exe.
  - The app's spawn cwd on line 400 gets the same target change. FILE (the H.parquet path) is unchanged.
- The app build exists at D:/wt-targets/fit-build-1223/debug/spatial-ide-shell.exe, and playwright-core is installed in the worktree.
- Run script written but NOT run: D:/wt-data/fit-build-1223/w/w-16-r6.sh. It runs the driver with the PREFIX written out in full plus LOCALAPPDATA=D:/wt-data/fit-build-1223/store, `timeout 2800`.
- App log folder before the run, by name only: 2331 lines in `w-16-logfolder-before.txt`, last name session-1798016491.log. No run was made, so there is no "after" list.
- `tasklist` before the run showed spatial-ide-shell.exe, pid 81104. `netstat -ano` showed one LISTENING row on 9223 (owner pid 34944) and one on 5180 (owner pid 12588).
- Pid 81104, read only: parent 14612, executable path D:\wt-targets\sf-build-1222\debug\spatial-ide-shell.exe, command line `"D:/wt-targets/sf-build-1222\debug\spatial-ide-shell.exe"`. It is another piece's debug build ("sf-build-1222"). No command line holds `fit-build-1223`, so it is not mine. I did not look at the two listener owners beyond their pids.

NOT RUN: R6, the measure build, R7 (regression, selection, open-fills), step 9 (ADR-028 note and KNOWN-LIMITATIONS commits), step 10 (head vitest/tsc, numstat, verify-mutation, verify-cites, verify-test-claims, verify-quotes), step 11 (push and ls-remote). The commits are still local only: head 2dfddc8417c8ec3b2f7a94f5168b7286e28aa7f8 is not on origin.
Proposed next: when 9223 and 5180 are free, start again at step 8. Step 1 was done as the first thing of this round, so only the process and row check needs repeating. My first report covers steps 1 to 7 whole.

STEPS 1 TO 7 IN ONE TABLE (the first report, "FIT AFTER A MOVE BUILD: STOPPED at step 8 ... floor", has the rest)
| Item | Result |
|---|---|
| Commits on base 00fc7dc1f | afd87d0ea9f83c38581712d22aebef59ffc78a1f `fix: shell: when the automatic fit replaces a move, the fitted view is asked for (...)`; f241b61e8856def28c9b088166900134f0b76bbf `test: shell: the fit-after-a-move tests, the settled setup waits out a plan the session still holds`; 2dfddc8417c8ec3b2f7a94f5168b7286e28aa7f8 `docs: shell: the recorded mutations of the fit-after-a-move tests` |
| Lines vs section 7 | 520 of 579 over 4 files: WorkingCanvas.tsx 10 (ceiling 16), candidateArmSession.ts 17 (26), the new test file 468 (480), the wiring test 25 (35). The ADR-028 note and KNOWN-LIMITATIONS rows are unused. |
| R1 on the base | `w-02-r1.log`, exit 1: failing set P1 P2 P3 P4 P5 P8 U1; `w-03-compare.sh` printed "failing set equals the form's: P1 P2 P3 P4 P5 P8 U1". Extra failing assertions there are my own soft ones, and the set equals the form's. |
| `npm run build` on the base | `w-01-prep.log`, exit 2: `tsc` rejected my U1 because `cameraFitted` did not exist yet. It came from the brief's order of work and is no fault of the tests. It left the NOTICE provisional, so 7 notice tests were red in the first whole run. |
| R2, two files | exit 0, 34 of 34 (`w-05a-r2.log`); at commit 2, `w-10-head.log`, exit 0, 34 of 34 |
| R4, whole shell run | first run exit 1 (7 notice tests, provisional NOTICE); after a good `npm run build` (exit 0), `w-06b-r4-vitest.log`, exit 0, 147 files passed, 1825 passed, 1 expected fail |
| R4 tsc | exit 0 (`w-05c-r4-tsc.log`) |
| Mutations, all red as named (8 of 8) | M1 P1 P2 P3 P4 P5 P8; M2 P2 P5; M3 P1 P3 P4 P8; M4 P6 (after commit 2); M5 P1 P2 P3 P4 P5 P8; M6 P1 P3 P4 (P8 green); M7 U1 P7 at their own assertions, plus the rest at "the last sentence is the complete one"; M8 P1 P2 P3 P4 P5 P8. P8 can fail (M1, M3, M5, M8). The coordinator's instruction stands that M1, M2, M3, M5, M6 and M8 are not rerun after commit 2; the build gates repeat them. |
| cargo build of the app | `w-15-cargo.log`, rc 0 |
| Floor checks, all earlier ones | above; the one after the cargo build read "/d UNDER floor" (the earlier stop), and this round's step-1 check read both above |

Time: the 6 hours run from 2026-12-23T09:02:36Z.
Pre-gate classes, unchanged from the first report; model I observe: Sonnet 5.5; one context handoff.

REPORT PATH: state/consults/gates/2026-12-23-the-fit-after-a-move-is-planned-build-worker-report-2.md

No call was refused.

---

The custodian's note, not the worker's words: the second report of this build, as it arrived (5633 bytes, sha256 f9dfba199e85e4340f310c3ad0405a40c76b32b6c1cdc609b27f361bbd079b4b). The app it found running was the one of the several-features build, in that build's own hold; the custodian had sent this worker on too early. Nothing was started and nothing was closed. The worker goes on when that run has ended.
