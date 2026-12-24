APPLY THEN A PAN, THE RELEASE BRANCH, SECOND START: the window was still there after every open yes; opens 15 of 15; the complete sentence stood with cells of the shown view not drawn: drags 5 of 5 whose order held (8 drags run, g09 to g16; 3 did not hold the order, and in those 3 the same sentence also stood), wheel 4 of 4, Clear 0 of 2; cells not drawn then 11,601 to 12,595 for the drags and 6,686 to 14,571 for the wheel (of 25,600 late cells in view; rows 0-159, columns 0-159); app exit stopped by the driver (the app's own exit event never fired); processes stopped yes; floors held yes

**Model and handoff.** I observe myself as Sonnet 5.5 (claude-sonnet-5-5). There was no override and no context handoff. No usage figures are at hand.

**Four failure classes**
1. **Interface:** The driver is the first run's driver, with the same real-mouse drags, wheel and button clicks over CDP. The view and cells are read by the dev hooks, and requests come from the app's own render-trace lines. The Navigate button is again not found by label, so the default tool did the drags, as in both earlier runs.
2. **Claims point to files:** Every claim below points to t-05-second.log or app-2.log, which exist.
3. **Operator-facing lines:** They describe this run at this commit.
4. **Assertions:** The run asserts nothing. Every attempt reached its printed lines, and ALIVE lines follow every open and every attempt.

**ALIVE lines, whole** (the process is read by pid, name `spatial-ide-shell.exe` and start time)
```
ALIVE|ctl|open|process=yes|page=yes|2026-12-23T13:06:03.694Z
ALIVE|ctl|end|process=yes|page=yes|2026-12-23T13:06:29.630Z
ALIVE|g09|open|process=yes|page=yes|2026-12-23T13:06:58.674Z
ALIVE|g09|end|process=yes|page=yes|2026-12-23T13:08:01.454Z
ALIVE|g10|open|process=yes|page=yes|2026-12-23T13:08:39.282Z
ALIVE|g10|end|process=yes|page=yes|2026-12-23T13:09:37.272Z
ALIVE|g11|open|process=yes|page=yes|2026-12-23T13:10:23.626Z
ALIVE|g11|end|process=yes|page=yes|2026-12-23T13:11:28.712Z
ALIVE|g12|open|process=yes|page=yes|2026-12-23T13:12:23.128Z
ALIVE|g12|end|process=yes|page=yes|2026-12-23T13:13:24.235Z
ALIVE|g13|open|process=yes|page=yes|2026-12-23T13:14:24.580Z
ALIVE|g13|end|process=yes|page=yes|2026-12-23T13:15:23.031Z
ALIVE|g14|open|process=yes|page=yes|2026-12-23T13:16:32.293Z
ALIVE|g14|end|process=yes|page=yes|2026-12-23T13:17:37.072Z
ALIVE|g15|open|process=yes|page=yes|2026-12-23T13:18:57.341Z
ALIVE|g15|end|process=yes|page=yes|2026-12-23T13:20:02.704Z
ALIVE|g16|open|process=yes|page=yes|2026-12-23T13:21:27.630Z
ALIVE|g16|end|process=yes|page=yes|2026-12-23T13:22:35.920Z
ALIVE|z1|open|process=yes|page=yes|2026-12-23T13:24:12.146Z
ALIVE|z1|end|process=yes|page=yes|2026-12-23T13:25:25.514Z
ALIVE|z2|open|process=yes|page=yes|2026-12-23T13:26:53.668Z
ALIVE|z2|end|process=yes|page=yes|2026-12-23T13:28:09.823Z
ALIVE|z3|open|process=yes|page=yes|2026-12-23T13:30:38.760Z
ALIVE|z3|end|process=yes|page=yes|2026-12-23T13:31:53.530Z
ALIVE|z4|open|process=yes|page=yes|2026-12-23T13:33:16.512Z
ALIVE|z4|end|process=yes|page=yes|2026-12-23T13:34:22.268Z
ALIVE|c1|open|process=yes|page=yes|2026-12-23T13:35:50.844Z
ALIVE|c1|end|process=yes|page=yes|2026-12-23T13:37:12.960Z
ALIVE|c2|open|process=yes|page=yes|2026-12-23T13:38:49.967Z
ALIVE|c2|end|process=yes|page=yes|2026-12-23T13:39:58.864Z
```

**Control.** After Apply and settle: "Showing all features in view. 25600 features loaded...", 25,600 of 25,600 drawn, 0 not drawn. Its first batch came +518 ms after Apply, a driver placement figure only.

**The attempts**
- All have 25,600 late cells in view for the Apply attempts.
- The moment is the planned delay after the Apply click. The wheel rows are one notch (z1 and z2 in, z3 and z4 out).
- The sentence at rest was "Showing all features in view. N features loaded, including any outside the view."
- After the small drag, every Apply attempt read "...25600 features loaded..." with 25,600 drawn and 0 not drawn.

| # | Gesture and moment | Order held | N loaded, so cells drawn | Not drawn | Requests with an area |
|---|---|---|---|---|---|
| g09 | drag right @144 ms | no (area +613, first batch +568) | 13,997 | 11,603 | 16 |
| g10 | drag right-down @197 ms | no (area +600, first batch +553) | 13,999 | 11,601 | 16 |
| g11 | drag down @81 ms | yes | 13,005 | 12,595 | 12 |
| g12 | drag left-down @134 ms | yes | 13,998 | 11,602 | 16 |
| g13 | drag left @186 ms | no (area +586, first batch +529, rest view equals V) | 13,999 | 11,601 | 16 |
| g14 | drag left-up @71 ms | yes | 13,999 | 11,601 | 16 |
| g15 | drag up @123 ms | yes | 13,010 | 12,590 | 12 |
| g16 | drag right-up @176 ms | yes | 13,998 | 11,602 | 16 |
| z1 | wheel in @76 ms | yes | 11,029 | 14,571 | 4 |
| z2 | wheel in @131 ms | yes | 11,029 | 14,571 | 4 |
| z3 | wheel out @179 ms | yes | 18,914 | 6,686 | 36 |
| z4 | wheel out @107 ms | yes | 18,914 | 6,686 | 36 |
| c1 | Clear, drag right @68 ms | no | 0 of 22,080 in view | 22,080 | 12 |
| c2 | Clear, drag left-down @139 ms | no | 0 of 15,128 in view | 15,128 | 16 |

For c1 and c2 the sentence was the over-budget one: "Showing 400000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom." It stayed the same after the small drag, with 21,760 and 15,252 cells not drawn.

**Beside main's run: the wheel and Clear.** The release branch's first run and the main numbers below are the same attempts in each case.

| Case | Main | Release, second start |
|---|---|---|
| Wheel notches | sentence stood 4 of 4; 6,686 to 14,571 not drawn | sentence stood 4 of 4; 6,686 to 14,571 not drawn |
| Clear | not the lead (over-budget sentence), 2 of 2; 22,080 and 15,128 not drawn | not the lead (same sentence), 2 of 2; 22,080 and 15,128 not drawn |
| Drags, for comparison | 11,601 to 12,595 | 11,601 to 12,595 (first run g01 to g08 and this g09 to g16) |

**The window.** It did not go in this session, so there is no item 4 to give. The first run's window loss at g09 did not recur. I do not know what caused it, and I guess no cause.

**The built app:** `D:/wt-targets/applypan-v02-1223/debug/spatial-ide-shell.exe`, 91885568 bytes, sha256 5aed15e821e8fa5e... before and after (both checked as the full hash, the same; nothing was built).

**The diff of drive-2.mjs against drive.mjs** (full text in `D:/wt-data/applypan-v02-1223/logs/drive-2.diff`, 65 lines). Files: drive-2.mjs, 29357 bytes, sha256 f4dc3618f768ec5525d15f4d8a926267dc18f0d8f044f1a94bd0a5cbd0f32e84.
- **Output names:** pictures get the prefix `s2-`; the dev-server log is `dev-server-2.log`; the app's output goes to `app-2.log`.
- **Attempts left out:** the drag loop starts at i = 8, which leaves out g01 to g08 and keeps the same directions and moments for g09 to g16.
- **ALIVE:** `alive()` prints the line after every open and every attempt. The process is read by pid, name and start time, and the page by a 4 s `page.evaluate`.
- **The app's output:** it is piped and written to app-2.log line by line, each with its time.
- **Stop on a gone window:** `run()` skips any attempt if the window is gone and prints GONE lines (the exit event and the last twenty lines). They did not fire.
- **Stopping the trees:** `stopAll` now checks name and start time before stopping a pid, and skips a pid that is no longer the one the driver started.
- **Imports:** `writeSync` was added to the `node:fs` import.

**Hold lines (m-05)**
- The hold was granted after waiting and released; there was no exit 94 to 99.
- The floor script ran first and last, both above floor.
- appfree reported "app free after 0 s".
- The driver ran with rc=0, under `timeout 2700`.
- The hold was 50 minutes.

**Opening and closing checks**
- HEAD was 514f9e11f640ec9a53b3dcfa6528020263ee4bed at the start and the end.
- Porcelain showed only the two untracked probe tests, at the start and the end.
- The file's bytes and sha256 matched the brief's, checked at the start.
- No spatial-ide-shell.exe and nothing listening on 5180 or 9223 at the start or the end. The driver's own STOP line shows the same.
- Floors held at the start, in the hold and at the end.

**App log folder (counted by name, nothing opened):** 2,348 before, 2,349 after, and the driver's line shows the one new name, session-1798031129.log.

**Processes stopped**
- By the driver, by pid with name and start time checked: app pid 75812 (started 14:05:28 local) with a conhost.exe and six msedgewebview2.exe descendants; dev server pid 61552 (started 14:05:23 local) with node.exe, cmd.exe, node.exe and esbuild.exe descendants.
- Both pids matched their start times, so both trees were stopped. The STOP line after shows 0 shell processes and both ports free.
- The app's own exit event never fired, so its exit code is "stopped by the driver".

**Logs:** t-05-second.log, 357482 bytes, sha256 5430636ed6c04d9e823099a0aea1d67cbc182b8ad45e623cd414a11010cc5742; app-2.log, 253 bytes (two timestamped lines). The first run's files are untouched.

**Pictures** (in `D:/wt-data/applypan-v02-1223/logs`): `s2-ctl-settled.png`, `s2-g09-1-rest.png` and `s2-g09-2-small-drag.png` (likewise g10, g11, g12, the first four that show the lead), and `s2-c1-1-rest.png`, `s2-c1-2-small-drag.png`, `s2-c2-...` (the two that do not).

**What the run does not show**
- Nothing about why the first run's window went at g09.
- Nothing about speed. The order-held grade is mine.
- It shows one machine, one debug build of 514f9e11f, one file shape and one filter.

**Choices I made where the brief left one**
- I left the 4 s page-answer timeout and the pid, name and start-time test of "the process" to my own reading.
- I kept the control and the attempt numbering of the first driver, so g09 to g16 line up with the first run.
- I changed no product file and built nothing.

REPORT PATH: state/consults/2026-12-23-apply-then-a-pan-the-release-branch-the-second-start-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the second start by the advisor's message of 2026-12-23, of the attempts the first run did not reach, as it arrived (9962 bytes, sha256 7f026230ea9017878769aa362816f26eaf26b187c3b37667503caf34ac924b8e). The custodian checked by command: the log's bytes and hash, its thirty ALIVE lines, each with the process and the page there, and the cells drawn and not drawn at rest of all fourteen attempts, which are as the report gives them; the complete sentence stands at rest in the twelve attempts with a filter applied. The early end of the first run did not come again, and its cause stays not known. Nothing is prepared for the release branch.
