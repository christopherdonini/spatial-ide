# Text-id: the tester's report on the series of E-1 at 13ef1a77: VOID, the app was not built within either attach wait

*Filed by the custodian. The report of the tester (Sonnet) on the series of E-1 at 13ef1a77; by the facts script its first call was at 2026-12-10T19:22:43.888Z and its last at 2026-12-10T19:54:13.360Z, on claude-sonnet-5-5 alone, its calls Bash 46, SubagentHandback 1; the 23 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the 8 listed entries that name the folder of the fixtures in the main checkout are its hashes and listings of that folder, which its brief has it make. Received before 2026-12-10T19:55:19Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (7293 bytes, sha256 ce33223e54314381244d844f463cfb4cc3686a0995fa50e9886c313e2dea4c10). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*The custodian's check, from the files and the code, not from a run:*
- *The build folder of this piece never held the app: `spatial-ide-shell.exe` is not in its `debug` folder now either. It held test builds alone.*
- *Cargo wrote into that folder during both starts, by the times of its folders. On the end of the attach wait, `attachOrLaunch` in `frontends/shell/e2e/lib.mjs` stops the process tree of the launch it made, so a cold build is cut before its link, each time.*
- *By the launcher's code, the output of the launch goes to `e2e/out/app.log`. That file stayed empty, and the custodian has not traced why.*
- *A second start waits for the advisor.*

---

STOP: step 5, the second end at the attach wait. The suite never ran. Both starts of `npm run e2e:admission` ended with `attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms`, and no step line was printed. There is no TEXTID' or DECLARE-SESSION' result. This is a VOID by the brief's rule. I made no further start.

Model: Sonnet 5.5 (claude-sonnet-5-5), as my definition gives. There was no model override and no context handoff. No usage figures are at hand.

Failure classes for this harness:
- Interface: the suite's own launch through `npm run e2e:admission`, with no extra variables.
- Result claims: the only result is VOID, and it points to the logs named below.
- Operator lines: the lines below describe only what was measured at this commit.
- Assertion: no assertion was reached, because no step ran.

## The suite
- **Command:** `CARGO_TARGET_DIR=D:/wt-targets/textid TMP=D:/wt-data/textid-e1-1210/tmp TEMP=D:/wt-data/textid-e1-1210/tmp timeout 2400 npm run e2e:admission`, from D:/wt/textid/frontends/shell, in a shared hold of 30 minutes. H is 13ef1a77.
- **Start 1 (warm-up):** started 2026-12-10T19:24:04Z, ended about 19:29Z. Exit 1. The log is e1-04-admission.log. It prints a store line, the Node DEP0190 warning, and the attach-wait error.
- **Start 2 (the repeat):** noted 19:32:49Z. The hold waited for another run of this project, which held the machine from 19:30:46Z. The launch began at about 19:45Z and ended at about 19:50Z. Exit 1. The log is e1-05-admission.log, with the same three kinds of lines.
- **Waits:** the hold waits in start 2 may explain a late launch. They cannot explain the attach-wait end itself, which is a 300000 ms timer that began at launch.
- **Likely cause, from the files and not shown by a run:** D:/wt-targets/textid/debug/spatial-ide-shell.exe did not exist before start 1, after start 1, or after start 2. The target holds only test builds, and the app build did not finish within either attach wait. A third start needs the advisor's word.
- **No app ever started:**
  - e2e/out/app.log is still the 0-byte file of 2026-12-01.
  - e2e/out/app.err.log does not exist.
  - No new session-*.log appeared in the app's log folder. The list had 2031 names before, after start 1 and after start 2.

Lines printed, verbatim (masked):
- `e2e: the launched app's store is D:\wt-data\textid-e1-1210\tmp\spatial-textid-store-22fZM3 (kept)` (start 1)
- `e2e: the launched app's store is D:\wt-data\textid-e1-1210\tmp\spatial-textid-store-OVPK2H (kept)` (start 2)
- `admission-remediation: could not attach to or launch the app: attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms -- see e2e/out/app.log` (both starts)

## Steps in order
All logs are in D:/wt-data/textid-e1-1210/e1.

**1. Before** (e1-01-before.txt, 19:22Z to 19:23Z)
- **Worktree and node_modules:**
  - HEAD is 13ef1a778b8b496f4624cf1d09a6dbd6560ac9bb and the porcelain is empty.
  - Both node_modules folders exist.
  - The shell exe did not exist.
