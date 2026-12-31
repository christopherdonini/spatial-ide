AN AREA CUT AT THE RENDER BUDGET, THE APP WITH THE REPAIR 1966876bf: valid tries 3 of 3 in 3 starts; the chosen tile asked for in b 3 of 3 and whole at the end of b 3 of 3; steps as predicted 51 of 51 (6 more, the b2 steps, not judged: order 25); plans printed 21, below the fraction 6, with the tile left unasked 0; stops met none; the band met 0, the look's protection met 0; the driver's sha256 as given yes; warm-ups 0; windows lost none; floors held yes

Model observed: Sonnet 5.6 (claude-sonnet-5-6), run as the high-effort variant of the tester role. I know of no other model override and there was no context handoff. This is a run, not a gate. Nothing was committed and no file of the checkout was edited.

**Three points for the custodian, not settled by the form or the brief**
1. **b2 cannot be judged by the form's next-notch test.** At b2 the sentence on areas not loaded stands, with 9:4 let go. The b3 view does not hold the tile that lost the row (by my inference 9:5), so b3 asked for nothing and the complete sentence came. I counted the six b2 steps as not judged, by analogy with your b6 rule. On every other point they are as predicted.
2. **"The look's protection met 0" uses stop 5's test.** At b1 and e1 to e3 the area stayed cut only because of the look's share (item 6). Whether that is section 2.6 point 2 "met" is for the advisor.
3. **The paused ending** was often followed by a pan or notch that loaded nothing (item 6).

## Status lines (byte-copied from the run log, verbatim)
- L1 "Showing 19080 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."
- L2 "Showing 19085 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."
- L3 "Showing all features in view. 10960 features loaded, including any outside the view."
- L4 "Showing all features in view. 11920 features loaded, including any outside the view."
- L5 "Showing all features in view. 17616 features loaded, including any outside the view."
- L6 "Filling has finished for this view — some areas were not loaded; pan or zoom to load them."
- L7 "Showing all features in view. 18578 features loaded, including any outside the view."
- L8 "Showing 19089 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."
- L9 "Showing all features in view. 18576 features loaded, including any outside the view."

## Keys for the tables
Requests (tile x number; "look" is the untiled first load):
- R1 = 7:3x1 7:4x1 8:3x1 8:4x1 + look x1
- R2 = 6:3x1 6:4x1 6:5x1 7:5x1 8:5x1
- R3 = 5:2x1 5:3x1 5:4x1 5:5x1 5:6x1 6:2x1 6:6x1 7:2x1 7:6x1 8:2x1 8:6x1 9:2x1 9:3x1 9:4x1 9:5x1 9:6x1
- R4 = 4:1 to 4:7, 5:1, 5:7, 6:1, 6:7, 7:1, 7:7, 8:1, 8:7, 9:1, 9:7, 10:1, 10:2, 10:3, each x1 (20)
- R5 = R4 without 10:3 (19)

Budget lines. Each names the protected sum, the look's vertices, the vertices held and the flag. 1,800,000 is the fraction.

| Key | Protected sum | Below 1,800,000 | Look | Held | Flag | Asked between this plan and the next |
|---|---|---|---|---|---|---|
| B1 | 1999950 | no | 1047351 | 1999950 | up | nothing |
| B2 | 1733126 | yes | 1047351 | 1999950 | down | 9:7 x1 |
| B3 | 1999978 | no | 1047351 | 1999978 | up | nothing |
| B4 | 1733154 | yes | 1047351 | 1999978 | down | 8:7 x1, 9:7 x1 |
| B5 | 1999943 | no | 1047351 | 1999943 | up | nothing |
| B6 | 1732889 | yes | 1047351 | 1999943 | down | 8:7 x1, 9:7 x1 |

The budget line comes before the requests of its own plan. No step printed two budget lines.

"open": first = the try's first open; e, f = the fresh opens for those steps. "fl/q" = in flight / waiting. "white" = yes or no, then the share of the canvas with drawn pixels. "pred" "-" = a step on the way.

