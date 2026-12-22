PICK IN THE HOVER: exit 0, correction rounds 1; inside the callback equal to outside 112 of 112; a pick inside makes onHover fire again no; deck's own info filled before onHover yes (76 of 76 where the pick found something; also set on empty pixels, see Surprises); depth 2 the first two of depth 21 yes (36 of 36); beside a crossing both lines found at radius 4 yes (1, 2, 3, 4 px, both batches), at radius 0 no (nothing at any of the 4 distances); off the map onHover fires with -1, -1, our pick there finds nothing; a double click gives onClick one event, dblclick; pictures unchanged yes (30 of 30); processes stopped yes; floors held yes

(An earlier interim hand-back "STOPPED at step 2" was sent by mistake and is void. No run is owed. I started nothing new for this report.)

MODEL: Sonnet 5.5, no override, no context handoff. No token figures.

FOUR FAILURE CLASSES: (1) Interface: the page uses the product's buildLayers, OffsetFrame, pickingRadiusFor, view, pickingRadius rule, onHover, onClick, and controller; the driver uses real CDP mouse events, no direct callback calls. (2) Every claim points to t-03-run.log (path, bytes, sha256 below); no time figure is claimed. (3) Everything was measured at 5fb5612fe0f093d82725e4cde5b64c31dc4f302b with the debug shell built 2026-12-21. (4) The run asserts nothing; the driver prints equality flags and every differing line between the two runs, so each comparison is read, not assumed.

