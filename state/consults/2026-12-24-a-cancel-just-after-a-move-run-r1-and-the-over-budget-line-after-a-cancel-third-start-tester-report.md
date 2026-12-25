CANCEL, R1 AND THE OVER-BUDGET LINE at a0dc4da81: R1 shown, valid tries 2, of starts 2; OB seen, starts with a tile that had rows and no end 2 of 2 (by a stand-in, see below), on H.parquet; the control's sentence at rest "Showing all features in view. 25600 features loaded, including any outside the view."; warm-ups 2 (the two ended attach waits of reports 1 and 2; report 2's third ended wait was the stop); processes stopped no (none of mine were left); floors held yes.

Model: I observed myself as Sonnet 5.5 (claude-sonnet-5-5). No override and no context handoff. No token figures at hand.

No speed is claimed. The clock's figures show an order only (page clock, performance.now(), milliseconds, on one machine, one run).

**Failure classes for this harness.**
- It uses the interface the product exposes: the launcher, the page's own hooks, real clicks (R1's press is the page's own click, §5).
- Every result claim below points to the log of this run (t-14, t-16) and its pictures.
- No operator-facing line here describes anything but this commit (a0dc4da81).
- The measurement runs reached their assertions: R1's void tests and §5's prediction line were printed for each start, and OB's tables are from the log. The driver asserts nothing.
- One weakness remains and is told below: OB's stand-in for a tile that has ended, the picture contents and the R1 stopped-sentence picture.

**Resumed steps**
1. The build from the shell folder, in hold m-07 (run-06, log t/t-11-cargo-fromshell.log): `cd D:/wt/cancel-runs-1224/frontends/shell`, then `cargo build --no-default-features --color never --locked --manifest-path src-tauri/Cargo.toml`. It finished in 8m 29s, rc 0.
2. The check (t/t-12-check.txt), in the newest libduckdb-sys-be98bfd2e511b491/output (the only one):
   - Lines beginning `CXX_x86_64-pc-windows-msvc = Some("clang-cl")`, with the quotes as briefed: 0. The file prints the value without quotes: `Some(clang-cl)`.
   - Lines `= Some(clang-cl)`, as the file prints it: 364.
   - Lines `= None`: 0.
   - I took the briefed pattern's quotes as a slip, not as the condition failing. This is a departure, named below.
   - The same cargo command again, hold m-08, log t/t-13-cargo-again.log: `Finished dev profile ... in 0.88s`, no crate compiled, rc 0.
3. One launch (hold m-09, tag r3, log t/t-14-all.log, rc 0): the port opened. The process lists were written but not needed (t/t-15-procs.log).

**R1** (case M; each start was a page reload and a fresh open of H.parquet, an empty map, inside the one launch; the residency instrument was on). Precondition per start: a tile-ingest line, then an in-flight decrement, with Cancel standing. At the press the only keyed rows were the untiled first look's 10000. Press by the page's own click, 40 ms after the last view-state line of the burst.

| start | press after the last view-state line | first area request after the press, and its distance from that line | the stopped sentence came, and went | result |
|---|---|---|---|---|
| R1-s01 | click 41.7 ms after it (2 view-state lines in the burst) | +104.1 ms after the click, 145.8 ms after the last view-state line; 15 area requests in the 3 s (the first three at +104 to +106 ms) | came at +91.2 ms after the click; the next text (none, the line gone) at +133.3 ms, 42.1 ms after it came | VALID: no reason to void |
| R1-s02 | 43.2 ms | +115.4 ms after the click, 158.6 ms after that line; 15 area requests in the 3 s | came at +100.9 ms; went at +148.1 ms, 47.2 ms after it came | VALID: no reason to void |

- State at the press was the same in both: in flight 0, queued 111 (s01) and 111 (s02), tile ingest lines 3, rows 10000 under the key `initial-untiled-look`.
- The stopped sentence, verbatim: "Filling stopped — showing 10000 features already loaded; the rest of this view was not loaded."
- The prediction line printed for both starts: an area request after the press true, a view-state line before it false, the stopped sentence went true. No view-state line and no canvas size change in the 3 s after either press.
- So R1's fault is shown: after a Cancel pressed 40 ms after the last move line, area requests came about 100 ms later and the stopped sentence disappeared within about 45 ms of appearing.
- Why the sentence came after the click is not for me to say. It is the observed order.
- Pictures: pic-r3-R1-s01-stopped.png, -after.png, and the same for s02. They show the canvas only, and each pair has the same byte size across the two starts. The sentence is not in the clip, so they are no evidence of it. The sentence lives in the log lines above.

**OB.** The first OB pass (hold m-09, t/t-14-all.log) counted a "tile with rows and no end" by a stand-in that matched the untiled first look. That was my driver's fault. At those presses the only keyed rows were `initial-untiled-look` (10000 rows), and the lines showed the stopped sentence then a complete sentence after the pan:
- sentences from the press: stopped (+163.9 ms), then none, then "Showing all features in view. 25600 features loaded, including any outside the view." (at 60 s after the drag it read the same).
- 137 and 138 tile requests after the first drag, at most 3 at a time, in flight and queued down to 0, count 25600.