## TRY mid (rule mid, chosen 9:7), VALID
open|act|line|fl/q|held|chosen rows, state|requests|budget|white|pred
---|---|---|---|---|---|---|---|---|---
first|open|L3|0/0|1147625|-|R1|none|no 19.4%|-
first|a1|L4|0/0|1248154|-|R2|none|no 16.2%|-
first|a2|L5|0/0|1845173|-|R3|none|no 15.7%|-
first|a3|L1|0/4|1999950|9:7 544 CUT|R4|none|no 12.6%|yes
first|b1|L1|0/4|1999950|9:7 544 CUT|none|B1|no 34.0%|yes
first|b2|L6|0/0|1948185|9:7 1640 whole|9:7x1|B2|no 45.1%|not judged
first|b3|L7|0/0|1948185|9:7 1640 whole|none|none|no 41.7%|yes
first|b4|L7|0/0|1948185|9:7 1640 whole|none|none|no 38.4%|yes
first|b5|L7|0/0|1948185|9:7 1640 whole|none|none|no 36.8%|yes
first|b6|L7|0/0|1948185|9:7 1640 whole|none|none|no 34.1%|yes
e|open|L3|0/0|1147625|-|R1|none|no 19.4%|-
e|a1|L4|0/0|1248154|-|R2|none|no 16.2%|-
e|a2|L5|0/0|1845173|-|R3|none|no 15.7%|-
e|a3|L1|0/4|1999950|9:7 544 CUT|R4|none|no 12.6%|yes
e|e1|L1|0/4|1999950|9:7 544 CUT|none; +10 s none|B1|no 13.4%|yes
e|e2|L1|0/4|1999950|9:7 544 CUT|none; +10 s none|B1|no 14.1%|yes
e|e3|L1|0/4|1999950|9:7 544 CUT|none; +10 s none|B1|no 14.5%|yes
f|open|L3|0/0|1147625|-|R1|none|no 19.4%|-
f|a1|L4|0/0|1248154|-|R2|none|no 16.2%|-
f|a2|L5|0/0|1845173|-|R3|none|no 15.7%|-
f|a3|L1|0/5|1999950|9:7 544 CUT|R5|none|no 12.6%|yes
f|b1|L1|0/4|1999950|9:7 544 CUT|none|B1|no 34.0%|yes
f|b2|L6|0/0|1948185|9:7 1640 whole|9:7x1|B2|no 45.1%|not judged
f|b3|L7|0/0|1948185|9:7 1640 whole|none|none|no 41.7%|yes
f|b4|L7|0/0|1948185|9:7 1640 whole|none|none|no 38.4%|yes
f|b5|L7|0/0|1948185|9:7 1640 whole|none|none|no 36.8%|yes
f|b6|L7|0/0|1948185|9:7 1640 whole|none|none|no 34.1%|yes
f|pan back to 9:4|L5|0/0|1845173|9:4 1560 whole|9:5x1 9:4x1|none|no 34.2%|yes

