THE EMPTY MAP at 117209188: base R0 as foretold, R1 as foretold, R2 as foretold; head R0 as foretold, R1 as foretold, R2 as foretold, R3 visible; R4 0 refusals in 20 changes, two for one change none; other suites 6 of 6 passed; VOID 0; windows lost none.

**Read with the first line:** in R4, two replaced looks have a "superseded" line ending Completed (changes 2.3 and 2.5). I listed them as ends within a moment of the press and did not judge them. The gate should read that section.

REPORT PATH: state/consults/gates/2027-01-01-the-map-comes-back-after-a-filter-change-refused-twice-runs-tester-report.md

**First attempt.** One hold, 04:57:39Z to 05:03:30Z. `npm run build` exit 0; warm-up asked 04:58:26Z with the launcher's default 300000 ms. It exited 3: `attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms`. The program was not yet placed. No run was made.

**Build (second warm-up, as ruled)**
- `npm run build` exit 0 (ended 05:32:26Z). Warm-up 05:32:26Z to 05:35:25Z, exit 0, `timeoutMs` 1200000 there alone; page up; window stayed.
- Program time before 2026-12-31T06:34:57.764Z (92751360 bytes); after 2027-01-01T05:35:11.961Z (92760064 bytes). It was the same before and after all 13 runs.
- List by time (37 files): names `spatial-ide-shell` and `spatial-ide-shell-lib`; no `libduckdb-sys`. File runs/facts/warmup2-written.txt.

Paths below are under D:/wt-data/nf2-build-0101/runs. Logs are logs/<run>.log; pictures and copied session logs are in out/<run>/.

**Refused lines, whole**
- L1: `candidate-look-refused initial-untiled-look: engine.connections_exhausted {"class":"stream","capacity":"4"} filter=set area=none`
- L2: `candidate-look-refused initial-untiled-look: engine.connections_exhausted {"class":"stream","capacity":"4"} filter=none area=none`

**Sentences**
- NL: "The map couldn’t load data for this view. Pan or zoom to try again."
- F95: "Filling has finished for this view. 9526 features loaded, including any outside the view. More rows with a missing or broken bounding box were found than the map loads. Some may not be drawn; a narrower filter may load them."
- S19: "Showing 19097 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling has finished for this view — the render budget is full; pan or zoom to see other areas."

**Runs** (all exit 0, each a fresh launch, window stayed, page errors 0)
- **Base R0**, 05:35:29Z to 05:35:52Z, "E3 as the column base has it". Fifth press refused (`engine.connections_exhausted`, capacity 4); "Applied: id >= 0"; field `id >= 1`; no status sentence. L1, L1. E3-filter-panel-1798781746.png shows the red refusal block under the applied line.
- **Base R1**, 05:35:53Z to 05:37:09Z, "E4 as the column base has it". 2 refused rows; no status sentence; "Applied: id >= 0"; 0 requests in 5 s. After the pan: 5 viewport_query rows, 22 batch lines, F95. L1, L1. E4-window-refused-1798781766.png has an empty map and no sentence; the after-pan picture has features drawn.
- **Base R2**, 05:37:09Z to 05:37:45Z, "E5 as the column base has it". No status sentence, no applied line. After the pan: 0 rows, 0 batch lines. L1, L2. Both E5 pictures (1798781842) show an empty map and no sentence.
- **Head R0**, 05:48:10Z to 05:48:45Z, "E3 as the column head has it". No refusal; "Applied: id >= 1"; field `id >= 1`; S19; 4 `cancel` rows at ok before the fifth look's request. No refused line. E3-filter-panel-1798782508.png shows the panel without a refusal.
- **Head R1**, 05:48:46Z to 05:50:07Z, "E4 as the column head has it". 2 refused rows; NL, inside the window (1280x800); "Applied: id >= 0"; 0 requests in 5 s. After the pan: 5 rows, 22 batch lines, F95. L1, L1.
  - **R3:** E4-window-refused-1798782540.png shows an empty map and NL as an amber line at the bottom left, without scrolling. The after-pan picture has features drawn and NL gone.
- **Head R2**, 05:50:09Z to 05:51:02Z, "E5 as the column head has it". NL, inside the window; no applied line; 0 requests in 5 s. After the pan: 6 rows, 1 of them a look with no area, 64 batch lines, S19. L1, L2. The E5 pictures (1798782627) show empty map with NL, then features with S19.

