THREE LEADS ON THE RELEASE BRANCH AT 514f9e11: run exit 0; cases printed 9 of 9; A: complete sentence with a row missing no, asked for again yes; B: B1 complete sentence with a row missing no and asked for again cannot say (no re-ask step), B1g complete sentence with a row missing yes and asked for again cannot say (no re-ask step); C: complete sentence with a row missing no in C1 and no in C4 (rows 2 and 3 ARE missing in both, but the line says over-budget); controls A3 (failed tile with no rows says partial-failure, is re-asked, and says complete with nothing missing after an empty answer), C2 (complete, nothing missing), C3 (rows 2,3 missing, line stays over-budget); sound tree yes; porcelain the two probe files alone yes; floors held yes

Model: I observe myself as Sonnet 5.5 (claude-sonnet-5-5); no override, no context handoff; no usage figures. Failure classes: the probes drive the product's own session, manager and resident set with a replaced renderer, kernel boundary and data plane (not the app); every claim points to the lines files below or the logs named; lines describe what was measured at 514f9e11; the probes assert only their setup steps, so "9 passed" means setup held, and I read outcomes from the lines.

## Table
| Case | Last settled status | Ids that should be resident and are not | What it shows |
|---|---|---|---|
| A1 | over-budget ("Showing 1 features — parts of this view are not drawn…"), no settled event | row 2 | After the stream failed, the line is over-budget, isFillComplete false. |
| A2 | over-budget, same words, no settled event | row 2 | Failed tile IS asked for again after the camera change (queries 1 -> 2); line stays over-budget. |
| A3 (control) | partial-failure ("…part of this view failed to load; pan or zoom to retry."), then complete after the re-asked stream is answered empty | row 2 (undelivered) | A failed tile with no rows says partial-failure honestly and is re-asked. |
| B1 | status line over-budget; last settled event is the older complete one carrying only row 1 | none | Shared row held; partial mark stays true after the terminal; line over-budget; no row missing. |
| C1 | over-budget, 2 features, no settled event | 2, 3 (both meet the shown view) | The camera change cleared the tile in view; line honest (over-budget), not complete. |
| C2 (control) | complete, 3 features | none | With disjoint rows the complete sentence is correct. |
| C3 | over-budget, 2 features | 2, 3 | As C1 with no further batch; line settles honestly. |
| C4 | over-budget before and after a small camera change | 2, 3 | Tile not asked for again (queries 2 -> 2, 0 streams); line stays over-budget. |
| B1g | complete: "Showing all features in view. 3 features loaded…" | 2 (box meets the shown view) | Owner A evicted when T's batch ran the budget path; T's terminal cleared the partial mark; complete sentence shows with row 2 missing. The only case where the complete sentence shows over a missing row. |