## TRY edge (rule edge, chosen 9:7), VALID
open|act|line|fl/q|held|chosen rows, state|requests|budget|white|pred
---|---|---|---|---|---|---|---|---|---
first|open|L3|0/0|1147625|-|R1|none|no 19.4%|-
first|a1|L4|0/0|1248154|-|R2|none|no 16.2%|-
first|a2|L5|0/0|1845173|-|R3|none|no 15.7%|-
first|a3|L2|0/4|1999978|9:7 640 CUT|R4|none|no 12.6%|yes
first|b1|L2|0/4|1999978|9:7 640 CUT|none|B3|no 34.0%|yes
first|b2|L6|0/0|1948185|9:7 1640 whole|8:7x1 9:7x1|B4|no 45.1%|not judged
first|b3|L7|0/0|1948185|9:7 1640 whole|none|none|no 41.7%|yes
first|b4|L7|0/0|1948185|9:7 1640 whole|none|none|no 38.4%|yes
first|b5|L7|0/0|1948185|9:7 1640 whole|none|none|no 36.8%|yes
first|b6|L7|0/0|1948185|9:7 1640 whole|none|none|no 34.1%|yes
e|open|L3|0/0|1147625|-|R1|none|no 19.4%|-
e|a1|L4|0/0|1248154|-|R2|none|no 16.2%|-
e|a2|L5|0/0|1845173|-|R3|none|no 15.7%|-
e|a3|L2|0/4|1999978|9:7 640 CUT|R4|none|no 12.6%|yes
e|e1|L2|0/4|1999978|9:7 640 CUT|none; +10 s none|B3|no 13.5%|yes
e|e2|L2|0/4|1999978|9:7 640 CUT|none; +10 s none|B3|no 14.1%|yes
e|e3|L2|0/4|1999978|9:7 640 CUT|none; +10 s none|B3|no 14.5%|yes
f|open|L3|0/0|1147625|-|R1|none|no 19.4%|-
f|a1|L4|0/0|1248154|-|R2|none|no 16.2%|-
f|a2|L5|0/0|1845173|-|R3|none|no 15.7%|-
f|a3|L8|0/5|1999943|9:7 1129 CUT|R5|none|no 12.6%|yes
f|b1|L8|0/4|1999943|9:7 1129 CUT|none|B5|no 34.0%|yes
f|b2|L6|0/0|1947955|9:7 1640 whole|8:7x1 9:7x1|B6|no 45.1%|not judged
f|b3|L9|0/0|1947955|9:7 1640 whole|none|none|no 41.7%|yes
f|b4|L9|0/0|1947955|9:7 1640 whole|none|none|no 38.4%|yes
f|b5|L9|0/0|1947955|9:7 1640 whole|none|none|no 36.8%|yes
f|b6|L9|0/0|1947955|9:7 1640 whole|none|none|no 34.1%|yes
f|pan back to 9:4|L5|0/0|1845173|9:4 1560 whole|9:5x1 9:4x1|none|no 34.2%|yes

## TRY few (rule few, chosen 9:7), VALID
open|act|line|fl/q|held|chosen rows, state|requests|budget|white|pred
---|---|---|---|---|---|---|---|---|---
first|open|L3|0/0|1147625|-|R1|none|no 19.4%|-
first|a1|L4|0/0|1248154|-|R2|none|no 16.2%|-
first|a2|L5|0/0|1845173|-|R3|none|no 15.7%|-
first|a3|L1|0/4|1999950|9:7 544 CUT|R4|none|no 12.6%|yes
first|b1|L1|0/4|1999950|9:7 544 CUT|none|B1|no 34.0%|yes
first|b2|L6|0/0|1948185|9:7 1640 whole|9:7x1|B2|no 45.1%|not judged
first|b3|L7|0/0|1948185|9:7 1640 whole|none|none|no 41.7%|yes
first|b4|L7|0/0|1948185|9:7 1640 whole|none|none|no 38.4%|yes
first|b5|L7|0/0|1948185|9:7 1640 whole|none|none|no 36.8%|yes
first|b6|L7|0/0|1948185|9:7 1640 whole|none|none|no 34.1%|yes
e|open|L3|0/0|1147625|-|R1|none|no 19.4%|-
e|a1|L4|0/0|1248154|-|R2|none|no 16.2%|-
e|a2|L5|0/0|1845173|-|R3|none|no 15.7%|-
e|a3|L1|0/4|1999950|9:7 544 CUT|R4|none|no 12.6%|yes
e|e1|L1|0/4|1999950|9:7 544 CUT|none; +10 s none|B1|no 13.4%|yes
e|e2|L1|0/4|1999950|9:7 544 CUT|none; +10 s none|B1|no 14.1%|yes
e|e3|L1|0/4|1999950|9:7 544 CUT|none; +10 s none|B1|no 14.5%|yes
f|open|L3|0/0|1147625|-|R1|none|no 19.4%|-
f|a1|L4|0/0|1248154|-|R2|none|no 16.2%|-
f|a2|L5|0/0|1845173|-|R3|none|no 15.7%|-
f|a3|L2|0/4|1999978|9:7 640 CUT|R4|none|no 12.6%|yes
f|b1|L2|0/4|1999978|9:7 640 CUT|none|B3|no 34.0%|yes
f|b2|L6|0/0|1948185|9:7 1640 whole|8:7x1 9:7x1|B4|no 45.1%|not judged
f|b3|L7|0/0|1948185|9:7 1640 whole|none|none|no 41.7%|yes
f|b4|L7|0/0|1948185|9:7 1640 whole|none|none|no 38.4%|yes
f|b5|L7|0/0|1948185|9:7 1640 whole|none|none|no 36.8%|yes
f|b6|L7|0/0|1948185|9:7 1640 whole|none|none|no 34.1%|yes
f|pan back to 9:4|L5|0/0|1845173|9:4 1560 whole|9:5x1 9:4x1|none|no 34.2%|yes

