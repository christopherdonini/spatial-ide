PROBE 2 P-B, A PLACE ON P: 2 events, the complete sentence at rest base yes, head yes; the statement asked at the head yes, ended CompletedCounted (unread 0, row limit not reached, 0 rows); after the change outwards rest base yes, head yes, sentence "Showing all features in view. 2000000 features loaded, including any outside the view."; S head ended, BA base ended, BA head not; windows lost none; floors held yes
REPORT PATH: state/consults/gates/2026-12-27-covering-piece-p-b-a-second-probe-a-place-that-fits-on-the-file-p-tester-report.md

Model claude-sonnet-5-6; no override, no handoff. Under ADV-2026-12-27-58 item 5. No figure of time is a result. Nothing of mine runs.

TWO THINGS TO READ BEFORE FIXING THE PLACE
1. No tile is asked for after either change. The zoom-in events and the move of 900 outwards gave 0 tile queries, base and head. As I read the script, a Q3 trial then has no tile batch after its change and does not count, and a Q5 trial on P gets no three tile queries. No running statement can give way there, and the ended one was not asked again.
2. The picture at the place and after the move shows points in the upper half of the canvas only; the lower half, from the centre row down, is white, under "Showing all features in view". Base and head look the same. I did not check whether P has points there. It may be empty data or a sentence that is not true; this probe does not decide it.

THE PLACE, repeatable
Window inner size 1280 x 800, device pixel ratio 1. .working-canvas box x 266, y 40, 668 x 712. Pointer at its centre (600, 396). Open P, wait for rest, then 2 x page.mouse.wheel(0, -300).
View, from the last render-trace view-state line: zoom -5.399640746654815; originX 2640940, originY 1200000; targetX 6.9e-12, targetY 0 (so centre 2640940, 1200000 in the file's CRS, EPSG:2056). At the open: zoom -7.259447284324083, same origin.
2 is one more than the first count (1) on both sides. Two events without waiting gave the same zoom as two one at a time.

READINGS AT REST (all rested). B = "Showing 2000000 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom." C = "Showing all features in view. 2000000 features loaded, including any outside the view."
Columns: in flight / queued; resident vertices, features; tile queries since the change; statement queries.

find, base
| at | status | f/q | resident | tiles | stmt |
| open | B | 0/10 | 2000000, 2000000 | 46 | 0 |
| event 1 (zoom -6.3295) | C | 0/0 | same | 0 | 0 |
| event 2 (-5.3996) | C | 0/0 | same | 0 | 0 |
| event 3 (-4.4697) | C | 0/0 | same | 0 | 0 |

find, head
| open | B | 0/10 | 2000000, 2000000 | 46 | 0 |
| event 1 | C | 0/0 | same | 0 | 1 |
| event 2 | C | 0/0 | same | 0 | 0 |
| event 3 | C | 0/0 | same | 0 | 0 |

straight, base
| open | B | 0/10 | 2000000, 2000000 | 46 | 0 |
| place | C | 0/0 | same | 0 | 0 |
| outwards (-6.3995) | C | 0/0 | same | 0 | 0 |

straight, head
| open | B | 0/10 | 2000000, 2000000 | 46 | 0 |
| place | C | 0/0 | same | 0 | 1 |
| outwards (-6.3995) | C | 0/0 | same | 0 | 0 |

Room: the resident vertices stayed at 2000000 at every rest; nothing was let go. Events 2 and 3 (two past the first) still show C and ask nothing. The readings do not show a margin under the budget.

The statement at the head: asked after event 1 (find) and at the place (straight); log line, verbatim from the straight run: "sh_c1ab2802b1ff7314be9957c6298b284a: CompletedCounted — unread 0, row limit reached false". No batch trace line for its stream. No gave-way line in any run.

THE THREE SHORT CELLS (script unchanged, once each)
- S head: ended, rc=0; each trial "Showing all features in view. 10960 features loaded, including any outside the view."
- BA base: ended, rc=0; each trial "Showing all features in view. 10000 features loaded, including any outside the view."
- BA head: NOT ended, rc=2, no trial line, so no status line. Verbatim: "unplaced-rows-timing: Error: waited 90000ms for rest (in flight or queued 0, trace lines 6, statement end seen false, gave way false)". Stack (paraphrase): unplaced-rows-timing.mjs lines 121, 110, 157, 261, 291. The script's full mode allows 300 s; whether it would end then is not known. Its status line and whether the statement was running were not read. The script stopped its own app; the app's output copy holds no panic or error line.

WHAT IT DOES NOT SHOW
No timing. No other place, pan or zoom level. Which tiles were resident or what left the queue (10 to 0 at event 1). Whether another change from the place would leave tiles to fetch. Why BA at the head did not rest.

FILES, in D:/wt-data/pb-runs-1227/probe-2
place.mjs, runs.sh, check.sh, runs-place.log, runs-short.log, hold-1.txt, hold-2.txt, check-before.log, check-after.log; find-base, find-head, straight-base, straight-head (.log, .json); short-q2-S-head.log, short-q2-BA-base.log, short-q2-BA-head.log; app-*.log; straight-*-open.png, -place.png, -outwards.png.

CHECKS
Before and after: both worktrees at 4667f654b and f646f76c1 with empty status; both measure exes and S, P, BA equal by sha256 (9 of 9 equal each time). Floors held in both holds. After: no own process, no LISTENING row on 9223.
Holds: about 19:35:46Z to 19:40:17Z (four runs) and 19:40:31Z to 19:43:12Z (three), both released.

DEPARTURES
The launch helper wrote the app's output to the head worktree's ignored e2e/out/measure-app.log; each run's part is copied into the folder. No tracked file changed.

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged. On its second point, by the custodian's reading of the generator that wrote P (engine/tests/covtrial_probe.rs of the covering trial): the first row of points lies at northing 1,200,000, the middle of that view, and the file has no point south of it. So the white half is empty ground and the sentence is true; ADV-2026-12-27-63 item 3 takes it so. The raw lines that the report and the finding rest on stand in the file beside this one.*
