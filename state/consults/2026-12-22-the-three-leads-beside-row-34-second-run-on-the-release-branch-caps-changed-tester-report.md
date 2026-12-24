THE THREE LEADS ON THE RELEASE BRANCH AT 514f9e11, SECOND RUN, CAPS 11 AND 19: run exit 0; cases printed 7 of 7; A: complete sentence with a row missing yes in A2, asked for again no; C: complete sentence with a row missing yes in C1 and yes in C4, asked for again in C4 no; controls A3 (tile that failed with no rows says partial-failure, is asked for again, then complete after an empty answer with nothing missing), C2 (complete, nothing missing, rows disjoint), C3 (rows 2 and 3 missing, line says partial "some areas were not loaded", honest); over-budget words in any case none; porcelain the two probe files alone yes; floors held yes

Model: Sonnet 5.5 (claude-sonnet-5-5); no override, no context handoff. Failure classes: the probes drive the product's own session, manager and resident set with a replaced renderer, kernel boundary and data plane (not the app); outcomes read from the lines, only setup steps assert.

## Changed lines
Old files saved as D:/wt-data/leads-v02-1222/logs/leadsAB-cap7.txt and leadC-cap15.txt. Diffs old vs new, one line each:
- leadsAB line 67: `return { ...actual, MAX_RESIDENT_VERTICES: 7 };` -> `return { ...actual, MAX_RESIDENT_VERTICES: 11 };`
- leadC line 70: `return { ...actual, MAX_RESIDENT_VERTICES: 15 };` -> `return { ...actual, MAX_RESIDENT_VERTICES: 19 };`
New files: leadsAB probe 22678 bytes, sha256 de580e5dde1ec42bb24696541d9b722672781ff58df87fbf3c522736a0960fb2; leadC probe 26887 bytes, sha256 fdd78e34b0c991d11c14b74dcba90bac267c22c4418f91a827ed59fd2ebfe851. Comments still saying 7 and 15 untouched.

## Table
| Case | Last status words | Ids that should be resident and are not | Box meets shown view | Asked for again | Shows |
|---|---|---|---|---|---|
| A1 | "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." (partial-failure) | row 2 (never delivered) | not measured | not measured | Tile that failed after one batch reads isTileComplete=true, yet the line says partial-failure. |
| A2 | "Showing all features in view. 1 features loaded, including any outside the view." | row 2 | not measured | no (queries 1 -> 1, 0 streams) | After the camera change the complete sentence shows over the failed tile, now isTileComplete=true, isFillComplete=true. |
| A3 (control) | partial-failure, then complete after the re-asked stream is answered empty | row 2 (no batch) | not measured | yes (1 -> 2) | Failed tile with no batch is re-asked; line honest. |
| C1 | "Showing all features in view. 2 features loaded, including any outside the view." | 2 and 3 | yes, both | not measured | Camera change cleared T (row 4 then arrived); complete sentence shows with rows 2 and 3 missing. |
| C2 (control) | complete, 3 features | none | n/a | n/a | Disjoint rows: complete sentence correct. |
| C3 | "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." (partial) | 2 and 3 | yes, both | n/a | With no further batch from T the line settles honestly as partial. |
| C4 | complete, 2 features, before and after the small camera change | 2 and 3 | yes, both (before and after) | no (1 -> 1, 0 streams) | As C1; T not asked for again after a small change. |