## What the steps show
- **b:** the first notch with a sum below the fraction was b2, not b1 as the form thought probable, in all six b runs (first and f opens). At b1 nothing was asked and the line stood, as C2 says.
- **The waiting ones:** the form says they start at that notch. The four waiting at b1 were for tiles outside the b2 view, so no waiting tile of the view was there to start. Waiting went from 4 to 0.
- **Cut again:** no tile was cut again, so there is no "once more at a later notch".
- **c1, c2, c3, d:** skipped, as b filled the tile.
- **e:** nine pans, sum at or above the fraction at each (B1 or B3). Nothing was asked in the step or in the 10 s after, and the budget line stood.
- **f:** in 3 of 3, b let 9:4 go. The pan back asked 9:4 and 9:5 once each. 9:4 came whole and the complete sentence stood, so no further small pan was made. The f step is not void, unlike at the base.
- **The tile that lost the row (inference):** the log names no lost row. 9:5 was asked again at the pan back although the driver's model had it whole and no line let it go. It was in the b2 view (cols 5 to 7) and outside the b3 view (cols 6 and 7, which I computed from the logged view).

## The seven stops of section 5 (each of mid, edge, few)
I judged the stops after the run had ended: the driver runs all three tries in one process. None was met, so this changed nothing.

| Stop | mid | edge | few |
|---|---|---|---|
| 1 (base only) | not a head stop | same | same |
| 2 chosen tile left unasked below the fraction | not met | not met | not met |
| 3 asked at rest, or twice in one plan | not met | not met | not met |
| 4 budget line at rest over a whole view | not met | not met | not met |
| 5 no notch of b below the fraction | not met | not met | not met |
| 6 fewer than three valid tries in six | not met: VALID | not met: VALID | not met: VALID |
| 7 need for another product file, manager line or string | nothing calls for one | same | same |

**Lines that show stop 2 and stop 5**, verbatim (the "requests by tile" lines are cut after the vertices held):
- `STEP|mid|b2-in|BUDGET 1|protectedSum=1733126|lookVertices=1047351|totalResidentVertices=1999950|fits=true|requests traced since the line before=[]`
- `STEP|mid|b2-in|requests by tile since the step before={"9:7":1}|vertices held=1948185`
- `STEP|edge|b2-in|BUDGET 1|protectedSum=1733154|lookVertices=1047351|totalResidentVertices=1999978|fits=true|requests traced since the line before=[]`
- `STEP|edge|b2-in|requests by tile since the step before={"8:7":1,"9:7":1}|vertices held=1948185`
- `STEP|few|b2-in|BUDGET 1|protectedSum=1733126|lookVertices=1047351|totalResidentVertices=1999950|fits=true|requests traced since the line before=[]`
- `STEP|few|b2-in|requests by tile since the step before={"9:7":1}|vertices held=1948185`

The f opens ask the same way at b2 (tables above).

**Stop 3:** no tile was asked more than once in any step, and no open has two requests of one tile without a budget line between them. So no pair needed the trace to tell plans apart. The driver does not mark where a plan begins. In `handleViewportChange` (frontends/shell/src/residency/candidateArmSession.ts) the second plan under `plannedUnderFlag && fits` calls the manager again without the canvas check, so it prints no second budget line. For rest, e shows, verbatim: `E|mid-again-e|e3|asked for between the step's read and ten seconds after its picture: no|requests=[]|in flight=0 queued=4|`. The edge-again-e and few-again-e lines begin the same way after the name.

**Stop 4:** the budget line stood at rest at 24 steps, and every one had a cut tile in view. The last e pan of each try, verbatim:
- `STEP|mid-again-e|e3-small-pan|tiles in view=49 whole=37 cut=1 never asked=11 let go=0`
- `STEP|edge-again-e|e3-small-pan|tiles in view=49 whole=36 cut=2 never asked=11 let go=0`
- `STEP|few-again-e|e3-small-pan|tiles in view=49 whole=37 cut=1 never asked=11 let go=0`