## Lines files
leads-lines.txt (in D:/wt-data/leads-v02-1222/tmp), 5375 bytes, sha256 651172c49b2de7c0573dee71be4b613300e70064c6a68bdacc402173d3a83981:
```
LEADS|A1|failed tile 4:4; it delivered one batch of row 1 (untrimmed) and then ProducerFailed engine.stream_failed
LEADS|A1|events emitted by the failing terminal call: 0
LEADS|A1|after the drain (every other tile completed): status line shows {"kind":"candidate-over-budget","residentFeatureCount":1,"viewportTotal":null} words="Showing 1 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."
LEADS|A1|after the drain (every other tile completed): last settled event none
LEADS|A1|tile resident=true isTileComplete=false
LEADS|A1|session.isFillComplete=false manager.trackedTileCount=120
LEADS|A1|resident ids [1]; row 2 (the one the stream never delivered) resident=false
LEADS|A1|END
LEADS|A2|before the camera change: status line shows {"kind":"candidate-over-budget","residentFeatureCount":1,"viewportTotal":null} words="Showing 1 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."
LEADS|A2|before the camera change: last settled event none
LEADS|A2|failed tile 4:4; covering tiles before and after are the same set (140 tiles)
LEADS|A2|the failed tile is asked for again: yes (queries for it 1 -> 2)
LEADS|A2|streams started by the plan: 1; tile queries outstanding: 1
LEADS|A2|event after the camera change: {"kind":"candidate-over-budget","residentFeatureCount":1,"viewportTotal":null} words="Showing 1 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."
LEADS|A2|after the camera change: status line shows {"kind":"candidate-over-budget","residentFeatureCount":1,"viewportTotal":null} words="Showing 1 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."
LEADS|A2|after the camera change: last settled event none
LEADS|A2|isTileComplete(4:4)=false session.isFillComplete=false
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
LEADS|B1|protected tile 7:43 (stream sh_t141); row 1 is owned by the first look, which the far view does not protect
LEADS|B1|before any batch of the tile: tile 7:43 resident=false complete=false partial-mark=false; first look resident=true; resident ids [1]; vertices 4
LEADS|B1|after the tile's batch of row 1 (held by the first look, so suppressed, costs nothing): tile 7:43 resident=true complete=true partial-mark=false; first look resident=false; resident ids [1]; vertices 4
LEADS|B1|after the tile's second batch, row 2 (new; 4 + 4 > 7, so the budget path runs): tile 7:43 resident=true complete=false partial-mark=true; first look resident=false; resident ids [1]; vertices 4
LEADS|B1|after the tile's Completed terminal (nothing trimmed): tile 7:43 resident=true complete=false partial-mark=true; first look resident=false; resident ids [1]; vertices 4
LEADS|B1|event since the far camera change: {"kind":"candidate-over-budget","residentFeatureCount":1,"viewportTotal":null} words="Showing 1 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."
LEADS|B1|after every tile of the far plan completed: status line shows {"kind":"candidate-over-budget","residentFeatureCount":1,"viewportTotal":null} words="Showing 1 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."
LEADS|B1|after every tile of the far plan completed: last settled event {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"complete"} words="Showing all features in view. 1 features loaded, including any outside the view."
LEADS|B1|session.isFillComplete=false; resident ids [1]; row 1 (the shared row) resident=true
LEADS|B1|END
```
leadc-lines.txt, 9947 bytes, sha256 70f582b53d4b24295db929d6e3d287e6dffaf305169de4e1da0b586918d4a825:
```
LEADS|C1|A=7:7 T=7:8; the first look's row 1 is resident and owned by the first look
LEADS|C1|step 0, A and T in flight, nothing delivered: in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C1|step 1, A delivered row 2: in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1,2]; T 7:8 resident=false isTileComplete=false
LEADS|C1|step 1b, T's first batch rows 2,3 (untrimmed): in flight [7:7,7:8] manager.trackedTileCount=1; resident ids [1,2]; T 7:8 resident=true isTileComplete=false
LEADS|C1|step 2, camera change: cancel calls for handles [sh_t64,sh_t63] (A's handle is sh_t63, T's is sh_t64); shown view covers [7:8]
LEADS|C1|step 2, after the camera change (A cancelled and cleared by onTileSuperseded): in flight [7:8,7:8] manager.trackedTileCount=1; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C1|step 3, T's next batch, row 4: in flight [7:8,7:8] manager.trackedTileCount=1; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C1|step 4, T's Completed terminal (nothing trimmed): in flight [7:8] manager.trackedTileCount=1; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C1|after the end: status line shows {"kind":"candidate-over-budget","residentFeatureCount":2,"viewportTotal":null} words="Showing 2 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."
LEADS|C1|after the end: last settled event none
LEADS|C1|session.isFillComplete=false; resident ids [1]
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
LEADS|C3|step 1b, T's first batch rows 2,3 (untrimmed): in flight [7:7,7:8] manager.trackedTileCount=1; resident ids [1,2]; T 7:8 resident=true isTileComplete=false
LEADS|C3|step 2, camera change: cancel calls for handles [sh_t64,sh_t63] (A's handle is sh_t63, T's is sh_t64); shown view covers [7:8]
LEADS|C3|step 2, after the camera change (A cancelled and cleared by onTileSuperseded): in flight [7:8,7:8] manager.trackedTileCount=1; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C3|step 3, T sends no further batch
LEADS|C3|step 4, T's Completed terminal (nothing trimmed): in flight [7:8] manager.trackedTileCount=1; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C3|after the end: status line shows {"kind":"candidate-over-budget","residentFeatureCount":2,"viewportTotal":null} words="Showing 2 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."
LEADS|C3|after the end: last settled event none
LEADS|C3|session.isFillComplete=false; resident ids [1]
LEADS|C3|ids T delivered in its first batch that are not resident: [2,3]
LEADS|C3|missing row 2: its box meets the shown view true
LEADS|C3|missing row 3: its box meets the shown view true
LEADS|C3|END
LEADS|C4|A=7:7 T=7:8; the first look's row 1 is resident and owned by the first look
LEADS|C4|step 0, A and T in flight, nothing delivered: in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C4|step 1, A delivered row 2: in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1,2]; T 7:8 resident=false isTileComplete=false
LEADS|C4|step 1b, T's first batch rows 2,3 (untrimmed): in flight [7:7,7:8] manager.trackedTileCount=1; resident ids [1,2]; T 7:8 resident=true isTileComplete=false
LEADS|C4|step 2, camera change: cancel calls for handles [sh_t64,sh_t63] (A's handle is sh_t63, T's is sh_t64); shown view covers [7:8]
LEADS|C4|step 2, after the camera change (A cancelled and cleared by onTileSuperseded): in flight [7:8,7:8] manager.trackedTileCount=1; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C4|step 3, T's next batch, row 4: in flight [7:8,7:8] manager.trackedTileCount=1; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C4|step 4, T's Completed terminal (nothing trimmed): in flight [7:8] manager.trackedTileCount=1; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C4|after the end: status line shows {"kind":"candidate-over-budget","residentFeatureCount":2,"viewportTotal":null} words="Showing 2 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."
LEADS|C4|after the end: last settled event none
LEADS|C4|session.isFillComplete=false; resident ids [1]
LEADS|C4|ids T delivered in its first batch that are not resident: [2,3]
LEADS|C4|missing row 2: its box meets the shown view true
LEADS|C4|missing row 3: its box meets the shown view true
LEADS|C4|the small camera change keeps the covering tiles [7:8]
LEADS|C4|T is asked for again: no (queries for it 2 -> 2); streams started by the plan: 0
LEADS|C4|after the small change: status line shows {"kind":"candidate-over-budget","residentFeatureCount":2,"viewportTotal":null} words="Showing 2 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."
LEADS|C4|after the small change: last settled event none
LEADS|C4|T isTileComplete=false; session.isFillComplete=false; resident ids [1]
LEADS|C4|missing row 2: its box meets the shown view true
LEADS|C4|missing row 3: its box meets the shown view true
LEADS|C4|END
LEADS|B1g|A=7:7 T=7:8; row 2 lies across their edge; the first look's row 1 lies at (0..1, 0..1) and owns nothing of the shared row
LEADS|B1g|after A delivered the shared row and completed: T 7:8 resident=false complete=false partial-mark=false; A 7:7 resident=true; first look resident=true; resident ids [1,2]; vertices 8
LEADS|B1g|camera change: shown view covers [7:8]; cancel calls []; T still in flight 7:8
LEADS|B1g|after the camera change: T 7:8 resident=false complete=false partial-mark=false; A 7:7 resident=true; first look resident=true; resident ids [1,2]; vertices 8
LEADS|B1g|after T's batch of the shared row (held by A, suppressed): T 7:8 resident=true complete=true partial-mark=false; A 7:7 resident=true; first look resident=true; resident ids [1,2]; vertices 8
LEADS|B1g|after T's batch of two new rows (4 + 4 + 8 > 15, so the budget path runs): T 7:8 resident=true complete=false partial-mark=true; A 7:7 resident=false; first look resident=true; resident ids [1,3,4]; vertices 12
LEADS|B1g|after T's Completed terminal (nothing trimmed): T 7:8 resident=true complete=true partial-mark=false; A 7:7 resident=false; first look resident=true; resident ids [1,3,4]; vertices 12
LEADS|B1g|event from T's terminal: {"kind":"candidate-within-budget","residentFeatureCount":3,"settled":"complete"} words="Showing all features in view. 3 features loaded, including any outside the view."
LEADS|B1g|after the end: status line shows {"kind":"candidate-within-budget","residentFeatureCount":3,"settled":"complete"} words="Showing all features in view. 3 features loaded, including any outside the view."
LEADS|B1g|after the end: last settled event {"kind":"candidate-within-budget","residentFeatureCount":3,"settled":"complete"} words="Showing all features in view. 3 features loaded, including any outside the view."
LEADS|B1g|session.isFillComplete=true; resident ids [1,3,4]; the shared row 2 resident=false
LEADS|B1g|missing row 2: its box meets the shown view true; its box {"xmin":0.4625,"xmax":0.5375,"ymin":0.4125,"ymax":0.4375}; the shown view {"xmin":0.5025,"ymin":0.39249999999999996,"xmax":0.6225,"ymax":0.48250000000000004}
LEADS|B1g|END
```