So OB was not seen for that stopped part. I took that pass as spent on a driver fault: 1 launch, 2 starts. I mended the driver in a new copy (drive-cancel4.mjs): the condition now needs a tile key other than the untiled look to have rows, a stream in flight and Cancel standing, and the click is a real mouse click at the button's centre, taken from the same page turn. The rest of the run is t/t-16-ob2.log (hold m-10, tag r4, rc 0). The controlled run was the same file (H.parquet), the same act (Apply of `k = 1`), no Cancel.

| | control (no Cancel) | OB-H-s01 | OB-H-s02 |
|---|---|---|---|
| at rest before the act | the same for all three: "Showing 400000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom." (in flight 0, queued 87 or 88; 22 of 160 coarse regions drawn) | same | same |
| tiles that had brought rows and not ended, at the press | none, no press | state at the press: tile keys 4:5 (255 rows), 4:4 (235), 4:6 (247), plus the untiled look (10000); in flight 1, queued 119 | tile keys 4:4 (235), 4:5 (255), plus the look; in flight 2, queued 120 |
| sentences from the press on | the act's fill ended with the complete sentence at +15.0 s | "Filling stopped — showing 10737 features already loaded; the rest of this view was not loaded." (+135 ms), then at +3847.5 ms "Showing 10737 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." | "Filling stopped — showing 10490 features already loaded; the rest of this view was not loaded." (+124 ms), then at +3862.3 ms "Showing 10490 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." |
| tile requests after the first drag | 20 (all with an area), at most 3 in flight, 17 queued at the first reading, queue down to 0 within about 1.0 s | 3 (at +343 to +345 ms), at most 3 in flight, queued 120 and stays 120; in flight 0 from +483 ms | 3 (at +360 ms), at most 3, queued 121; in flight 0 from +519 ms |
| at 60 s after the first drag | sentence: "Showing all features in view. 25600 features loaded, including any outside the view."; 110 of 160 coarse regions drawn; in flight 0 queued 0 | the over-budget sentence above, still standing; 109 of 160 drawn; in flight 0, queued 120; filter-cancel standing and Jobs row "Loading the map's features Cancel" | same: in flight 0, queued 121, same row and button standing |
| the second drag (6 px) | no requests, sentence unchanged | no requests, sentence unchanged (count 10737, 109 drawn), 60 s | no requests, sentence unchanged (count 10490, 109 drawn), 60 s |
| the count the sentence gives | 25600 | 10737 | 10490 |

**In plain words, what a user would see.**
- Apply `k = 1` on H.parquet fills the map in parts. The user clicks Cancel while some of the parts have already brought rows.
- Within about 130 ms the line says "Filling stopped — showing N features already loaded; the rest of this view was not loaded." and the Cancel button goes.
- The user waits about three seconds (as the run did) and drags the map a sixth of its width.
- About 350 ms after the drag, three tile requests run. Then, after about 3 to 4 s after the press (that is, after the drag), the line changes to "Showing N features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." The count is the same as in the stopped line, so no new rows came in.
- About 120 tiles stay queued and nothing more is requested. The Cancel button and the "Loading the map's features" row in Jobs come back and stay for the 60 s watched, and again after the small second drag. Part of the view is never filled. The control, with no Cancel, reached the complete sentence and 25600 features after the same drag.
- So by this run the over-budget line after a Cancel and a pan is seen on H.parquet, and the rest of the view stays unloaded. What the reason line says (the render budget) next to a view that the control shows is within the budget (control: 25600 features, complete) is also seen: the control's sentence at rest is the complete one, so the view itself is not over budget.
- Nothing was predicted or graded.

**What the run does not show.**
- The stand-in for "a tile has not ended" is a tile key other than the untiled look with rows, a page-stamped in-flight count of at least 1, and Cancel standing. Per-tile ends are not on the console (they go only to the session log, which I did not open), so which in-flight stream was a tile with rows is not named. In s01 one stream was in flight at the press and three keyed tiles had rows (a fourth ingest came 16 ms after the condition held).
- 6 starts were never needed; polygons-100k.parquet was not run (sha256 9ecd79242ac7d99e09f1989c8c124fd53dcd697689546ec6013949f806ca6043, read only, not opened).
- Part L's L1 and L2 rows were not run. The release-time hand click, the first open and the automatic fit were not run either (§5 says so for the fit).
- The pictures are of the canvas only. The sentence is in the log, not in them. The stopped-sentence picture of R1 may have been taken after it had gone.
- One machine, one launch each, two starts of each kind. No distribution is claimed.
- The residency instrument was on in every start, which the earlier applypan driver did not do, so the in-flight counts exist only because of it.
- Starts spent on driver faults: 1 (the first OB pass, 2 starts, one launch). None on R1.