## The two readings of ADV-2026-12-26-62 (item 6 of the brief)
**The band (section 2.6 point 1): not met in any try.** Every plan that asked for the cut tile (B2, B4, B6) ended with the flag down. No plan that ended with the flag up had a request in its step. No step had the budget line over a whole view.

**The look's whole protection (section 2.6 point 2):**
- By stop 5's test it was not met: every b run had a notch below the fraction, with the look still protected whole.
- But at b1 and at every e pan, the sum less the look's share was 952,592 to 952,627, below 1,800,000. The sum was at or above the fraction only because of the look, and the area stayed cut at those views. Point 2 describes that for such a view.
- The look's share was 1,047,351 each time. The form's point 2 says about 900,000.

**The ending of the budget line:**
- Only the paused ending stood: 24 steps (a3 in nine opens, b1 in six, e1 to e3 in nine), each with 0 in flight and 4 or 5 waiting. The finished ending never stood.
- "Filling is paused" was true each time.
- "until the next pan or zoom" was not borne out every time. Of the 21 showings that were followed by a notch or pan, at 15 (a3 to b1, a3 to e1, e1 to e2, e2 to e3) that act loaded nothing and the line stood again. At the other 6 (b1 to b2) filling resumed.
- The base run shows nothing asked at those same steps, so this is not new with the repair. Read as "nothing more loads without a pan or zoom", the ending holds. Read as "the next pan or zoom resumes filling", it does not.

## Base and head side by side
Base mid chose 8:7; head mid chose 9:7 (the only cut tile in its view), so mid is not like for like. Edge and few chose 9:7 in both.

| Step | Base report (37b7383b1) | Seen at head (1966876bf) |
|---|---|---|
| open, a1, a2 | complete sentences; 10960, 11920, 17616 features | the same |
| a3 | budget line, paused; 1999950 to 1999960 held; 4 or 5 waiting; chosen CUT | budget line, paused; 1999943 to 1999978 held; 4 or 5 waiting; chosen CUT |
| b1 | nothing asked; budget line (mid finished ending; edge, few paused) | nothing asked; budget line, paused; sum at or above |
| b2 | nothing asked; budget line; CUT | chosen asked once (8:7 too where cut); 9:4 let go; whole, 1640 rows; "some areas were not loaded" |
| b3, b4, b5 | nothing asked; budget line; CUT | nothing asked; complete sentence; whole |
| b6 | nothing asked; budget line; white in edge and few, not in mid | complete sentence; whole; not white in any (34.1%) |
| c1 | nothing asked; budget line | skipped |
| c2 leave | complete sentence | skipped |
| c2 return | asked, whole; budget line stood in edge and few | skipped |
| c3 out, c3 in | nothing asked; budget line | skipped |
| d | complete sentence | skipped |
| e1, e2, e3 | nothing asked; budget line, paused | the same; sum at or above |
| f a1 to a3 | as a | as a |
| f b1 to b6 | nothing asked; budget line | as b |
| f pan back | void (b let nothing go) | 9:5 and 9:4 asked once each; 9:4 whole; complete sentence, 17616 |

## What the run does not show
- c1, c2, c3 and d at the head.
- C4 (rows staying drawn while a tile loads again): the driver reads at rest only.
- The band orders 7 and 9, a tile cut again, the finished ending, or a paused ending shown newly.
- A waiting tile of the view starting after the flag clears.
- Which tile lost a row, other than by the inference above.
- Where one plan ends and the next begins.
- Rest beyond the driver's quiet wait and the 10 s after the e pans.
- Cancel, failed loads, Colour by or a map resize.
- Another file, tile size or filter with text; a packaged build; macOS or Linux.
- Anything from the app's own output: h-10-app.log is 0 bytes.
- No speed is claimed.