## New lines files
leads-lines.txt (D:/wt-data/leads-v02-1222/tmp2), 4069 bytes, sha256 0d2b06fbe9f1cf87e42ce5c79b0defa7b6cf222d03bf57e4395f5060ed846699:
```
LEADS|A1|failed tile 4:4; it delivered one batch of row 1 (untrimmed) and then ProducerFailed engine.stream_failed
LEADS|A1|events emitted by the failing terminal call: 0
LEADS|A1|after the drain (every other tile completed): status line shows {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial-failure"} words="Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
LEADS|A1|after the drain (every other tile completed): last settled event {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial-failure"} words="Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
LEADS|A1|tile resident=true isTileComplete=true
LEADS|A1|session.isFillComplete=false manager.trackedTileCount=0
LEADS|A1|resident ids [1]; row 2 (the one the stream never delivered) resident=false
LEADS|A1|END
LEADS|A2|before the camera change: status line shows {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial-failure"} words="Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
LEADS|A2|before the camera change: last settled event {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial-failure"} words="Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
LEADS|A2|failed tile 4:4; covering tiles before and after are the same set (140 tiles)
LEADS|A2|the failed tile is asked for again: no (queries for it 1 -> 1)
LEADS|A2|streams started by the plan: 0; tile queries outstanding: 0
LEADS|A2|event after the camera change: {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"complete"} words="Showing all features in view. 1 features loaded, including any outside the view."
LEADS|A2|after the camera change: status line shows {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"complete"} words="Showing all features in view. 1 features loaded, including any outside the view."
LEADS|A2|after the camera change: last settled event {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"complete"} words="Showing all features in view. 1 features loaded, including any outside the view."
LEADS|A2|isTileComplete(4:4)=true session.isFillComplete=true
LEADS|A2|resident ids [1]; row 2 (undelivered) among them: no
LEADS|A2|END
LEADS|A3|failed tile 4:4; it delivered no batch; tile resident=false
LEADS|A3|before the camera change: status line shows {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial-failure"} words="Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
LEADS|A3|before the camera change: last settled event {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial-failure"} words="Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
LEADS|A3|covering tiles before and after are the same set (140 tiles)
LEADS|A3|the failed tile is asked for again: yes (queries for it 1 -> 2)
LEADS|A3|streams started by the plan: 1; tile queries outstanding: 1
LEADS|A3|after the camera change: status line shows {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial-failure"} words="Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
LEADS|A3|after the camera change: last settled event {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial-failure"} words="Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
LEADS|A3|isTileComplete(4:4)=false session.isFillComplete=false
LEADS|A3|resident ids [1]; row 2 (undelivered) among them: no
LEADS|A3|event after the re-asked stream is answered empty by the harness: {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"complete"} words="Showing all features in view. 1 features loaded, including any outside the view."
LEADS|A3|END
```
leadc-lines.txt (same folder), 9109 bytes, sha256 270c3287b1c748723d54dd90f7d90a2dae3d26f260bdf9b9334522f1ba930859:
```
LEADS|C1|A=7:7 T=7:8; the first look's row 1 is resident and owned by the first look
LEADS|C1|step 0, A and T in flight, nothing delivered: in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C1|step 1, A delivered row 2: in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1,2]; T 7:8 resident=false isTileComplete=false
LEADS|C1|step 1b, T's first batch rows 2,3 (untrimmed): in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1,2,3]; T 7:8 resident=true isTileComplete=true
LEADS|C1|step 2, camera change: cancel calls for handles [sh_t63] (A's handle is sh_t63, T's is sh_t64); shown view covers [7:8]
LEADS|C1|step 2, after the camera change (A cancelled and cleared by onTileSuperseded): in flight [7:8] manager.trackedTileCount=1; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C1|step 3, T's next batch, row 4: in flight [7:8] manager.trackedTileCount=1; resident ids [1,4]; T 7:8 resident=true isTileComplete=true
LEADS|C1|step 4, T's Completed terminal (nothing trimmed): in flight [] manager.trackedTileCount=0; resident ids [1,4]; T 7:8 resident=true isTileComplete=true
LEADS|C1|event from T's terminal: {"kind":"candidate-within-budget","residentFeatureCount":2,"settled":"complete"} words="Showing all features in view. 2 features loaded, including any outside the view."
LEADS|C1|after the end: status line shows {"kind":"candidate-within-budget","residentFeatureCount":2,"settled":"complete"} words="Showing all features in view. 2 features loaded, including any outside the view."
LEADS|C1|after the end: last settled event {"kind":"candidate-within-budget","residentFeatureCount":2,"settled":"complete"} words="Showing all features in view. 2 features loaded, including any outside the view."
LEADS|C1|session.isFillComplete=true; resident ids [1,4]
LEADS|C1|ids T delivered in its first batch that are not resident: [2,3]
LEADS|C1|missing row 2: its box meets the shown view true
LEADS|C1|missing row 3: its box meets the shown view true
LEADS|C1|END
LEADS|C2|A=7:7 T=7:8; the first look's row 1 is resident and owned by the first look
LEADS|C2|step 0, A and T in flight, nothing delivered: in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C2|step 1, A delivered row 5: in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1,5]; T 7:8 resident=false isTileComplete=false
LEADS|C2|step 1b, T's first batch rows 3 (untrimmed): in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1,3,5]; T 7:8 resident=true isTileComplete=true
LEADS|C2|step 2, camera change: cancel calls for handles [sh_t63] (A's handle is sh_t63, T's is sh_t64); shown view covers [7:8]
LEADS|C2|step 2, after the camera change (A cancelled and cleared by onTileSuperseded): in flight [7:8] manager.trackedTileCount=1; resident ids [1,3]; T 7:8 resident=true isTileComplete=true
LEADS|C2|step 3, T's next batch, row 4: in flight [7:8] manager.trackedTileCount=1; resident ids [1,3,4]; T 7:8 resident=true isTileComplete=true
LEADS|C2|step 4, T's Completed terminal (nothing trimmed): in flight [] manager.trackedTileCount=0; resident ids [1,3,4]; T 7:8 resident=true isTileComplete=true
LEADS|C2|event from T's terminal: {"kind":"candidate-within-budget","residentFeatureCount":3,"settled":"complete"} words="Showing all features in view. 3 features loaded, including any outside the view."
LEADS|C2|after the end: status line shows {"kind":"candidate-within-budget","residentFeatureCount":3,"settled":"complete"} words="Showing all features in view. 3 features loaded, including any outside the view."
LEADS|C2|after the end: last settled event {"kind":"candidate-within-budget","residentFeatureCount":3,"settled":"complete"} words="Showing all features in view. 3 features loaded, including any outside the view."
LEADS|C2|session.isFillComplete=true; resident ids [1,3,4]
LEADS|C2|ids T delivered in its first batch that are not resident: []
LEADS|C2|END
LEADS|C3|A=7:7 T=7:8; the first look's row 1 is resident and owned by the first look
LEADS|C3|step 0, A and T in flight, nothing delivered: in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C3|step 1, A delivered row 2: in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1,2]; T 7:8 resident=false isTileComplete=false
LEADS|C3|step 1b, T's first batch rows 2,3 (untrimmed): in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1,2,3]; T 7:8 resident=true isTileComplete=true
LEADS|C3|step 2, camera change: cancel calls for handles [sh_t63] (A's handle is sh_t63, T's is sh_t64); shown view covers [7:8]
LEADS|C3|step 2, after the camera change (A cancelled and cleared by onTileSuperseded): in flight [7:8] manager.trackedTileCount=1; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C3|step 3, T sends no further batch
LEADS|C3|step 4, T's Completed terminal (nothing trimmed): in flight [] manager.trackedTileCount=0; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C3|event from T's terminal: {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial"} words="Filling has finished for this view — some areas were not loaded; pan or zoom to load them."
LEADS|C3|after the end: status line shows {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial"} words="Filling has finished for this view — some areas were not loaded; pan or zoom to load them."
LEADS|C3|after the end: last settled event {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial"} words="Filling has finished for this view — some areas were not loaded; pan or zoom to load them."
LEADS|C3|session.isFillComplete=false; resident ids [1]
LEADS|C3|ids T delivered in its first batch that are not resident: [2,3]
LEADS|C3|missing row 2: its box meets the shown view true
LEADS|C3|missing row 3: its box meets the shown view true
LEADS|C3|END
LEADS|C4|A=7:7 T=7:8; the first look's row 1 is resident and owned by the first look
LEADS|C4|step 0, A and T in flight, nothing delivered: in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C4|step 1, A delivered row 2: in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1,2]; T 7:8 resident=false isTileComplete=false
LEADS|C4|step 1b, T's first batch rows 2,3 (untrimmed): in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1,2,3]; T 7:8 resident=true isTileComplete=true
LEADS|C4|step 2, camera change: cancel calls for handles [sh_t63] (A's handle is sh_t63, T's is sh_t64); shown view covers [7:8]
LEADS|C4|step 2, after the camera change (A cancelled and cleared by onTileSuperseded): in flight [7:8] manager.trackedTileCount=1; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C4|step 3, T's next batch, row 4: in flight [7:8] manager.trackedTileCount=1; resident ids [1,4]; T 7:8 resident=true isTileComplete=true
LEADS|C4|step 4, T's Completed terminal (nothing trimmed): in flight [] manager.trackedTileCount=0; resident ids [1,4]; T 7:8 resident=true isTileComplete=true
LEADS|C4|event from T's terminal: {"kind":"candidate-within-budget","residentFeatureCount":2,"settled":"complete"} words="Showing all features in view. 2 features loaded, including any outside the view."
LEADS|C4|after the end: status line shows {"kind":"candidate-within-budget","residentFeatureCount":2,"settled":"complete"} words="Showing all features in view. 2 features loaded, including any outside the view."
LEADS|C4|after the end: last settled event {"kind":"candidate-within-budget","residentFeatureCount":2,"settled":"complete"} words="Showing all features in view. 2 features loaded, including any outside the view."
LEADS|C4|session.isFillComplete=true; resident ids [1,4]
LEADS|C4|ids T delivered in its first batch that are not resident: [2,3]
LEADS|C4|missing row 2: its box meets the shown view true
LEADS|C4|missing row 3: its box meets the shown view true
LEADS|C4|the small camera change keeps the covering tiles [7:8]
LEADS|C4|T is asked for again: no (queries for it 1 -> 1); streams started by the plan: 0
LEADS|C4|event after the small change: {"kind":"candidate-within-budget","residentFeatureCount":2,"settled":"complete"} words="Showing all features in view. 2 features loaded, including any outside the view."
LEADS|C4|after the small change: status line shows {"kind":"candidate-within-budget","residentFeatureCount":2,"settled":"complete"} words="Showing all features in view. 2 features loaded, including any outside the view."
LEADS|C4|after the small change: last settled event {"kind":"candidate-within-budget","residentFeatureCount":2,"settled":"complete"} words="Showing all features in view. 2 features loaded, including any outside the view."
LEADS|C4|T isTileComplete=true; session.isFillComplete=true; resident ids [1,4]
LEADS|C4|missing row 2: its box meets the shown view true
LEADS|C4|missing row 3: its box meets the shown view true
LEADS|C4|END
```

