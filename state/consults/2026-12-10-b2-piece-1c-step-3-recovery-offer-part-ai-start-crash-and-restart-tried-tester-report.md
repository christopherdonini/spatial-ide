# PR 370, the recovery offer: the start, crash and restart lines of the walkthrough's Part AI tried at fa063c1c, the tester report: 5 of 5 as the Part says

*Filed by the custodian. The report of the tester (Sonnet) that tried the start, the crash and the restart of the walkthrough's Part AI (ADV-2026-12-10-04 item 8); by the facts script its first call was at 2026-12-10T02:53:50.569Z and its last at 2026-12-10T03:38:42.404Z, on claude-sonnet-5-5 alone, its calls Bash 28, Grep 2, Read 8, Write 2, SubagentHandback 1; the 14 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the 4 others name one fixture of the main checkout, which the brief let it copy; its final message names the main checkout, saying what it read. Received before 2026-12-10T03:39:09Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (6944 bytes, sha256 b9a1ee0cec2e7adaaa72ae5ed68cbd86438b25b52b81761b5d4f37c486369043). Nothing is changed. The custodian compared its claims with the lines of its log try.log. The Part is still to be run by the operator; this trial is not that run.*

---

PART AI TRY: 5 of 5 as the Part says (with the caveats below on the start terminal, and the slider and file-open departures that the brief asked for)

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5). No model override. No context handoff. No usage figures at hand.

Harness-failure classes (my harness):
- It uses the interface the product exposes. The Part's own start line, with `--config <my overlay>` added, ran in a PowerShell process whose `$env:LOCALAPPDATA` was set by the Part's line. The window was driven over CDP port 9223. The file was opened through `window.__SPATIAL_E2E__.openPath`, not the native picker. Fill opacity was moved by real mouse down, move and up on the slider's thumb.
- Every result claim points to a log that exists. See "Logs" below.
- The lines quoted are from this run at this commit.
- Each question's measurement reaches its assertion. Each was read from the app or the store, not only set up.

Caveat on the "terminal": it was a piped, non-interactive `powershell.exe -Command -` process, so no prompt string is ever printed. "Came back to its prompt" is measured by typing `Write-Output 'PROMPT-MARK-…'` into it. It echoed only after the foreground `npm` had ended, in 506 ms after the crash and 514 ms after the close. That is a proxy for a prompt, not a seen prompt. Ctrl+C was not needed. A piped Ctrl+C could not have been sent anyway.

Q1. Does the app keep what it records in the store folder? YES.
- At the first start no offer showed (`B offer at first start: {"present":false,"heading":null,"entries":[]}`).
- After the crash, the store folder held `sessions` with `unsaved-ab905436e6ee02151c067565f3d76da9`, which contained `history.jsonl` and `locations.json`.

Q2. Does taskkill end the app as a crash? YES.
- The check just before it found exactly one app: `["58044 D:\\wt-targets\\recov\\debug\\spatial-ide-shell.exe"]`, with ports 5180 and 9223 each listening once.
- taskkill printed SUCCESS lines for 7 processes (the last two: `SUCCESS: The process with PID 51028 (child process of PID 58044) has been terminated.` and `SUCCESS: The process with PID 58044 (child process of PID 9820) has been terminated.`). Exit code 0 (`EXIT=0`).
- The history survived: `history.jsonl` has 3 lines (a header plus 2 steps), step 1 `filter.apply` and step 2 `style.set`.
- Start terminal, verbatim last lines after the kill: `error: process didn't exit successfully: `D:/wt-targets/recov\debug\spatial-ide-shell.exe` (exit code: 1)`, then the npm notice lines (`npm notice New major version of npm available! 11.16.0 -> 12.2.3`, and so on).
- It came back by itself (marker echoed). Ports 5180 and 9223 were free, and no app process was left.
- The Part's sentence "An error line there after a crash is no deviation." fits what happened.