**The four failure classes for this harness**
- **Interface:** real wheel and drag on the app. The file is opened through the dev `openPath` hook, and state is read through dev hooks and trace lines.
- **Results behind the claims:** the files listed below. There is no results file in the repository.
- **Operator-facing lines:** measured at this commit only.
- **Reaching the assertion:** the driver asserts nothing; the judgements are made by h-11-table.mjs over the log. All 84 steps ran and settled by quiet.

## Build
- Shell `npm run build`: rc=0, then `git status --porcelain` was empty.
- `timeout 5400 cargo build --no-default-features --locked --manifest-path src-tauri/Cargo.toml`: rc=0. The only crate compiled was spatial-ide-shell, so no C++ was compiled anew and there is no compiler line to print.

## The command line
From D:/wt/cutarea-build-1227/frontends/shell:
`TMP=D:/wt-data/cutarea-build-1227/h/tmp TEMP=D:/wt-data/cutarea-build-1227/h/tmp SPATIAL_IDE_AUDIT_LOG=D:/wt-data/cutarea-build-1227/h/audit/audit.log CARGO_TARGET_DIR=D:/wt-targets/cutarea-build-1227 CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 node D:/wt-data/cutarea-build-1227/t/t-03-drive.mjs D:/wt-data/cutarea-build-1227/h h-10 --valid=3`

The app's store was a fresh folder under h/tmp. The first start launched (`RUN|launched=true`). The window stayed: `RUN|window stayed to the end=true|app process ended before the stop=false`. No call answered that the page or browser had closed.

## Holds and exit codes
- m-01 (shell build), m-02 (cargo build), m-03 (app run): each shows `MACHINE_HOLD shared project=SpatialIDE`, "/c above floor" and "/d above floor" before and after, and `MACHINE_RELEASED project=SpatialIDE`. m-03 also shows the app free.
- h-02-npm-build.log, h-03-cargo.log, h-10-run.log: each rc=0.

## Opening and closing checks (h-01-before.log, h-20-after.log), the same both times
- HEAD 1966876bff4eadb3f5c9abea909d3c5218c93643, status empty.
- The file: 151812642 bytes, sha256 9ecd79242ac7d99e09f1989c8c124fd53dcd697689546ec6013949f806ca6043.
- The driver: 33374 bytes, sha256 1129aca8e1f2612216f99eda1e99c24b7d46d84289460d009cc34a92a642f86d.
- Floor script exit 0; no spatial-ide-shell.exe; nothing listening on 5180 or 9223.

## Processes
Stopped: none, as nothing matched that may be stopped. Four processes of my own chain held the name: bash.exe 59684, 40400, 61972 and powershell.exe 78660 (h-22-procs.log).

## Files (all in D:\wt-data\cutarea-build-1227\h\)
- h-10-run.log: 158332 bytes, sha256 43b9486e96a7fa12f1eec746e124736d952091d0f4a0cd267ae1c06d05486cd9
- h-12-tables.txt, the full tables and the stop comparisons: sha256 dbb26faa7180abcc41f448cee8dc73e36a8fc18062addc56c541fc3e5c54def0
- h-24-compact.txt: sha256 588a34b814ebcd84c51547224d82c87ceaf8040c07bb8fa2e3d28be6b710099e
- Scripts: h-01-checks.sh, h-11-table.mjs, h-21-procs.ps1, h-23-compact.mjs
- 84 pictures, h-10-NNN-*.png. I looked at one, h-10-038-edge-b6-in.png: features are drawn, where the base's edge b6 was white.
- Hold notes m-01-hold.txt to m-03-hold.txt

## Departures from the brief:
1. Before the brief's work I read C:/dev/spatial-ide/.claude/agents/tester.md, as my agent definition orders. The brief puts that tree off limits except for the fixture.
2. The closing process listing gives name and pid, but no command line, for the four processes of my own chain.

REPORT PATH: state/consults/gates/2026-12-27-an-area-cut-at-the-render-budget-the-app-with-the-repair-tester-report.md

No call was refused.

---

*Filed by the custodian as received from the tester's final message (20195 bytes, sha256 81aa16a2ae123c78e8054e0e7b94dc29fb813da99dec2c037bf42fe933282e10). The custodian compared it with the run's own files: the hashes of the log and the two tables, the count and values of the budget lines, the requests at the second notch, the waits after the small pans and the exit codes are as the report gives them.*