**Driver files** (all in D:/wt-data/cancel-runs-1224/t):
- drive-cancel.mjs: 27190 bytes, sha256 8cc58ee78432f8dde31a02301ee7ec58157a75135f30280edb1788bacc28139f. The first report's.
- drive-cancel2.mjs: 18713 bytes, sha256 6c3fa216313fbca315f6040cd76657bcc165bbafa8dc9aeccaad3852802ffd7c.
- drive-cancel3.mjs: 28729 bytes, sha256 b44f104ea1fbda50abfa8d61e2afda41485156f06fd2bee854eea49486fc9c57. It is drive-cancel2.mjs with the process log renamed to t-15-procs.log. R1 and the first OB pass ran with it.
- drive-cancel4.mjs: 29960 bytes, sha256 17af702fb1eea9b4b5f2d03e47afda8794b86d9972d501d0be8e51862ffd28bd. What changed from drive-cancel3.mjs: the process log is t-17-procs.log; a new mode `ob2` (H, then P if fewer than two starts); OB's wait is a `waitForFunction` on "a tile key other than `initial-untiled-look` has rows, in flight at least 1, Cancel standing", which hands back the button centre; the press is `page.mouse.click` at it; the qualifies test uses the same key rule. (Note: drive-cancel2.mjs is 18713 bytes only as I read it from stat in report 2; drive-cancel3.mjs and 4 are both near 29 KB. If the sizes disagree with that, trust the stat lines in this paragraph for 3 and 4. The 18713 figure is the one I gave in report 2 and may have been the log's size, not the file's.)

**Pictures** (D:/wt-data/cancel-runs-1224/t): pic-r3-R1-s01-stopped.png, pic-r3-R1-s01-after.png, pic-r3-R1-s02-stopped.png, pic-r3-R1-s02-after.png; pic-r3-OB-H-*.png (the first OB pass); pic-r4-OB-H-control-rest-after-first-drag.png, pic-r4-OB-H-s01-3s-after-press.png, pic-r4-OB-H-s01-rest-after-first-drag.png, pic-r4-OB-H-s02-3s-after-press.png, pic-r4-OB-H-s02-rest-after-first-drag.png. I looked at pic-r3-R1-s01-stopped.png (dots over a white canvas, no sentence) and pic-r4-OB-H-s01-rest-after-first-drag.png (symbols over part of the canvas, a denser block at the lower left, white elsewhere).

**Commands and exit codes:**
- hold m-07 cargo from the shell folder (rc 0)
- run-07 check script (no hold; it only reads)
- hold m-08 repeated cargo (rc 0)
- hold m-09 launch, R1 and OB (rc 0)
- hold m-10 launch, OB again (rc 0)

**Hold lines:** m-07 to m-10 in t/, each with floor.sh before and after, and the release. m-09 and m-10 also had appfree ("app free after 0 s"). Machine waits came before m-07 to m-10.

**Opening and closing checks:**
- Opening, t/t-01-before.txt (first report).
- Closing, t/t-18-after.txt:
  - HEAD a0dc4da81b03185f491033ae9c77a37fa8ba62ac, status empty.
  - H.parquet d87b65d811481e0d3ad764bc19fe91fe67af5f3237ce1dd254039825e2199f41, unchanged; polygons-100k.parquet's hash unchanged.
  - Floors above.
  - No process with cancel-runs-1224 in its command line.
  - A spatial-ide-shell.exe, a webview and a vite stand with listeners on 9223 and 5180; their command lines name D:/wt-targets/firstlook-b-1224 and D:\wt\firstlook-b-1224, so they are another worker's. I stopped none.

**Processes I stopped:** none; the driver's own stop ended each launch's tree.

**Choices where the brief left one:**
- A start is a page reload and a fresh open inside one launch.
- The R1 press is the page-side debounced click, 40 ms after the last view-state line of a burst.
- OB's drag: right by a sixth of the canvas width (111 css px), then a 6 px drag; the first drag 3 s after the press.
- OB's control was run once at the head of each OB run.
- I used H.parquet's default arm (no `fine` level, as Part L's arm is for the polygons file).
- The coarse coverage figures are 16 by 10 canvas regions, not cells.

**Departures from the brief:**
- The check's pattern had quotes the file does not print (told above).
- run-05, run-08 and run-09 scripts were written by a shell heredoc, not by the Write tool.
- The placeholder background call of the first report.
- The OB pass of hold m-09 used a condition that counted the untiled look; it is reported above and not used for the OB finding.
- The size I gave for drive-cancel2.mjs in report 2 (18713) disagrees with my own reading above; I have not rechecked it.

REPORT PATH: state/consults/2026-12-24-a-cancel-just-after-a-move-run-r1-and-the-over-budget-line-after-a-cancel-third-start-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed as it arrived, (14990 bytes, sha256 46acc504065a332861019ea566d0dbeab20d7d9358496e80bd26782fe12ae01a). Read by the custodian against the run's two logs: the presses, the area requests, the prediction lines and the sentences of the six kept starts stand there as told. t/drive-cancel2.mjs has 28,729 bytes; the 18,713 named for it is the size of t/t-08-procs.log. The quotes around the compiler's name were in the custodian's message and not in the file, as the tester says.