## Reading of step 7 (a reading of the branch's own files, not a measurement; by symbol)
1. canvas/tileResidentSet.ts: TileResidentSet.markTileComplete clears a tile's partial flag in place, with no check of what the tile holds. TileResidentSet.evictTile drops a tile's batches and cascades to tiles whose rows they suppressed; its doc says a protected tile is marked partial. Both places B1g depends on are present.
2. residency/candidateArmSession.ts, the tile manager's onTerminal path: it calls markTileComplete when the terminal is Completed and the generation's untrimmed flag is true. B1g's lines show that state (partial true after the budget-path batch, then complete after the terminal).
3. onTileSuperseded calls clearTile for an ordinary supersede and markTilePartial only for tiles in budgetCancelledTileKeys. This matches C1, where the tile in view goes from resident to not resident after A's cancel.
4. isFillComplete reads hasPlanned, overBudget, trackedTileCount, coveringTruncated, failedCoveringTerminals and each covering tile's completeness, which would explain A1/A2 staying over-budget. I did not read handleViewportChange in full, and I did not trace why C1/C4 stay over-budget while B1g settles complete.

## What the run does not show
One process with a small cap and a replaced renderer, kernel boundary and data plane; not the app. Each case ran once. A1, A2, B1, C1 and C4 not showing the dangerous sentence does not show it cannot happen. "Asked for again" has no step in the B probes.