## Run, steps 2 and 4
Hold lines in D:/wt-data/leads-v02-1222/logs/m-06-hold.txt: one MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF and one MACHINE_RELEASED; wait did not run out; no exit 96-99. TMP and TEMP were D:/wt-data/leads-v02-1222/tmp2; log t-06-caps.log. rc=0; "Test Files 2 passed (2)", "Tests 7 passed | 2 skipped (9)", "Duration 9.03s"; B1 and B1g skipped.
- Step 2: 14:43:27Z, HEAD 514f9e11f640ec9a53b3dcfa6528020263ee4bed, porcelain the two untracked probe files only, both floors above.
- Step 4: 14:44:00Z, HEAD unchanged, porcelain the same two files only, both floors above. Files left as edited.

## What the run does not show
One process with a small cap and a replaced renderer, kernel boundary and data plane; not the app; each case once. Caps 11 and 19 only: it does not show whether the complete sentence appears at the original caps 7 and 15 (first run: over-budget there), so the cap change, not the leads, may have moved the outcome. A1/A2 do not show why the failed tile reads isTileComplete=true (not traced). "Box meets shown view" exists only in the C cases. B1 and B1g were skipped and not re-run at the new caps.

REPORT PATH: state/consults/2026-12-22-the-three-leads-beside-row-34-second-run-on-the-release-branch-caps-changed-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the report is whole as it arrived, its lines without the two-space indent the message frame adds, and its two fenced line blocks are put in from the two lines files on disk, whose sizes and sha256 equal those the report gives (17982 bytes, sha256 ce19474cde7081255241492dad31fcadac9ffa071f8f47646bee087edd647504). The advisor allowed this second run by message on this day, with no ruling file: the two caps changed and nothing else, once, nothing changed on the branch. I compared the two probe files with their old copies by diff: one line differs in each, the two the report gives. The first run on this branch is `state/consults/2026-12-22-the-three-leads-beside-row-34-one-run-on-the-release-branch-tester-report.md`. I compared the printed lines by script with those of the run on main at the caps 7 and 15: every line of the cases A1, A2 and A3, and every line of the cases C1 to C4, is the same, byte for byte. So the two higher caps give the release branch the room that main has at the lower ones, where the shared row is counted once, and leads A and C then show there as they show on main. A cap this low is the probe's own; the product's is far higher, and the fault does not need the cap to be reached: no case printed the over-budget words. As on main, this is a probe in one process and not a run of the app.