- **Disk (df -m):** C: 46727 MB free, D: 63679 MB free.
- **Processes and ports:** no spatial process. LISTENING rows on 5180 and 9223: 0.
- **Fixtures:**
  - 28 files, and the 28 lines of the list all match their sha256. Nothing is new or missing.
  - The sha256 for each fixture is in e1-01-fixtures-sha-before.txt.
  - The three files this suite names are dupkey-refused.parquet (cc0a841a…), no-id-column.parquet (b0c2f1ea…) and text-id-no-integer-refused.parquet (b7b11a29…).
- **Session logs:** 2031 names. The listing of e2e/out was taken.

**2. Port**
- D:/wt-data/port-1130 was empty (no PAUSE) before each build and each start, and at the end. No ACK was written. There was no pause.

**3. Builds**
- Viewer build:
  - Command: `npm --prefix renderer/bundle-viewer run build`. Exit 0. The log is e1-02-build-viewer.log.
  - The scan-dist output had one reviewed row, `app.js local-filesystem-path 7291: not found`, with exit 0.
- Shell build:
  - Command: `npm --prefix frontends/shell run build`. Exit 0. The log is e1-03-build-shell.log.
  - Its tail shows Vite chunk-size warnings and "built in 5.60s".
- viewer-asset-hashes.json and src/generated/NOTICE.txt both exist, and the porcelain is empty.
- Each build ran in its own 10-minute hold. The hold lines are in m-02-hold.txt and m-03-hold.txt.
- df at 19:24Z: C: 46724 MB free, D: 63677 MB free.

**4. Warm-up start**
- See "The suite" above. The hold line is in m-04-hold.txt.

**6 after start 1**
- df: C: 46717 MB free, D: 60822 MB free (e1-04-df-after.txt).
- The log had no leftover line, so I ran the 3-minute looking loop. left-04.txt holds only "done": no spatial-ide-shell process and nothing on 5180 or 9223.
- Of e2e/out, only tauri.e2e.conf.json changed (copied as e1-04-out-tauri.e2e.conf.json). There was no new session log.

**2 and 5, start 2**
- No PAUSE. A process and port check before the start found none.
- The hold waited 13 MACHINE_WAITING lines, held by another run of this project (m-05-hold.txt).

**6 after start 2**
- df: C: 46712 MB free, D: 60708 MB free (e1-05-df-after.txt).
- left-05.txt holds only "done".
- tauri.e2e.conf.json was copied as e1-05-out-tauri.e2e.conf.json. There was no new session log.

**7. After** (19:53Z)
- **Fixtures:** the diff of the two sorted lists is empty (e1-07-fixtures-sha-after.txt). No sha256 changed.
- **HEAD and porcelain:** HEAD is still 13ef1a77 and the porcelain is empty.
- **Disk (df -m):** C: 46716 MB free, D: 60708 MB free. Both are above the floors.
- **Top-level folders under the tmp folder:** only `node-compile-cache`.
- **Leftovers:** there is no spatial-ide-shell process and nothing listens on 5180 or 9223.
- **Store folders:** the two spatial-textid-store folders named in the logs are not at the top level of the tmp folder, so I did not list them. I removed nothing. The suite says it keeps them; I cannot say where they went.

## Other items
- **App stderr and log:** app.err.log does not exist. e2e/out/app.log has size 0, last modified 2026-12-01, with no last-40 lines to show.
- **Session logs:** none new, so there are no warn or error lines.
- **Processes stopped:** none. Nothing qualified.
- **Pauses:** none. The only wait was the machine hold in start 2, as above.
- **Files read:**
  - frontends/shell/package.json (the e2e:admission line only).
  - frontends/shell/e2e/README.md (the lines on TEXTID', DECLARE-SESSION' and the store section).
  - The first 60 lines of frontends/shell/e2e/admission-remediation.mjs.
  - D:/wt-data/m5a-series2-ref/fixtures-first-part.txt.
  - The fixtures folder, read only to list and hash.
  - The files in D:/wt-data/textid-e1-1210/e1.
  - The directory listing of D:/wt-data/textid-e1-1210/tmp and of D:/wt-data/port-1130.
- **Departures:**
  - I did not read the suite's header comment fully, only its first 60 lines.
  - The first command of step 1 put 55 KB into the output, because sha256sum was given the directories too. I re-ran the hashes on regular files only.
  - I did not read the running node.exe command lines beyond a short listing, to see that none were mine.
  - No other departures.

REPORT PATH: state/consults/gates/2026-12-10-text-id-opens-for-the-session-by-row-position-series-of-e-1-at-13ef1a77-tester-report.md

No call was refused.