## Heavy commands (all in a shared hold; hold lines in D:/wt-data/leads-v02-1222/logs/m-NN-hold.txt: one MACHINE_HOLD shared project=SpatialIDE cores 0-15 affinity FFFF and one MACHINE_RELEASED each; no wait ran out; no exit 96-99)
- 01 npm ci renderer/bundle-viewer: rc=0 (t-01-npmci-bv.log), finished by 14:35:59Z.
- 02 npm ci frontends/shell: rc=0 (t-02-npmci-shell.log).
- 03 npm run build frontends/shell: rc=0 (t-03-build.log, ends "built in 9.17s").
- 04 probe run (vitest, the two files): rc=0 (t-04-probes.log). Test Files 2 passed (2), Tests 9 passed (9), Duration 15.48s.
- 05 tile tests: rc=0 (t-05-tiletests.log). Last lines: Test Files 2 passed (2); Tests 73 passed (73); Start at 15:38:45 (local time); Duration 3.08s (environment 64%, import 18%, transform 13%, tests 5%).
- Step 1: 2026-12-22T14:35:33Z; HEAD 514f9e11f640ec9a53b3dcfa6528020263ee4bed; porcelain empty; both floors above.
- Step 6: 14:38:54Z; HEAD unchanged; porcelain shows only the two untracked probe files (candidateArmSession.leadC.probe.test.tsx, candidateArmSession.leadsAB.probe.test.tsx under frontends/shell/src/residency); hashes 98a3ba0b873a8b63517dfb71e79f6dcc2b0eb65b5f62118f8f5d1c504a7c8ca4 and 3cb6669b9fd1459989eceb6cac0e1223b6d53c4500f9beffdda2468f105c67f9, equal to the brief's. Floors above before each heavy step (checked before steps 2, 3, 4 and after the build; not repeated before step 5, checked at step 6).

## Choices I made
- First copy glob matched only the leadsAB file; I copied leadC separately, unchanged, and hashed both after the build and before the run.
- Counted "cases printed" from the 9 case labels in the two lines files.
- Answered "complete sentence with a row missing" from the last status line's words beside the missing-ids lines.
- Reported B "asked for again" as cannot say (no re-ask step in B1 or B1g).
- Step 7 is from grep hits and two short source reads, not a full read.
- An earlier interim hand-back of mine was a progress note by mistake; this is the full report. Nothing was run or changed since.

REPORT PATH: state/consults/2026-12-22-the-three-leads-beside-row-34-one-run-on-the-release-branch-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the report is whole as it arrived, its lines without the two-space indent the message frame adds, and its two fenced line blocks are put in from the two lines files on disk, whose sizes and sha256 equal those the report gives (22270 bytes, sha256 c52856fba47b230d793f4f68c6330be252af68489116bbfc049dd55b14bf6a9a). The two probe files are those filed beside the run on main, unchanged. I compared the lines of the two runs by script. Lead B shows on the release branch in case B1g, as on main. The cases of A and C do not reach their question there: that branch counts a row the set already holds against the budget, which main has stopped doing since C-3's fix, so at the probe's low caps the shared row alone goes over it. So their other sentence is no evidence that the branch is free of A or C. The table's cell for B1 says that no row is missing: in that case the shared row stays resident and row 2 is not. The tester had handed back once before, by mistake, with one interim line.
