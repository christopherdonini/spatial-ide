AN AREA CUT AT THE RENDER BUDGET, PROBE at bb7f2c6e7 with the change: 59 of 61 cases green; red: failedTile F7, failedTile K4; as the form predicts yes

**Base, before any change** (one hold, `npx vitest run`, verbose reporter): 61 of 61 green, rc 0.
- firstLookPlace 10/10, failedTile 18/18, viewShown 22/22, realIngest 1/1, lostRows 10/10.

**The change** (section 2.1, code alone):
- `canvas/limits.ts`: `HEADROOM_REFETCH_FRACTION` moved in after `MAX_RESIDENT_VERTICES`, its comment byte for byte, now exported.
- `residency/candidateArmSession.ts`: the declaration and comment removed; the name added to the `../canvas/limits` import.
- `canvas/WorkingCanvas.tsx`: `protectedVertices` after `anyPartialInView`; the new end of `applyTileViewportContext`.
- `diagnostics/renderTrace.ts`: `traceViewBudget` after `traceTileIngest`, a `tile-view-budget` debug line with fields `protectedSum`, `lookVertices`, `totalResidentVertices`, `fits` (the field names are mine).

**Alterations needed to compile:** none to the form's code. The canvas also needs two imports that section 2.1 does not spell out (`HEADROOM_REFETCH_FRACTION` and `traceViewBudget`).

**tsc** (`npx tsc --noEmit`): rc 0.

**Probe, run once:** rc 1; 1 test file failed, 4 passed; 2 failed, 59 passed.

"Predicted" is the form's section 4.3, or your brief's "green everywhere but two" where 4.3 does not name the case (marked *). No case differs from it.

| File | Case | Result | Predicted |
|---|---|---|---|
| firstLookPlace | S1 | green | green |
| firstLookPlace | S2 | green | green |
| firstLookPlace | S3 | green | green |
| firstLookPlace | S4 | green | green |
| firstLookPlace | S5 | green | green |
| firstLookPlace | S6 | green | green |
| firstLookPlace | S7 | green | green |
| firstLookPlace | S8 | green | green |
| firstLookPlace | S9 | green | green |
| firstLookPlace | S10 | green | green |
| failedTile | F1 | green | green |
| failedTile | F2 | green | green |
| failedTile | F3 | green | green |
| failedTile | F4 | green | green |
| failedTile | F5 | green | green |
| failedTile | F6 | green | green |
| failedTile | F7 | **red** | red |
| failedTile | F8 | green | green |
| failedTile | F9 | green | green |
| failedTile | F10 | green | green |
| failedTile | F11 | green | green |
| failedTile | F12 | green | green |
| failedTile | F13 | green | green |
| failedTile | K1 | green | green |
| failedTile | K2 | green | green |
| failedTile | K3 | green | green |
| failedTile | K4 | **red** | red |
| failedTile | K5 | green | green |
| viewShown | V1 | green | green* |
| viewShown | V2 | green | green* |
| viewShown | V3 | green | green* |
| viewShown | V4 | green | green* |
| viewShown | V5 | green | green* |
| viewShown | V6 | green | green* |
| viewShown | V7 | green | green* |
| viewShown | V8 | green | green* |
| viewShown | V9 | green | green* |
| viewShown | V10 | green | green* |
| viewShown | V11 | green | green (less certain) |
| viewShown | V12 | green | green* |
| viewShown | V13 | green | green* |
| viewShown | V14 | green | green* |
| viewShown | V15 | green | green* |
| viewShown | V16 | green | green* |
| viewShown | V17 | green | green* |
| viewShown | V18 | green | green (less certain) |
| viewShown | V19 | green | green* |
| viewShown | V20a | green | green* |
| viewShown | V20b | green | green |
| viewShown | L7 | green | green* |
| realIngest | C-3 fix | green | green |
| lostRows | B1 | green | green |
| lostRows | B2 | green | green |
| lostRows | C1 | green | green |
| lostRows | C2 | green | green |
| lostRows | C3 | green | green |
| lostRows | C4 | green | green |
| lostRows | a finished tile | green | green |
| lostRows | the pan back | green | green |
| lostRows | another cause | green | green |
| lostRows | the walk | green | green |

**Red 1:** `failed tile, F7: a tile the budget had cut, whose next stream fails, shows the over-budget sentence`
- The case's own claim, its last assertion (line 432 of the failed-tile file), not a set-up line. Line text, byte-copied: `expect(rig.words(), "the over-budget sentence with its settled ending").toMatch(OVER_BUDGET_SETTLED);`
- Expected a match of `OVER_BUDGET_SETTLED` ("Showing N features ... the render budget is full; pan or zoom to see other areas.", shortened here). Received, byte-copied: "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
- By reading: the plan of `showExactly(scene.s)` now gets true from `applyTileViewportContext` although T is cut and in view, because `protectedSum` is under the fraction, so the flag set through `setOverBudget` comes down. After `failAgain`, the failed-load answer (`tilesEndedShort`) is therefore what the status shows.

**Red 2:** `stopped tile, K4: a tile the budget had cut keeps its line through a Cancel`
- The case's own claim, its last assertion (line 635), not a set-up line. Line text, byte-copied: `expect(overBudgetEvents(rig.events.slice(atPress)).length, "an over-budget event after the move").toBeGreaterThan(0);`
- Expected greater than 0; received 0.
- By reading: the plan of `smallMove` after `press` finds T still cut and in view, but `protectedSum` is under the fraction, so `fits` is true. No `candidate-over-budget` event is sent after the press.

**For the form**
- The probe does not check the new assertions section 4.2 gives F7 and K4 ("T asked for once more; complete when it ends" for K4). The old cases stop at or before that point.
- Green for V11 and V18 does not show whether an extra ask happened; I added no instrument to see it.
- Section 4.3's table names only V11, V18 and V20b of the viewShown file.
- The moved comment, untouched as ordered, still says `TileResidencyAccessor`, "below", and "its one call site", which is wrong in `limits.ts`. Section 2.2 names "Named and declared here" and "its one call site", not the "below".

**Difference:** `D:\wt-data\cutarea-probe-1226\w\probe.diff`, 7024 bytes, sha256 27147a3ddb308e5e099d46100c7face0d51f48a5255ef95e40e47ccb96e62d03. Added plus removed: `WorkingCanvas.tsx` 25 (24+1), `limits.ts` 11 (11+0), `renderTrace.ts` 4 (4+0), `candidateArmSession.ts` 13 (1+12); 53 in all.

**State:** HEAD is still bb7f2c6e788e2e3c5b845b43b6862849559c9333, no commit. Porcelain shows the four files above modified and nothing else.

**Floor:** `/c above floor` and `/d above floor` at the start and inside both holds. Both holds were released.

**Logs** in `D:\wt-data\cutarea-probe-1226\w`: `w-01-base.log`, `w-02-apply.cjs`, `w-03-tsc.log` (run outside a hold), `w-04-probe.log`, `m-01-hold.txt`, `m-02-hold.txt`; the largest is under 4 MB. My first print of the base log was too long for the tool; I did not open the saved copy and cut it again from the log.

**Not done:** no second probe run, no test or other comment edited, no commit, push, install, gh, e2e, app or cargo; no mutation; nothing repaired. Model: Sonnet 5.6, as the harness states; no override; no context handoff.

REPORT PATH: state/consults/2026-12-26-an-area-cut-at-the-render-budget-the-probe-of-five-test-files-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed as handed back, unchanged. The custodian compared by command the size and hash of the difference, its lines by file, and the counts and the two red cases in the logs of both runs: each as the report says. The change was made in a checkout of its own and is published nowhere.