Q3. Does the Layers region show the offer as AI1 words it? YES, word for word (verbatim, from the page after the second start):
- Heading: `[P6 placeholder] Unsaved changes from a session that did not close normally`
- Entry: `[P6 placeholder] filter-zoned.parquet, last change Dec 10, 2026, 4:37 AM`
- Buttons: `[P6 placeholder] Recover` and `[P6 placeholder] Discard`, both enabled.
- No Cancel button showed. No dataset was open.
- The whole Layers region text was: `Layers\nOpen GeoParquet…Open project…\n` followed by the heading, the entry and the two buttons.

Q4. Does moving Fill opacity once record a step, and how many? YES, exactly one.
- The control is an `<input type="range">` with min 0, max 1, step 0.01.
- Value before 0.71, after 0.31.
- `record_step` rows went from 1 (after the filter) to 2, so one was added. Outcomes `["ok","ok"]`.
- The store afterwards held 2 steps: `filter.apply` and `style.set`.

Q5. After a normal close by the window's close button, does the start terminal come back to its prompt? YES.
- `CloseMainWindow()` printed `True`.
- The terminal printed nothing new in 5 s. The marker echoed 514 ms later. Ports were free and no app process was left.
- The store's `sessions` folder was empty (`sessions folder entries: []`). The offer's record was removed by the Recover and the close.
- No error line printed on a normal close.

Result of Recover (step i): the Filter section read `Applied: "zone" = 'residential'`, with 1 card, `"zone" = 'residential'`. Fill opacity read 0.31. The offer was gone.
- This run's AI1 did not include the Ctrl+K second filter or a colour change. The brief's try had only the first filter and the opacity move.

Steps and times (UTC, 2026-12-10):
- Before: HEAD fa063c1cde8f73f5befb3f7fa26fe49d0fe2dfe8, porcelain empty. C: 47965 MB free, D: 83910 MB free. No spatial process, 0 LISTENING on 5180 and 9223, no PAUSE file. The fixture copy has the same sha256 as the original (92ed800c…112e46).
- Build: `cargo build` in its hold (m-01), exit 0, 4m31s. The overlay then made the app compile again in the try (2m56s).
- Try (hold m-02, exit 0): started 03:34:16, port 9223 open 03:37:22, header 03:37:25, taskkill 03:37:39, restart port open 03:37:50, Recover 03:38:04, close 03:38:05, end 03:38:10. About 4 minutes in total.
- After: no spatial-ide-shell.exe, 0 LISTENING on 5180 and 9223. HEAD unchanged, porcelain empty. C: 47880 MB free, D: 89215 MB free. No process of mine was left, and none was stopped by cleanup. Nothing removed.

Departures from the brief (all as the brief set them, plus these):
- The terminal was a piped PowerShell, not an interactive console (see the caveat above).
- Opacity was set by the mouse on the slider thumb at an estimated thumb width of 16 px. Playwright's `fill` was used for the filter input, as recover.mjs does.
- Step a: after the first start I waited 6 s before reading the offer. Steps g and the later reads were done without the app's own fixed pauses beyond that.
- Not run: step 4 (no step failed, so there was no repeat).
- The app printed its session-log path under the real `%LOCALAPPDATA%`-style folder (`C:\Users\<user>\AppData\Local\dev.spatialide.shell\logs\session-….log`). I did not read it. This is the app's own logging, outside the store folder I set. I did not read the app's own store under the real %LOCALAPPDATA%\spatial-ide.

Files read: the Part AI text and rows AI1 to AI8 in D:/wt/recov/frontends/shell/MANUAL-WALKTHROUGH.md; e2e/lib.mjs (top, findAppPage, writeConfigOverlay, attachOrLaunch); e2e/recover.mjs (first 200 lines); the filter, recovery-offer and style class names in src; the one fixture under C:/dev/spatial-ide (copied). The store's history.jsonl was read (names only reported).

Logs (all in D:/wt-data/recov-try-1210/out): try.log (timed result lines), terminal.log (every line the start terminal printed), try.mjs (the script), build.log, m-01-hold.txt, m-02-hold.txt, try.stdout. Overlay: D:/wt-data/recov-try-1210/overlay.json.

REPORT PATH: state/consults/2026-12-10-b2-piece-1c-step-3-recovery-offer-part-ai-start-crash-and-restart-tried-tester-report.md

No call was refused.