**R4**, 05:51:03Z to 05:52:33Z, exit 0, "R4 course: done", window stayed, page errors 0.
- The map stood (64 batch lines). Filters: `id = 1..5`; `id >= 0..4`; `id <> 1..5`; `id > 10, 20, 30, 40, 50`.
- All 20 changes taken; no refused line. Each set ended with its last filter applied; status after set 1 "Showing all features in view. 1 features loaded, including any outside the view.", after sets 2 to 4 S19. R4-9-end.png shows a filled map, "Applied: id > 50", S19 (R4-0-stands.png not opened).
- **Replaced looks ended before the press (8):** 1.1 to 1.5, 2.1, 3.1, 4.1; each Completed, not marked superseded. So set 1 did not meet "while its look still scans".
- **Still ran at the change (12):** each has a superseded line, and each had its `cancel` sent before the new request. Number is ms from my press stamp to the line (listing only, no speed claim).
  - ProducerFailed `engine.cancelled: cancelled` (9): 2.2 (609), 3.2 (115), 3.3 (128), 3.4 (99), 3.5 (124), 4.2 (144), 4.3 (115), 4.4 (107), 4.5 (126).
  - 2.4 (1403), ProducerFailed with other words: "[P6 placeholder] the source ended without reporting a failure after its owner cancelled the stream; batches already generated were discarded and not delivered". Not Completed, but not the `engine.cancelled` the head column names.
  - **2.3 (1833) and 2.5 (1671), Completed**: `candidate-untiled-terminal initial-untiled-look <handle>: Completed —  (superseded -- a later generation is already current, no accounting)`, handles sh_e961acb… and sh_3aa0d98….
- **Why I listed 2.3 and 2.5 as within a moment:**
  - My stamp is taken before the click. The click call returned only 2519 and 2159 ms later, so the page was busy.
  - In the page's own times, the old look's connection closed and the new look's was made at 1804/1805 ms and 1642/1671 ms, right by the Completed line.
  - The kernel's `producer-pool-poll` read `active=0` (no leased connection) at 593 ms and 96 ms after the stamp. For 2.3 it read 1 at 408 ms before it.
  - By `discard_queued` in adapter_ws.rs, a stream with batches discarded after a cancel never ends Completed. I infer both were delivered whole before a cancel reached them.
  - **If the gate measures the line against my stamp instead, point 5 below is met.**

**What would show the form wrong**
1. R0 refused at the head: did not happen.
2. R1 or R2 shows another sentence or none: did not happen.
3. A request before the pan: did not happen (0 in both).
4. Map stays empty after the pan with the four free: did not happen.
5. A replaced look still running ends Completed: 2.3 and 2.5, listed above, not judged.

**The builder's four points:** the suite read the look's request from the Console and got four tickets; the refused rows show the code; the pan on a never-drawn map reached the session (R2 head); the window printed 1280x800.

**Other suites, once each at the head**

| Suite | Start to end | Exit | Result |
|---|---|---|---|
| regression | 05:59:45Z to 06:05:22Z | 0 | 17 steps PASS, NET' INFO |
| filter-panel | 06:09:35Z to 06:10:32Z | 0 | 5 steps PASS |
| colour | 06:10:35Z to 06:11:28Z | 0 | 5 steps PASS |
| failed-first-look | 06:11:33Z to 06:12:28Z | 0 | 8/8 PASS |
| E1 | 06:12:33Z to 06:12:54Z | 0 | "as the column head has it" |
| E2 | 06:12:58Z to 06:13:29Z | 0 | "as the column head has it" |

E1 and E2 print that the window stayed; the other four print no such line.

**Holds** (each release exit 0; floor above on both drives at every reading)
- Base: 05:31:39Z to 05:37:48Z.
- Head with R4: 05:48:08Z to 05:52:36Z (asked 05:38:11Z).
- Suites, first: 05:59:44Z to 06:08:30Z.
- Suites, second: 06:09:34Z to 06:13:34Z.

**Departures**
- **My script's fault:** it lacked the step that ends the app between two runs. Regression passed and left its app running, as it says it does. `appfree.sh` then answered 94, filter-panel never started, and the hold was released.
  - I ended that app by its launch id, 67792, with its children (19 processes). I got the id by walking parent ids up from the owners of ports 9223 and 5180; it was made 05:59:46Z, inside the regression run, and its parent had exited. Nothing was chosen by name.
  - `appfree.sh` then answered 0. I added the same step after each run (tmp/end-launch.ps1), which later ended filter-panel's app (launch id 40992).
  - The five remaining suites took a second hold. Regression was not run again.
- R4 also watched the page's IPC requests through the debug port, and the data connections' open and close times.
- First attempt: a 600 s outer limit; its file list made by hand; I read the 2026-12-31 tester report in D:/wt/read-main-3a1c9c8a.

**State left:** nothing of mine runs; no hold is held. Worktree at 117209188 on its branch, status empty; `dist` is from the head build. app.log is 0 bytes, so nothing is said of panic lines. I opened no app log folder or store; scripts copied their own launch's log.

**What this does not show:** anything about speed or docs/08, macOS, Linux or a release build; W2 after two refusals without held connections; refusals in ordinary use. `npm run verify` is yours.

**Harness:** the app's field and buttons, the `openPath` hook, a mouse drag and the page's own `invoke`; claims rest on the logs and pictures named; no results file written; no VOID.

**Model:** claude-sonnet-5-6, the high-effort tester variant; no other override; no context handoff.

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