METHOD: Canvas 800x600 CSS px at page offset (60,60) in a padded stage; window 1280x800, DPR 1, buffer 800x600. Controller true (the product's) in cases 1-4; case 5 decks (P25c, L2c) use {doubleClickZoom:false}, viewState stayed {"target":[0,0,0],"zoom":2}. Radius 4 for line decks, unset otherwise. Ids are layer:index:idN, prefix shA:0: dropped. Each move waits 400 ms; fire counts taken after 400 ms, +400 ms, and +400 ms after the outside picks.

CASE 1 (hover inside callback, run 1). onHover fired exactly once for every one of 112 moves (counts 1/1/1); picks inside never re-fired it.
Deck | place depth 2 | place depth 21 | pickObject | lone | empty
P2 | 1002,1001 | 1002,1001 | 1002 | 1999 | none
P5 | 1005,1004 | 1005,1004,1003,1002,1001 | 1005 | 1999 | none
P20 | 1020,1019 | 20 ids 1020..1001 | 1020 | 1999 | none
P21 | 1021,1020 | 21 ids 1021..1001 | 1021 | 1999 | none
P25 | 1025,1024 | 21 ids 1025..1005 | 1025 | 1999 | none
L2 crossing | 302,301 | 302,301 | 302 | 399 | none
G2 | 402,401 | 402,401 | 402 | 499 | none
GM | 501(part2),501(part1) | 501(p2),501(p1),502 | 501(p2) | 599 | none
GP25 | parts 24,23 of 2501 | 21 parts 24..4 | part 24 | no lone | none
Depth 21 is capped at 21 objects (P25, GP25 return 21 of 25). All four place visits agreed; empty and lone stops agreed. Inside vs outside (depth 2, depth 21 where taken, pickObject) equal at 112 of 112 stops.

CASE 2: depth 2 equals the first two of depth 21 at 36 of 36 place visits; depth 1 equals the first one at 36 of 36; lists are on the .depths lines in the log and in the table above.

CASE 3 (crossing at 400,300, offset to the lower right; X1 one batch ids 301 horizontal / 302 vertical; X2 two batches 311/312; same in both runs):
dx,dy | radius 4 depth 2 and 21 | radius 0 | nearest first at r4
1,1 | 301,302 (X2 311,312), both found | none | tie
2,2 | same | none | tie
3,3 | same | none | tie
4,4 | same | none | tie
1,3 | 302,301 (X2 312,311), both found | none | yes 302 (X2 312)
3,1 | 301,302 (X2 311,312), both found | none | yes 301 (X2 311)
Radius 0 found nothing even at 1 px. Ties come out horizontal line first. Hover callback (radius 4) gave the same first id as the outside radius-4 list.

CASE 4: every move leaving the canvas (left, top, right, bottom edges, top-left corner) gave exactly one onHover with x,y = -1,-1; deck info null; our depth 2 and pickObject at -1,-1 returned nothing, no exception. DOM log: pointerout then pointerleave, no pointermove. Inner edge pixels (0,300),(400,0),(799,300),(400,599) fired with those x,y and found nothing. Moving back in: pointerenter, pointermove, one onHover at (400,300). At corner pixel (0,0): LC found id801 (info, depth 2, pickObject); PC found id811.

CASE 5: single press+release at the place: one onClick, type click, srcEvent pointerup, tapCount 1. P25c: deck info 1025, depth 21 returned 21 ids (1025..1005), pickObject 1025. L2c: info 302, depth 21 = 302,301, pickObject 302. Two quick press/release pairs: one onClick, type dblclick, tapCount 2, same picks; no separate click for the double. Same in both runs.

CASE 6: picture hash same before and after in 30 of 30 deck runs; pickObject at the place equal first and last in every run; console warnings/errors 0 in every run. Page-wide console had 3 lines outside the runs: a Tauri IPC fallback warning from the app's start-up, a Tauri callback-id warning, and a 404 for an unidentified resource.

RUN 1 vs RUN 2: only 3 of 15 decks agree line for line (X2, P25c, L2c). Differences: (1) deck info at the first empty stop: run 1 null, run 2 a layer with index -1 (also LC and PC m01-mid). Verbatim, P2: run 1 "c1-P2|s1-empty|...|deckInfo=null|pm2=n=0[]|..." ; run 2 "c1-P2|s1-empty|...|deckInfo=shA:0:-1:idunresolved|pm2=n=0[]|...". (2) The end lines differ only in deckPickStats, e.g. L2 run 1 "Pick Count=0,Layers picked=0", run 2 "Pick Count=5,Layers picked=8" (deck's own stats, not interpreted). No difference in any pick list, fire count or picture. Inside and outside never differ.

SURPRISES: after a stop on an object, deck's info for an empty pixel carries a layer with index -1 rather than null (40 lines; the product's onHover already guards info.index < 0). Depth 21 returns at most 21 objects. Radius 0 misses a crossing 1 px away. A double click delivers only the dblclick onClick.

NOT SHOWN: timing or hover cost; several layers in one deck, camera motion, drag; radii other than 0 and 4; more than 21 objects; DPR other than 1, other hardware, macOS/Linux; controller true in case 5 (it uses {doubleClickZoom:false}).

FILES (bytes, sha256):
D:/wt/leads-ab-1222/frontends/shell/pick-probe-2.html 481 6b48c5537bc9664b345468fb6909e9e401f5b8f393ae43d945d4407fa28d564b
D:/wt/leads-ab-1222/frontends/shell/src/pickProbe2.probe.ts 15947 238631b1c280db33e3b2504a5c8e275eebe4219119026f373d43ddcd89827dc4
D:/wt-data/pickrep2-1222/logs/drive.mjs 19620 1a2b86dfe1adbd256716debe114bfa9fc640943173ad9c797a78fbb6af53988d
D:/wt-data/pickrep2-1222/logs/t-03-run.log (the reported run) 126823 8aca92534eef423b5cd7bab4ccc5e63f2e2f986441cf4feb23607c9eeeb5d2ba
Other logs in D:/wt-data/pickrep2-1222/logs: t-02-run.log (6453 bytes, failed first run, not hashed), t-01-tsc.log (content only rc=0), m-01-hold.txt, m-02-hold.txt, m-03-hold.txt.

CORRECTION ROUND 1: the first run (t-02-run.log) printed "the drawing buffer does not reach the CSS size" for every deck and picked nothing; cause was my page: the canvas's parent was the padded stage, so deck sized it to 920x720. Fix in pickProbe2.probe.ts setupDeck: an 800x600 box div between the stage and the canvas (box.appendChild(canvas) replaces stage.appendChild(canvas)). The typecheck was not re-run after this edit (the one tsc run came before it).

TYPECHECK AND HOLDS: npx tsc --noEmit -p . clean, rc=0. Three shared holds (typecheck, run 1, run 2) started and released with exit 0; lines "MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF ..." and "MACHINE_RELEASED project=SpatialIDE ...". No exit codes 96 to 99.

OPENING/CLOSING CHECKS: opening HEAD 5fb5612fe0f093d82725e4cde5b64c31dc4f302b; porcelain only the four untracked earlier-probe files; both floor lines above floor; no spatial-ide-shell.exe; nothing on 5180 or 9223. Closing: same HEAD; porcelain the same four plus my two new files; floors above; no shell process; 5180 and 9223 free.

APP LOG FOLDER (names only): 2290 entries before the first run, 2291 after it, 2292 after the second; new names session-1797956248.log (run 1) and session-1797956356.log (run 2). I opened nothing there; the audit file was not created.

PROCESSES STOPPED: run 2: app pid 42784 with six msedgewebview2.exe descendants; dev server pid 80348 with node.exe, cmd.exe, node.exe, esbuild.exe. Run 1: app pid 76956 with six msedgewebview2.exe; dev server pid 55592 with node.exe, cmd.exe, node.exe, esbuild.exe. Stopped by pid tree; each STOP|after line shows 0 shell processes and 5180/9223 free.

CHOICES: 60 px page offset round the canvas; controller true except the two case-5 decks; decks: P* = n points at one place plus a lone point id 1999 at local 50,0; L2 plus lone line 399; G2 plus lone polygon 499; GM = feature 502 underneath, 501 with two parts over it, 599 lone; GP25 = one feature of 25 overlapping squares offset 0.2 units each; X1/X2 crossings; LC line through the top-left corner, PC point there; case-3 offsets to the lower right; case 5 on fresh decks P25c and L2c; between case-3 stops the pointer returns to (20,20); double click = two press/release pairs with clickCount 1 and 2, no moves; "nearest" at 1,3 and 3,1 by distance to each line's centre in screen space; "back" in case 1 is the last stop s5-place-back.

REPORT PATH: state/consults/2026-12-22-the-renderers-repeated-pick-inside-the-hover-callback-one-run-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the run that ADV-2026-12-22-12 waits for, whole as it arrived, its lines without the two-space indent the message frame adds (9254 bytes, sha256 100213456ed98aec3913e757d71446f987dd7e394e6b3e9a4a455524a5661429). The custodian counted in the log by script: one hundred and twelve stops over the two passes, each with one firing of the hover; the same picks inside and after the callback at every one of them; thirty-six of thirty-six visits where depth 2 is the first two of depth 21; thirty of thirty pictures unchanged; and read the lines of the crossing in one batch and of the clicks. The hashes of the page, the probe, the driver and the log are those the report gives. An interim hand-back that said STOPPED is void and is not filed.
