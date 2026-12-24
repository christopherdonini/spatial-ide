VERDICT: PASS WITH NOTES — the fit after a move at 1ebb48a2a; own bounds check FAIL (one extra comparison of mine was too wide; every bound of the form holds, see check 1); ceilings held; sights clear; the note's bytes equal; the note 16 of 16 signed; item 64 true at HEAD; a false complete in the model 0, besides the two not claimed; R1 as predicted; R2 green; mutations 7 of 7 as named; R6 as predicted, R7 green; posture (a) changes nothing (b) changes nothing (c) changes nothing. Reviewed: cut/the-fit-after-a-move-is-planned @ 1ebb48a2ac20dbeb04558a3175f4d9d55f356ab2

REPORT PATH: state/consults/gates/2026-12-23-the-fit-after-a-move-is-planned-build-gate-reviewer.md

**Blocking: none.** Correctness 0, Evidence 0, Architecture 0. Documentation 4: comment and record words, to be fixed in this pull request before the merge. No product line needs to change. I make no claim about speed.

# Check 1. The form's bounds

Command: `node D:/wt-data/fit-gate-1223/r/r-01-bounds.mjs > D:/wt-data/fit-gate-1223/r/r-01-bounds.out 2>&1`. Run once. **Exit code 1.**

- **The failure is in a comparison I added, not in a bound of the form.** I compared `frontends`, `kernel`, `engine`, `protocol` and `renderer` between 6fbc27846 and HEAD. The brief claims this only for the shell's files. The script was not edited and not run again.
- A separate command answers the brief's claim. `git -C D:/wt/fit-build-1223 diff --exit-code --stat 6fbc27846 HEAD -- frontends`: exit 0, no difference.
- `git -C D:/wt/fit-build-1223 diff --exit-code --stat 93120d8cd6ea1a4f774b1e39be70844eace870af HEAD -- engine kernel protocol renderer`: exit 0. The five engine and kernel files that differ came in from main with pull request 471 (a refusal at the open of a file with a repeated geo member).
- R6 and R7 therefore ran on the same shell and on the engine before that merge. H.parquet opened and nothing in the piece touches the engine, so I see no bearing on the evidence.

Output, whole:

```text
OK   the checkout is at the piece | 1ebb48a2ac20dbeb04558a3175f4d9d55f356ab2
OK   the merge base is the base | 93120d8cd6ea1a4f774b1e39be70844eace870af
OK   six commits | 6
OK   my table equals the form's section 7 | form 2,16,20,26,35,480 mine 2,16,20,26,35,480
OK   the form's sum is the sum of its rows | 579
OK   no other path, none missing | 6 files
OK   ceiling KNOWN-LIMITATIONS.md | +1 -1 = 2 of 2
OK   ceiling ADR-028-viewport-bounded-residency-over-budget-contract.md | +4 -0 = 4 of 20
OK   ceiling WorkingCanvas.tsx | +7 -3 = 10 of 16
OK   ceiling WorkingCanvas.wiring.test.tsx | +25 -0 = 25 of 35
OK   ceiling candidateArmSession.fitAfterMove.test.tsx | +468 -0 = 468 of 480
OK   ceiling candidateArmSession.ts | +16 -1 = 17 of 26
OK   the sum under the form's sum | 526 of 579
OK   the sum under the stop | 526 of 600
OK   one file added, no file removed or renamed | MMMMAM
OK   no file of the not-edited list | 0 hits
OK   no code line removed in WorkingCanvas.tsx | 3 lines removed, 0 of them code
     code added:   cameraFitted?: boolean;
     code added:           cameraFitted: renderedByAutoFit,
OK   no code line removed in candidateArmSession.ts | 1 lines removed, 0 of them code
     code added:     if (outcome.cameraFitted === true && (hasPlanned || pendingViewportChange)) {
     code added:       const box = canvas.shownViewportBbox?.() ?? null;
     code added:       if (box !== null) {
     code added:         pendingViewportChange = true;
     code added:         debounced.call(box);
     code added:       }
     code added:     }
OK   no string literal in an added code line of the product | 0 lines
OK   no new constant and no figure in an added code line | 0 lines
OK   no camera write and none of the names of section 8 in an added code line | 0 lines
OK   the wiring test's base bytes stand whole at the head of the new file | 40345 bytes kept, 1623 appended
OK   no other test file in the range | 2
OK   no skip, todo, fails or only added | 0 lines
OK   nine tests added | 9
OK   the ruling's note is one line inside a fence | line 20
OK   the fence has the brief's size and hash | 1793 bytes 92c79e7b3bfddcc8aa2e5fd5ca8d1c6019fe982c17491126cde5f9f38e631a4a
OK   no byte of ADR-028 above the note changed | 54211 bytes kept
     the appended heading: ## Appended note, 2026-12-23 (the advisor's ruling under the delegation of 2026-11-13): when the automatic fit replaces a move, the fitted view is asked for
OK   the appended text is an empty line, a heading, an empty line and the note | 4 lines
OK   the note equals the fence byte for byte | 1793 bytes 92c79e7b3bfddcc8aa2e5fd5ca8d1c6019fe982c17491126cde5f9f38e631a4a
OK   one line of KNOWN-LIMITATIONS.md differs | 1 lines
OK   it is the source comment under item 64 | 64. **Retired by open-first-look-fills-fit-view.** When th
OK   the change is one insertion, nothing taken out | taken out ""
     inserted: "(the exception: a Cancel pressed while a fitted view waits, after an automatic fit replaced a move, leaves that view to be planned when its wait ends, if a tile frame then exists) "
FAIL frontends, kernel, engine, protocol and renderer are the same at 6fbc27846 and the head | "engine/README.md\nengine/src/error.rs\nengine/src/geoparquet.rs\nengine/tests/geo_metadata_declared_twice.rs\nkernel/tests/geo_metadata_declared_twice_skp.rs"
BOUNDS FAIL failures 1
```

# Check 2. The change against the form

- **The canvas.** `TileBatchIngestOutcome.cameraFitted` is answered in `pushTileBatch` from the existing `renderedByAutoFit`. That is true only where the one-shot fit ran for this batch. As §2.
- **The session.** One block in `ingestAndMaybeEstablishFrame`, directly before its `emitResidencyStatus()`. As §2.
- **The seam.** The session is the one product caller of `pushTileBatch` and reads the field the canvas really answers. P1 to P8 go through the real `WorkingCanvas`, and R6 through the app.
- **The camera** is read only through `shownViewportBbox`. The session writes no camera.
- **Can the block run where the fit replaced no planned or waiting view?** No. It needs this batch's own fit, and `hasPlanned` or `pendingViewportChange` true. M4 turns P6 red and M7 turns P7 red.
- **Comments.** The four places §2 names are updated. Some words are missing or too wide (D2, D3).
- **§8, each line:**

| Sight | In the diff? |
|---|---|
| a write of the camera | no |
| a change to `fitToExtent`, `lastQueriedRef` or the look's terminal guards | no |
| a plan started by a batch whose fit replaced nothing | no |
| a changed string | no |
| a changed shown word of KNOWN-LIMITATIONS.md | no |
| a file of the not-edited list | no |
| a claim of speed | no |

# Check 3. A model of my own

Command: `timeout 900 node --max-old-space-size=8192 D:/wt-data/fit-gate-1223/r/r-04-model.mjs > D:/wt-data/fit-gate-1223/r/r-04-model.out 2>&1`. Run once. The tool moved it to the background after 180 s, and I waited for its notice. Its last line reads "MODEL: 1 lines not as expected", on which **the script exits 1**. That line is the three-act search, which reached my own cap of four million states. It is not a false complete sentence.

- **Orders of three to five events, as built:** 58,442 possible orders, each brought to rest in six ways. **False complete sentence: 0.**
- **Every interleaving, at most two acts of the user, closed:** 1,546,908 states. **False complete: 0.**
- **Every interleaving, at most three acts:** 4,063,189 states, not exhaustive because of the cap. False complete: 0.
- **The model can fail.** The base shows it, and so do four changed sessions: planned only (m2), waiting only (m3), not marked pending (m6), and the data's extent given to the wait (m8).
- No order gave an endless run of plans.

**Counted apart:**
- *Window enlarged while no area is last asked for* and *a map with no size at the fit*: the two the form does not claim. The first needs no move. Its shortest order is a settled first open, then a larger window. It was so before this piece.
- *Moving, the wait not over*: the declared gap for a drag and the 120 ms after it, in `residencyStatus.ts`.
- *A saved view written where the app writes none*: not a product order. `App.tsx` writes a saved view only in the same turn as the opening's own call. That product order is a start of the model and gives none.

**A point beyond the form:** on the base the fault also occurs with no move at all. A Clear's look ends with no rows, the shown view is planned, and a tile's batch then fits the map. The block closes that too.

**Limits:** the model leaves out the vertex budget, eviction and the cover's bounds. By reading, each of those can only keep the complete sentence away.

Output, whole:

```text
orders of three to five | built | tried 108276, possible 58442, each to rest in 6 ways | FALSE COMPLETE 0 | all: enlarged with no area last asked for 1796
orders of three to five | base | tried 108060, possible 58231, each to rest in 6 ways | FALSE COMPLETE 70275 | all: FALSE COMPLETE 70275; enlarged with no area last asked for 1662 | shortest: an open, the look not yet issued, M W M, then kBDEWU
orders of three to five | m2 | tried 108276, possible 58442, each to rest in 6 ways | FALSE COMPLETE 38479 | all: FALSE COMPLETE 38479; enlarged with no area last asked for 1796 | shortest: an open, the look not yet issued, M W M, then kBDEWU
orders of three to five | m3 | tried 108060, possible 58231, each to rest in 6 ways | FALSE COMPLETE 28086 | all: enlarged with no area last asked for 1650; FALSE COMPLETE 28086 | shortest: a first open filled and complete, M A M, then kDWBEU
orders of three to five | m6 | tried 108276, possible 58442, each to rest in 6 ways | FALSE COMPLETE 3 | all: enlarged with no area last asked for 1796; FALSE COMPLETE 3 | shortest: an Apply pressed over it, M W t U Q, then kDBEUW
orders of three to five | m8 | tried 108276, possible 58441, each to rest in 6 ways | FALSE COMPLETE 68068 | all: FALSE COMPLETE 68068; enlarged with no area last asked for 1898 | shortest: an open, the look not yet issued, M W M, then kBDEWU
every interleaving | built | at most 3 acts of MNRrACLQZz | states 4063189, CAPPED | FALSE COMPLETE 0 | all: moving: the wait not over, never asked for 11799; enlarged with no area last asked for, never asked for 3231; no size at the fit, never asked for 311; moving: the wait not over, asked for and not whole 6572; enlarged with no area last asked for, asked for and not whole 622; no size at the fit, asked for and not whole 109
     first of moving: the wait not over, never asked for: a first open filled and complete M
     first of enlarged with no area last asked for, never asked for: a first open filled and complete R
     first of no size at the fit, never asked for: a Clear issued over it E Z t z U
     first of moving: the wait not over, asked for and not whole: a first open filled and complete M W N W T M
     first of enlarged with no area last asked for, asked for and not whole: a Clear issued over it E M W t R W U
     first of no size at the fit, asked for and not whole: a Clear issued over it E N Z W t z U
every interleaving | built | at most 2 acts of MRACLQSZz | states 1546908, closed | FALSE COMPLETE 0 | all: moving: the wait not over, never asked for 891; enlarged with no area last asked for, never asked for 621; a saved view written where the app writes none, never asked for 1166; no size at the fit, never asked for 8; moving: the wait not over, asked for and not whole 306; a saved view written where the app writes none, asked for and not whole 32; enlarged with no area last asked for, asked for and not whole 178; no size at the fit, asked for and not whole 2
     first of moving: the wait not over, never asked for: a first open filled and complete M
     first of enlarged with no area last asked for, never asked for: a first open filled and complete R
     first of a saved view written where the app writes none, never asked for: a first open filled and complete S
     first of no size at the fit, never asked for: a Clear issued over it E Z t z U
     first of moving: the wait not over, asked for and not whole: an Apply pressed over it M W t W U M
     first of a saved view written where the app writes none, asked for and not whole: an open with a saved view k B E M S W U
     first of enlarged with no area last asked for, asked for and not whole: a Clear issued over it E M W t R W U
     first of no size at the fit, asked for and not whole: an Apply pressed over it k E t Z D t z W U
every interleaving | base | at most 2 acts of MNRrACLQ | states 226160, closed | FALSE COMPLETE 3701 | all: moving: the wait not over, never asked for 664; enlarged with no area last asked for, never asked for 418; FALSE COMPLETE, never asked for 2239; FALSE COMPLETE, asked for and not whole 1462
     first of moving: the wait not over, never asked for: a first open filled and complete M
     first of enlarged with no area last asked for, never asked for: a first open filled and complete R
     first of FALSE COMPLETE, never asked for: a Clear issued over it E t U
     first of FALSE COMPLETE, asked for and not whole: a Clear issued over it E N W t U
every interleaving | m6 | at most 2 acts of MNACQ | states 423213, closed | FALSE COMPLETE 2277 | all: moving: the wait not over, never asked for 1475; FALSE COMPLETE, never asked for 1641; FALSE COMPLETE, asked for and not whole 636; moving: the wait not over, asked for and not whole 579
     first of moving: the wait not over, never asked for: a first open filled and complete M
     first of FALSE COMPLETE, never asked for: a Clear issued over it E t U
     first of FALSE COMPLETE, asked for and not whole: a Clear issued over it E N W t U
     first of moving: the wait not over, asked for and not whole: an Apply pressed over it M W t W U M
every interleaving | m8 | at most 2 acts of MNACQ | states 324638, closed | FALSE COMPLETE 11970 | all: moving: the wait not over, never asked for 2960; FALSE COMPLETE, asked for and not whole 11281; FALSE COMPLETE, never asked for 689; moving: the wait not over, asked for and not whole 1753
     first of moving: the wait not over, never asked for: a first open filled and complete M
     first of FALSE COMPLETE, asked for and not whole: a Clear issued over it E t W T
     first of FALSE COMPLETE, never asked for: a Clear issued over it M B Q W T
     first of moving: the wait not over, asked for and not whole: an Apply pressed over it M W t W T M
MODEL: 1 lines not as expected
```

Letters: M, N moves; R, r a larger and a smaller window; A Apply; C Clear; L Colour by; Q Cancel; S saved view; Z, z size lost and back; k the look issued; X a refused Apply's re-issue; D the second reset; W the wait ends; B the look's batch; E, F the look ends clean or fails; t a tile's rows; T, U one tile or all end; f a tile fails.

# Check 4. The note, item 64 and its source comment

**The note: 16 of 16 hold.** The clauses are paraphrased.

| # | Clause | Verdict | Under it |
|---|---|---|---|
| 1 | reopen condition (2) is met by a run of the app | holds | the tester's report of 2026-12-22 |
| 2 | moved before the first batch, then fitted; complete over tiles not all asked for | holds | the same report; R1 shows it on the base |
| 3 | the piece is the answer | holds | the diff |
| 4 | the fitted view takes the replaced view's place in the wait | holds | the block; `debounced`, the last box wins; P1, P2 |
| 5 | it is planned when the wait ends, as a move is | holds, with clause 7's exception | `handleViewportChange`; P1 to P4 |
| 6 | a later move or a new look takes its place | holds | `onViewportChanged`; `reissueUnrestricted` cancels the wait |
| 7 | with no tile frame, the look's clean end plans the shown view, unless a Cancel came first | holds, by reading | `onCameraChange` answers `no-frame`; the look's terminal guards |
| 8 | no completeness claim while the fitted view waits | holds | `settledState` with a pending change; the `emitResidencyStatus()` after the block; M6 turns P1, P3 and P4 red |
| 9 | the rules of the latch, the protection and the cover are unchanged | holds | none is in the diff |
| 10 | the fit is unchanged and still replaces the move | holds | `fitToExtent` is not in the diff |
| 11 | a window enlarged after a fit can show area not asked for | holds | `lastQueriedRef` is null; `viewportAfterResize` answers `none` |
| 12 | a Cancel in the wait does not stop the plan if a frame exists when the wait ends | holds | `relinquishFill` leaves the wait alone; P8 |
| 13 | a map with no size gives no view, and the fitted view is not planned | holds | `shownViewportBbox` answers null; the block's `box !== null` |
| 14 | ADR-006 class 1; no wire change; no performance claim | holds | the diff |
| 15 | a later comparison of arms declares the change | holds | Amendment 3, consequence 5 |
| 16 | Reopen | holds; nothing known at HEAD meets it | the model's 0 |

**Item 64, the shown words: true at HEAD in the narrow first-open case.** After a move, the first batch and the look's end inside one wait, the map asks for the fitted view with no pan or zoom, and the complete sentence comes only when it is filled (P5).

**Item 64, the source comment, the worker's clause:**

| Part | True? |
|---|---|
| a Cancel pressed while a fitted view waits leaves that view to be planned when the wait ends | yes (P8) |
| after an automatic fit replaced a move | yes, as a description of that case |
| if a tile frame then exists | yes (`onCameraChange` answers `no-frame` otherwise) |
| that this is *the* exception | **no, too narrow** (D1) |

No other byte of KNOWN-LIMITATIONS.md differs (check 1).

# Check 5. My runs

Each ran once, in its own shared hold (notes m-01 to m-09). Each hold printed both drives above the floor and ended released. The command, from `D:/wt/fit-build-1223/frontends/shell`:
`TMP=D:/wt-data/fit-gate-1223/tmp TEMP=D:/wt-data/fit-gate-1223/tmp timeout 1200 npx vitest run src/residency/candidateArmSession.fitAfterMove.test.tsx src/canvas/WorkingCanvas.wiring.test.tsx --reporter=verbose`

Before the mutations each anchor was counted, and each stood once. After R1 and after every mutation the files were restored by `git show HEAD:<path> >`. Each time the porcelain was empty and `git -C D:/wt/fit-build-1223 diff --exit-code HEAD` exited 0. No log is over 20 MB; the largest is 619,136 bytes.

| Run | Exit | Failed | Passed of the nine | §4 |
|---|---|---|---|---|
| R2 | 0 | none (34 of 34 pass) | all nine | as predicted |
| R1 | 1 | P1 P2 P3 P4 P5 P8 U1 | P6 P7 | as predicted |
| M1 | 1 | P1 P2 P3 P4 P5 P8 | P6 P7 U1 | as predicted |
| M2 | 1 | P2 P5 | P1 P3 P4 P6 P7 P8 U1 | as predicted |
| M3 | 1 | P1 P3 P4 P8 | P2 P5 P6 P7 U1 | as predicted |
| M4 | 1 | P6 | P1 P2 P3 P4 P5 P7 P8 U1 | as predicted |
| M6 | 1 | P1 P3 P4 | P2 P5 P6 P7 P8 U1 | as predicted |
| M7 | 1 | P7 U1, and beyond them P1 P2 P3 P4 P5 P6 P8 | none | the named set fails; §4 records more by name |
| M8 | 1 | P1 P2 P3 P4 P5 P8 | P6 P7 U1 | as predicted |

For R1 both product files equalled the BASE bytes (`diff --exit-code` against BASE: 0). In R1, P1 to P5 fail at row 3, at the tiles of the shown view and at "no complete event came while row 3 was missing". U1 fails on the absent field.

Under M7 the tests beyond the named ones fail because each batch starts a new wait, so the complete sentence never comes. Under M6 the three fail only at "no complete event came while row 3 was missing".

Changed lines:

```diff
M1
-    if (outcome.cameraFitted === true && (hasPlanned || pendingViewportChange)) {
+    if (false && (hasPlanned || pendingViewportChange)) {
M2
-    if (outcome.cameraFitted === true && (hasPlanned || pendingViewportChange)) {
+    if (outcome.cameraFitted === true && hasPlanned) {
M3
-    if (outcome.cameraFitted === true && (hasPlanned || pendingViewportChange)) {
+    if (outcome.cameraFitted === true && pendingViewportChange) {
M4
-    if (outcome.cameraFitted === true && (hasPlanned || pendingViewportChange)) {
+    if (outcome.cameraFitted === true) {
M6
-        pendingViewportChange = true;
M7 (WorkingCanvas.tsx)
-          cameraFitted: renderedByAutoFit,
+          cameraFitted: true,
M8
-        debounced.call(box);
+        debounced.call(outcome.fitAnchor ?? box);
```

M8's messages, all of them:

```text
P1 | AssertionError: every tile of the shown view is whole at rest: expected [ '4:3', '4:4', '4:5', '4:6', …(58) ] to deeply equal []
P2 | AssertionError: every tile of the shown view is whole at rest: expected [ '4:3', '4:4', '4:5', '4:6', …(60) ] to deeply equal []
P2 | AssertionError: the plan asked for the view the fit showed, not V: expected { xmin: +0, ymin: +0, xmax: 11, …(1) } to deeply equal { xmin: -1.3749999999999982, …(3) }
P3 | AssertionError: every tile of the shown view is whole at rest: expected [ '4:3', '4:4', '4:5', '4:6', …(58) ] to deeply equal []
P4 | AssertionError: every tile of the shown view is whole at rest: expected [ '4:3', '4:4', '4:5', '4:6', …(52) ] to deeply equal []
P5 | AssertionError: every tile of the shown view is whole at rest: expected [ '4:3', '4:4', '4:5', '4:6', …(60) ] to deeply equal []
P5 | AssertionError: the plan asked for the view the fit showed, not V: expected { xmin: +0, ymin: +0, xmax: 11, …(1) } to deeply equal { xmin: -1.3749999999999982, …(3) }
P8 | AssertionError: every tile of the shown view is whole at rest: expected [ '4:3', '4:4', '4:5', '4:6', …(58) ] to deeply equal []
P8 | AssertionError: from the press on, no event brought the complete sentence while a tile of the shown view was not whole: expected [ 'candidate-within-budget' ] to deeply equal []
```

**P8: yes, this test can fail.** The change that turns it red at the complete sentence is M8: give the wait the data's extent (`outcome.fitAnchor`) and not the shown box. Under M1, M3 and M5 it is red too, but because the fitted view is never planned and the stopped sentence stays.
**The time between the press and the plan:** the test holds that the stopped sentence stands at the press and that the first event after it is the plan's own. In its order nothing in that interval sends a status, since the look is cancelled and V's tiles have ended. That no complete sentence can come there in other orders rests on reading and on the model. Three guards each keep it away: the pending change, `hasPlanned` false, and `nextResidencyStatus`, which refuses both budget events over a stopped sentence.

# Check 6. The recorded mutations and the worker's runs

Each exit code and failing name was read from its log by script.

| Log | Exit | Failed | §4 |
|---|---|---|---|
| w-02-r1 | 1 | P1 P2 P3 P4 P5 P8 U1 | as predicted |
| w-05a-r2, w-10-head | 0, 0 | none | as predicted |
| w-08-M1, M2, M3 | 1 each | the same sets as mine | as predicted |
| w-08-M4 | 1 | P1 P2 P3 P4 P6 P7 P8 | P6, and more by name |
| w-10-M4 | 1 | P6 | as predicted |
| **w-08-M5** | 1 | P1 P2 P3 P4 P5 P8 | as predicted; its one changed line deletes `debounced.call(box);` |
| w-08-M6, M8 | 1 each | the same sets as mine | as predicted |
| w-08-M7, w-10-M7 | 1 each | all nine | the named set, and more |

- **R4 at HEAD's merge** (w-45a, w-45b): 147 files, 1,825 passed and 1 expected fail, exit 0; `tsc` exit 0. The first take (w-05b) had 7 failures in the notice tests, because the shell was not yet built. After the build (w-06b) it is green.
- **R5:** w-32, w-33 and w-34 exit 0. The first quotes run (w-35) exited 1 on a wrong path form, and the second (w-36) exits 0. After the merge, w-46 and w-47 end on their PASS lines, but those two logs hold no exit code line.
- **Departures.** None bears on the evidence. The strengthened `settled()` in f241b61e8 came after the first mutation round. My runs repeat every mutation but M5 on HEAD's test file. M5 was observed before that change; its failure is a plan that never comes, which the change does not affect.

# Check 7. The runs of the app

Command: `node D:/wt-data/fit-gate-1223/r/r-02-r6-read.mjs > D:/wt-data/fit-gate-1223/r/r-02-r6-read.out 2>&1`. Exit 0. It reads the raw request lines of `w-21-r6.log` and not the driver's own summary. In all 20 attempts the shown view at rest is [2597981,1197325,2617919,1218575]. Times are in ms after the Apply click.

```text
attempt|gesture end|first batch|first area request|area requests before the batch|case|first area box lies in V|distinct area boxes after the gesture|of them first asked after the batch|the shown view covered by them|complete sentence|cells in view, drawn, not drawn
g01|340|520|465|3|planned|true|120|117|yes|true|25600 25600 0
g02|368|485|629|0|waiting|false|120|120|yes|true|25600 25600 0
g03|395|520|694|0|waiting|false|120|120|yes|true|25600 25600 0
g04|479|558|723|0|waiting|false|120|120|yes|true|25600 25600 0
g05|354|548|481|3|planned|true|120|117|yes|true|25600 25600 0
g06|401|508|652|0|waiting|false|120|120|yes|true|25600 25600 0
g07|452|523|679|0|waiting|true|120|120|yes|true|25600 25600 0
g08|342|520|465|3|planned|true|120|117|yes|true|25600 25600 0
g09|403|1409|527|3|planned|true|120|117|yes|true|25600 25600 0
g10|407|499|637|0|waiting|false|120|120|yes|true|25600 25600 0
g11|338|493|464|3|planned|true|120|117|yes|true|25600 25600 0
g12|364|541|489|3|planned|true|120|117|yes|true|25600 25600 0
g13|402|602|526|3|planned|true|120|117|yes|true|25600 25600 0
g14|326|712|450|3|planned|true|120|117|yes|true|25600 25600 0
g15|379|544|501|3|planned|true|120|117|yes|true|25600 25600 0
g16|389|535|514|3|planned|true|120|117|yes|true|25600 25600 0
z1|141|816|263|3|planned|true|120|117|yes|true|25600 25600 0
z2|176|765|299|3|planned|true|120|117|yes|true|25600 25600 0
z3|216|801|339|3|planned|true|120|117|yes|true|25600 25600 0
z4|152|665|275|3|planned|true|120|117|yes|true|25600 25600 0
attempts 20, planned when the fit came 14, waiting 6, every shown view asked for, drawn and called complete 20
```

- **Both cases occur:** 14 planned, 6 waiting. For g07 the driver read V after the fit had come, so its V is the fitted view.
- **Could it pass for another reason than the change? No, by the code's guards.** The one other way to plan the fitted view with no move is the look's own end, and that is barred once a plan has run or a change is pending. In the waiting attempts the moved view's tiles were never asked for. The first area request came 138 to 174 ms after the batch, which fits a fresh wait started at the fit. The tester's run before the change had far fewer area requests for the same fitted view (16 and 12 in the two attempts the form gate names).
- **The two Clears** (c1, c2) ended on the over-budget sentence with nothing of the late cells drawn. That is an honest partial sentence and not part of the 20.
- **The driver's diff:** by the worker's second and third reports, four lines, all paths. The driver lies outside the folders I may read, so I did not compare it myself.
- **The first take of R6** (w-18) stopped before any attempt, because the app opened no debugging port. No attempt was discarded.
- **R7:** regression 34 PASS, exit 0; selection 18 PASS and 0 FAIL, exit 0; open-fills-fit-view 4 of 4, exit 0.

# Check 8. What the user is told

No word of a string changed.

- **From the fit to the end of filling:** the line is silent where main showed the complete sentence. True: something is still to be asked for.
- **At rest:** the complete sentence, now only when every tile of the fitted view is whole. True.
- **After a Cancel pressed in the wait:** the stopped sentence stands until the plan, at most one wait, then gives way by itself. True at each moment. The filling restarts without the user asking, which the form and the note both name.
- **After a Cancel that stopped a tile with rows on the map:** the plan can bring the over-budget sentence by itself. The form names this. By reading, it is the same behaviour as today's after a Cancel and a move.
- **Cancel goes and comes back** when the look and all tiles end inside the wait: `syncScanLiveness` sends `reset`, then `issued` at the plan. As after any pan today.

# Check 9. Posture and the three rules

Posture (a): changes nothing. docs/09 is not touched: one in-page boolean and two writes of existing session state.
Posture (b): changes nothing. The data plane's admission of a consumer (ADR-019, ADR-020) is the same. Only the number of tile queries of the existing form can rise.
Posture (c): changes nothing. No call, command or file of `capabilities/` is in the diff.
Posture (d): the change does not reach an integration binary. No Rust, Cargo, `src-tauri` or `capabilities/` path is in the diff (count 0). It is in the page's bundle only.
Three rules: hold at HEAD. No operation, button or count changes; no control is touched; the camera is read and never written.

# Findings

**Correctness: none. Evidence: none. Architecture: none.**

**Documentation, to be fixed before the merge. None blocks. None of these sentences is the human's wording.**

**D1. Item 64's source comment: the exception is too narrow.**
A Cancel pressed while a plain move waits also leaves that wait running. A fit that comes after the press then replaces the move, and that view is planned (`relinquishFill` does not touch the wait; the block needs only a pending change). It needs a press inside one 120 ms wait, so an operator does not meet it in ordinary use. It is a comment, and the advisor fences it. Proposed words for the bracket:

```text
(the exception: a Cancel pressed while a view waits to be planned, a move's or the fitted view that replaced it, leaves that wait running, and the view it then holds is planned when it ends, if a tile frame then exists)
```

- "leaves that wait running": `relinquishFill` never calls `cancelViewportDebounce`.
- "the view it then holds": `debounced`, the last box wins.
- "if a tile frame then exists": `onCameraChange` answers `no-frame` otherwise.

**D2. The comment at the block says less than the form orders, and one clause is too wide.**
§2 says the source comment names a canvas of no size, and also a Cancel between a reissue and its mint or a first look that fails. It names neither. Its last clause also leaves out the tile frame. Proposed, in place of the comment's second line (`candidateArmSession.ts`, `ingestAndMaybeEstablishFrame`):

```text
    // A Cancel (`relinquishFill`) inside that wait does not stop it: the debounce is not cancelled there, and its plan comes when the wait ends, if a tile frame then exists.
    // A canvas of no size gives no box, and this block then plans nothing. After a Cancel between a reissue and its mint, or a first look that fails, the fitted view may stay
    // unplanned until the next move; the line then says that filling stopped or that loading failed, and never the complete sentence.
```

- "gives no box": `shownViewportBbox` answers null at a zero size.
- "may stay unplanned": the look's terminal plans nothing while `relinquishClearPending` stands or when it did not end `Completed`.
- "never the complete sentence": `hasPlanned` is then false, and `isFillComplete` needs it.

The session file goes from 17 to 19 changed lines, under its 26.

**D3. The same clause in `relinquishFill`'s doc.** Its last words are "and the plan comes when it ends." Proposed: "and the plan comes when it ends, if a tile frame then exists." Same ground as D2.

**D4. R6's record.** §5 orders, for each attempt, whether the moved view was planned or waiting when the fit came. The worker's report does not say it. My table in check 7 does, from the worker's own log. Proposed: the closing amendment cites this report for it.

**Suggestion, not needed for the merge.** The session's top comment says planning begins at the first of two moments and later names a third. "At the first of these moments" would read true.

**To the advisor:** the fence for D1. No clause of the ADR-028 note is unsigned.

# My scripts, whole

Retyped here from the files. If a character differs, the file and its sha256 are authoritative.

**r-01-bounds.mjs**, sha256 4eaba1d1d22eed339eea5eb70d042f084c325f2c09fe2870e28d0374f7f1a99b

```js
// The form's bounds for the piece "the fit after a move is planned". Reads git objects only. Every line comes from its comparison.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const TREE = "D:/wt/fit-build-1223";
const MAIN = "D:/wt/read-main-c3428b43";
const BASE = "93120d8cd6ea1a4f774b1e39be70844eace870af";
const HEAD = "1ebb48a2ac20dbeb04558a3175f4d9d55f356ab2";
const git = (...a) => execFileSync("git", ["-C", TREE, ...a], { maxBuffer: 1 << 28 });
const at = (rev, p) => git("show", rev + ":" + p);
const sha = (b) => createHash("sha256").update(b).digest("hex");
let bad = 0;
const check = (name, ok, detail) => {
  if (!ok) bad += 1;
  console.log((ok ? "OK   " : "FAIL ") + name + " | " + detail);
};

const SHELL = "frontends/shell/src/";
const CANVAS = SHELL + "canvas/WorkingCanvas.tsx";
const SESSION = SHELL + "residency/candidateArmSession.ts";
const NEWTEST = SHELL + "residency/candidateArmSession.fitAfterMove.test.tsx";
const WIRING = SHELL + "canvas/WorkingCanvas.wiring.test.tsx";
const ADR = "docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md";
const KL = "KNOWN-LIMITATIONS.md";
const table = new Map([[CANVAS, 16], [SESSION, 26], [NEWTEST, 480], [WIRING, 35], [ADR, 20], [KL, 2]]);

// 0. The commits
const head = git("rev-parse", "HEAD").toString().trim();
check("the checkout is at the piece", head === HEAD, head);
const mb = git("merge-base", BASE, HEAD).toString().trim();
check("the merge base is the base", mb === BASE, mb);
const n = Number(git("rev-list", "--count", BASE + ".." + HEAD).toString());
check("six commits", n === 6, String(n));

// 1. The form's own figures, read from the form in main
const form = readFileSync(MAIN + "/governance/forms/frontends/THE-FIT-AFTER-A-MOVE-IS-PLANNED-PREREGISTRATION.md", "utf8");
const s7 = form.slice(form.indexOf("Ceilings,** insertions"), form.indexOf("Block on sight:"));
const rows = [...s7.matchAll(/^\| (.+) \| (?:\*\*)?(\d+)(?:\*\*)? \|$/gm)].map((m) => [m[1], Number(m[2])]);
const formVals = rows.filter((r) => !r[0].startsWith("**")).map((r) => r[1]).sort((a, b) => a - b);
const myVals = [...table.values()].sort((a, b) => a - b);
check("my table equals the form's section 7", JSON.stringify(formVals) === JSON.stringify(myVals), "form " + formVals + " mine " + myVals);
const formSum = rows.filter((r) => r[0].startsWith("**"))[0][1];
check("the form's sum is the sum of its rows", formSum === formVals.reduce((a, b) => a + b, 0), String(formSum));

// 2. The files and the ceilings
const num = git("diff", "--numstat", BASE + "..." + HEAD).toString().trim().split("\n").map((l) => l.split("\t"));
const paths = num.map((r) => r[2]);
check("no other path, none missing", paths.length === table.size && paths.every((p) => table.has(p)), paths.length + " files");
let sum = 0;
for (const [a, d, p] of num) {
  const t = Number(a) + Number(d);
  sum += t;
  check("ceiling " + p.split("/").pop(), t <= (table.get(p) ?? -1), "+" + a + " -" + d + " = " + t + " of " + table.get(p));
}
check("the sum under the form's sum", sum <= formSum, sum + " of " + formSum);
check("the sum under the stop", sum <= 600, sum + " of 600");
const status = git("diff", "--name-status", BASE + "..." + HEAD).toString().trim().split("\n").map((l) => l.split("\t"));
const added = status.filter((r) => r[0] === "A").map((r) => r[1]);
check("one file added, no file removed or renamed", added.length === 1 && added[0] === NEWTEST && status.every((r) => r[0] === "A" || r[0] === "M"), status.map((r) => r[0]).join(""));

// 3. The not-edited list
const notEdited = ["tileViewportStreamManager.ts", "residencyStatus.ts", "App.tsx", "tileIngest.ts", "tileResidentSet.ts"];
const notRoots = ["engine/", "kernel/", "protocol/", "renderer/", "frontends/shell/src-tauri/", "frontends/shell/e2e/"];
const hit = paths.filter((p) => notEdited.some((f) => p.endsWith("/" + f)) || notRoots.some((r) => p.startsWith(r)));
check("no file of the not-edited list", hit.length === 0, hit.length + " hits");

// 4. The product lines
const diffLines = (p) => {
  const o = git("diff", "-U0", BASE + "..." + HEAD, "--", p).toString().split("\n");
  const body = o.slice(o.findIndex((l) => l.startsWith("@@")));
  return { add: body.filter((l) => l.startsWith("+")).map((l) => l.slice(1)), del: body.filter((l) => l.startsWith("-")).map((l) => l.slice(1)) };
};
const isComment = (l) => /^\s*(\/\/|\/\*|\*)/.test(l);
let codeAdded = [];
for (const p of [CANVAS, SESSION]) {
  const d = diffLines(p);
  const delCode = d.del.filter((l) => !isComment(l));
  check("no code line removed in " + p.split("/").pop(), delCode.length === 0, d.del.length + " lines removed, " + delCode.length + " of them code");
  const code = d.add.filter((l) => !isComment(l));
  codeAdded = codeAdded.concat(code);
  for (const l of code) console.log("     code added: " + l);
}
const lit = codeAdded.filter((l) => /["'`]/.test(l));
check("no string literal in an added code line of the product", lit.length === 0, lit.length + " lines");
const constant = codeAdded.filter((l) => /\bconst\s+[A-Z][A-Z0-9_]+\b/.test(l) || /\d{2,}/.test(l));
check("no new constant and no figure in an added code line", constant.length === 0, constant.length + " lines");
const sight = codeAdded.filter((l) => /cameraRef|applyView|fitToExtent|fitToBounds|lastQueriedRef|setViewState|hasAutoFitRef/.test(l));
check("no camera write and none of the names of section 8 in an added code line", sight.length === 0, sight.length + " lines");

// 5. The tests
const wb = at(BASE, WIRING);
const wh = at(HEAD, WIRING);
check("the wiring test's base bytes stand whole at the head of the new file", wh.subarray(0, wb.length).equals(wb), wb.length + " bytes kept, " + (wh.length - wb.length) + " appended");
const testsChanged = paths.filter((p) => /\.test\.tsx?$/.test(p));
check("no other test file in the range", testsChanged.length === 2 && testsChanged.includes(NEWTEST) && testsChanged.includes(WIRING), String(testsChanged.length));
const testAdd = diffLines(NEWTEST).add.concat(diffLines(WIRING).add);
const skips = testAdd.filter((l) => /\.(skip|todo|fails|only|skipIf|runIf)\b/.test(l) || /\b(xit|xdescribe)\b/.test(l));
check("no skip, todo, fails or only added", skips.length === 0, skips.length + " lines");
const its = testAdd.filter((l) => /^\s*it\(/.test(l)).length;
check("nine tests added", its === 9, String(its));

// 6. The note
const ruling = readFileSync(MAIN + "/state/directives/2026-12-23-advisor-ruling-adv-2026-12-23-16-the-fit-after-a-move-the-ruling-on-its-gates.md");
const rl = ruling.toString("utf8").split("\n");
const i = rl.findIndex((l) => l.startsWith("> **Trigger.**"));
check("the ruling's note is one line inside a fence", rl[i - 1] === "```" && rl[i + 1] === "```", "line " + (i + 1));
const fence = Buffer.from(rl[i], "utf8");
check("the fence has the brief's size and hash", fence.length === 1793 && sha(fence) === "92c79e7b3bfddcc8aa2e5fd5ca8d1c6019fe982c17491126cde5f9f38e631a4a", fence.length + " bytes " + sha(fence));
const ab = at(BASE, ADR);
const ah = at(HEAD, ADR);
check("no byte of ADR-028 above the note changed", ah.subarray(0, ab.length).equals(ab), ab.length + " bytes kept");
const tail = ah.subarray(ab.length).toString("utf8").split("\n");
console.log("     the appended heading: " + tail[1]);
check("the appended text is an empty line, a heading, an empty line and the note", tail.length === 5 && tail[0] === "" && tail[1].startsWith("## ") && tail[2] === "" && tail[4] === "", tail.length - 1 + " lines");
const note = Buffer.from(tail[3], "utf8");
check("the note equals the fence byte for byte", note.equals(fence), note.length + " bytes " + sha(note));

// 7. KNOWN-LIMITATIONS
const kb = at(BASE, KL).toString("utf8").split("\n");
const kh = at(HEAD, KL).toString("utf8").split("\n");
const diffIdx = kb.map((l, j) => (l !== kh[j] ? j : -1)).filter((j) => j >= 0);
check("one line of KNOWN-LIMITATIONS.md differs", kb.length === kh.length && diffIdx.length === 1, diffIdx.length + " lines");
const j = diffIdx[0];
check("it is the source comment under item 64", kb[j - 1].startsWith("64. ") && kb[j].trim().startsWith("<!--") && kb[j].trim().endsWith("-->") && kh[j].trim().startsWith("<!--") && kh[j].trim().endsWith("-->"), kb[j - 1].slice(0, 58));
let a = 0;
while (kb[j][a] === kh[j][a]) a += 1;
let z = 0;
while (kb[j].length - 1 - z >= a && kb[j][kb[j].length - 1 - z] === kh[j][kh[j].length - 1 - z]) z += 1;
check("the change is one insertion, nothing taken out", kb[j].length - z === a, "taken out " + JSON.stringify(kb[j].slice(a, kb[j].length - z)));
console.log("     inserted: " + JSON.stringify(kh[j].slice(a, kh[j].length - z)));

// 8. The shell between the runs of the app and the head
const d6 = git("diff", "--name-only", "6fbc27846", HEAD, "--", "frontends", "kernel", "engine", "protocol", "renderer").toString().trim();
check("frontends, kernel, engine, protocol and renderer are the same at 6fbc27846 and the head", d6 === "", JSON.stringify(d6));

console.log((bad === 0 ? "BOUNDS OK" : "BOUNDS FAIL") + " failures " + bad);
process.exit(bad === 0 ? 0 : 1);
```

**r-02-r6-read.mjs**, sha256 dbcff61066a332fe5a4a18f0aca2117c1ccfa100eb32f2343a83657bdeed77a1

```js
// Reads the worker's log of the run of the app, attempt by attempt, from its raw request lines.
import { readFileSync } from "node:fs";
const lines = readFileSync("D:/wt-data/fit-build-1223/w/w-21-r6.log", "utf8").split("\n");
const names = [];
for (let k = 1; k <= 16; k += 1) names.push("g" + String(k).padStart(2, "0"));
names.push("z1", "z2", "z3", "z4");
const box = (s) => JSON.parse(s);
let planned = 0;
let waiting = 0;
let allGood = 0;
console.log("attempt|gesture end|first batch|first area request|area requests before the batch|case|first area box lies in V|distinct area boxes after the gesture|of them first asked after the batch|the shown view covered by them|complete sentence|cells in view, drawn, not drawn");
for (const a of names) {
  const mine = lines.filter((l) => l.startsWith("APPLYPAN|" + a + "|"));
  const order = mine.find((l) => l.startsWith("APPLYPAN|" + a + "|order|"));
  const ms = (key) => Number(order.match(new RegExp(key + "=\\+(\\d+) ms"))[1]);
  const end = ms("gesture end");
  const batch = ms("first batch of the new first look");
  const V = box(mine.find((l) => l.includes("V = the view just after the gesture")).match(/V = the view just after the gesture (\[[^\]]*\])/)[1]);
  const rest = mine.filter((l) => l.startsWith("APPLYPAN|" + a + "|at rest after the gesture|"));
  const shown = box(rest.find((l) => l.includes("|shown view box|")).match(/\|shown view box\|(\[[^\]]*\])/)[1]);
  const req = rest.map((l) => l.match(/\|request \d+\|\+(\d+) ms\|area=yes\|box=(\[[^\]]*\])/)).filter(Boolean).map((m) => ({ t: Number(m[1]), b: box(m[2]), k: m[2] }));
  const before = req.filter((r) => r.t < batch).length;
  const first = req[0];
  const inV = first.b[2] > V[0] && first.b[0] < V[2] && first.b[3] > V[1] && first.b[1] < V[3];
  const kind = before > 0 ? "planned" : "waiting";
  if (before > 0) planned += 1; else waiting += 1;
  const distinct = new Map();
  for (const r of req) if (!distinct.has(r.k)) distinct.set(r.k, r);
  const later = [...distinct.values()].filter((r) => r.t >= batch).length;
  // the shown view is covered when a fine set of its points each lies in a requested box
  let missing = 0;
  for (let i = 0; i <= 200; i += 1) for (let j = 0; j <= 200; j += 1) {
    const x = shown[0] + ((shown[2] - shown[0]) * i) / 200;
    const y = shown[1] + ((shown[3] - shown[1]) * j) / 200;
    if (![...distinct.values()].some((r) => x >= r.b[0] - 1 && x <= r.b[2] + 1 && y >= r.b[1] - 1 && y <= r.b[3] + 1)) missing += 1;
  }
  const sentence = rest.find((l) => l.includes("status line (the residency status) whole|")).split("whole|")[1].startsWith('"Showing all features in view. ');
  const cells = rest.find((l) => l.includes("|late cells|centres in the shown view=")).match(/view=(\d+)\|drawn=(\d+)\|not drawn=(\d+)/).slice(1).map(Number);
  const good = missing === 0 && sentence && cells[0] > 0 && cells[0] === cells[1] && cells[2] === 0;
  if (good) allGood += 1;
  console.log([a, end, batch, first.t, before, kind, inV, distinct.size, later, missing === 0 ? "yes" : "no, " + missing, sentence, cells.join(" ")].join("|"));
}
console.log("attempts " + names.length + ", planned when the fit came " + planned + ", waiting " + waiting + ", every shown view asked for, drawn and called complete " + allGood);
process.exit(allGood === names.length && planned > 0 && waiting > 0 ? 0 : 1);
```

**r-04-model.mjs**, sha256 53ff29c53694cdc283e7eb531c18e931515d84794fe156f1e67e45ec4680560c

```js
// A model of the candidate session as built at 1ebb48a2a, by the reviewer, from its code. A row of 14 tiles stands for the grid.
// It does not model vertices, eviction or the cover's bounds: each of those can only keep the complete sentence away.
// VARIANT: built | base (no block) | m2 (planned only) | m3 (waiting only) | m6 (not marked pending) | m8 (the data's extent to the wait)
const CELLS = 14;
const DATA = [6, 4]; // the centre of the fit for filter 0 and filter 1
const clone = (s) => ({ ...s, cell: s.cell.slice(), cam: s.cam && { ...s.cam }, wait: s.wait && s.wait.slice(), cover: s.cover.slice(), lq: s.lq && s.lq.slice(), look: s.look && { ...s.look }, mint: s.mint && { ...s.mint } });
const view = (s) => (s.cam === null || s.size === 0 ? null : [Math.max(0, s.cam.c - s.cam.h * s.size), Math.min(CELLS, s.cam.c + s.cam.h * s.size)]);
const range = (b) => { const o = []; for (let i = b[0]; i < b[1]; i += 1) o.push(i); return o; };
// tile states: n never asked, q asked and running with no rows, r running with rows, w whole, c cut with rows on the map, s ended short, x asked and dropped
const running = (s) => s.cell.some((c) => c === "q" || c === "r");
const fresh = () => ({ frame: false, sessFrame: false, cam: null, size: 1, fitted: false, lq: null, filter: 0, look: null, mint: null, second: false, hasPlanned: false, pending: false, wait: null, cover: [], cell: Array(CELLS).fill("n"), failed: false, over: false, relClear: false, lastRelUntiled: false, standing: false, extent: false, rows: false, status: "none", ffail: false, bigger: false, nosize: false, sv: false });

function send(s, e) { // nextResidencyStatus
  if (s.status === "relinquished" && (e === "complete" || e === "partial" || e === "over")) return;
  s.status = e === "progress" || e === "issued" ? "none" : e;
}
function complete(s) { return s.hasPlanned && !s.over && !running(s) && !s.failed && s.cover.every((i) => s.cell[i] === "w"); }
function emit(s) { // emitResidencyStatus
  if (s.over) { send(s, "over"); s.standing = false; return; }
  const settled = s.hasPlanned && !s.pending && !running(s) && s.look === null;
  if (settled && complete(s)) { s.standing = true; send(s, "complete"); return; }
  if (settled) { s.standing = true; send(s, "partial"); return; }
  if (s.standing) { s.standing = false; send(s, "progress"); }
}
function plan(s, box) { // handleViewportChange
  s.pending = false; s.wait = null;
  if (!s.frame) return;
  s.hasPlanned = true; s.failed = false;
  if (s.relClear) { s.relClear = false; s.lastRelUntiled = false; send(s, "progress"); }
  if (s.ffail) { s.ffail = false; send(s, "progress"); }
  const cov = range(box);
  s.over = cov.some((i) => s.cell[i] === "c");
  s.cell = s.cell.map((c, i) => (cov.includes(i) ? (c === "w" || c === "q" || c === "r" ? c : "q") : (c === "q" || c === "r" ? "x" : c)));
  s.cover = cov;
  emit(s);
}
function fit(s, centre) { s.cam = { c: centre, h: 1 }; s.lq = null; s.fitted = true; s.bigger = false; s.nosize = s.size === 0; }
function ingest(s, centre, V) { // ingestAndMaybeEstablishFrame, with the canvas's one-shot fit
  s.extent = true;
  let cameraFitted = false;
  if (!s.fitted) { fit(s, centre); cameraFitted = true; }
  const gate = { built: s.hasPlanned || s.pending, m2: s.hasPlanned, m3: s.pending, m6: s.hasPlanned || s.pending, m8: s.hasPlanned || s.pending, base: false }[V];
  if (cameraFitted && gate) {
    const box = view(s);
    if (box !== null) { if (V !== "m6") s.pending = true; s.wait = V === "m8" ? [centre - 1, centre] : box; }
  }
  emit(s);
}
function report(s) { s.lq = view(s); s.pending = true; s.wait = view(s); s.bigger = false; s.nosize = false; s.sv = false; }
function reissue(s, filter, keep, second) { // reissueUnrestricted
  s.filter = filter; s.pending = false; s.wait = null;
  s.cell = Array(CELLS).fill("n"); s.over = false;
  if (!keep) s.fitted = false;
  s.lq = null; s.sessFrame = false; s.cover = []; s.hasPlanned = false; s.failed = false; s.standing = false; s.relClear = false; s.lastRelUntiled = false; s.extent = false; s.rows = false;
  s.status = "none"; s.ffail = false; s.bigger = false; s.nosize = false; s.sv = false;
  if (s.look) s.look.current = false;
  s.mint = { second }; s.second = false;
}
function lookEnds(s, ok) { // the untiled sink's onTerminal
  const cur = s.look.current;
  s.look = null;
  if (!cur) return;
  if (!ok) s.failed = true;
  if (!s.sessFrame && s.extent) { s.frame = true; s.sessFrame = true; }
  const re = s.lastRelUntiled;
  if (re) { s.lastRelUntiled = false; send(s, "relinquished"); }
  if (!re && (s.hasPlanned || !ok)) {
    if (s.hasPlanned) emit(s);
    else { send(s, s.frame && s.rows ? "partial" : "failed"); s.ffail = true; }
  }
  if (!re && !s.hasPlanned && ok && !s.relClear && !s.pending) { const b = view(s); if (b !== null && s.frame) plan(s, b); }
}
const EV = {
  // the user's acts
  M: { on: (s) => s.size > 0, go: (s) => { s.cam = { c: 9, h: 1 }; report(s); } },
  N: { on: (s) => s.size > 0, go: (s) => { s.cam = { c: 7, h: 1 }; report(s); } },
  R: { on: (s) => s.size === 1, go: (s) => { s.size = 2; if (s.cam && s.lq) report(s); else if (s.cam) s.bigger = true; } },
  r: { on: (s) => s.size === 2, go: (s) => { s.size = 1; } },
  A: { on: () => true, go: (s) => reissue(s, 1, false, true) },
  C: { on: () => true, go: (s) => reissue(s, 0, false, true) },
  L: { on: (s) => s.mint === null, go: (s) => reissue(s, s.filter, true, false) },
  Q: { on: () => true, go: (s) => {
    s.cell = s.cell.map((c) => (c === "r" ? "c" : c === "q" ? "x" : c));
    s.hasPlanned = false; s.standing = false;
    if (s.frame && s.look !== null) s.look = null;
    s.relClear = true; send(s, "relinquished"); s.lastRelUntiled = s.look !== null;
  } },
  S: { on: (s) => s.size > 0, go: (s) => { fit(s, 10); s.sv = true; } },
  Z: { on: (s) => s.size > 0, go: (s) => { s.size = 0; } },
  z: { on: (s) => s.size === 0, go: (s) => { s.size = 1; } },
  // the session's own events
  k: { on: (s) => s.mint !== null, go: (s) => { s.look = { current: true }; s.second = s.mint.second; s.mint = null; } },
  X: { on: (s) => s.mint !== null && s.mint.second, go: (s) => reissue(s, s.filter, false, false) },
  D: { on: (s) => s.second, go: (s) => { s.second = false; s.fitted = false; s.lq = null; } },
  W: { on: (s) => s.wait !== null, go: (s) => plan(s, s.wait) },
  B: { on: (s) => s.look !== null && s.look.current, go: (s, V) => { s.rows = true; ingest(s, DATA[s.filter], V); } },
  E: { on: (s) => s.look !== null, go: (s) => lookEnds(s, true) },
  F: { on: (s) => s.look !== null, go: (s) => lookEnds(s, false) },
  t: { on: (s) => s.cell.includes("q"), go: (s, V) => { const i = s.cell.indexOf("q"); s.cell[i] = "r"; ingest(s, i, V); } },
  T: { on: running, go: (s) => { const i = s.cell.findIndex((c) => c === "q" || c === "r"); s.cell[i] = "w"; if (!running(s)) emit(s); } },
  U: { on: running, go: (s) => { s.cell = s.cell.map((c) => (c === "q" || c === "r" ? "w" : c)); emit(s); } },
  f: { on: running, go: (s) => { const i = s.cell.findIndex((c) => c === "q" || c === "r"); s.cell[i] = "s"; s.failed = true; if (!running(s)) emit(s); } },
};
const USER = new Set(["M", "N", "R", "r", "A", "C", "L", "Q", "S", "Z", "z"]);
const step = (s, e, V) => { const n = clone(s); EV[e].go(n, V); return n; };
function verdict(s) { // the complete sentence with a tile of the shown view never asked for, or asked for and not whole
  if (s.status !== "complete") return null;
  const v = view(s);
  if (v === null) return null;
  const never = range(v).some((i) => s.cell[i] === "n");
  const notWhole = range(v).some((i) => s.cell[i] !== "w");
  if (!never && !notWhole) return null;
  const kind = s.nosize ? "no size at the fit" : s.bigger ? "enlarged with no area last asked for" : s.sv ? "a saved view written where the app writes none" : s.pending ? "moving: the wait not over" : "FALSE COMPLETE";
  return { kind, never };
}
const run = (order, from, V) => { let s = from; for (const e of order) { if (!EV[e].on(s)) return null; s = step(s, e, V); } return s; };
const open = () => { const s = fresh(); reissue(s, 0, false, false); return s; };
const openSaved = () => { const s = open(); fit(s, 10); return s; }; // the app writes the saved view in the same turn as the opening's call
const STARTS = {
  "an open, the look not yet issued": open(),
  "an open with a saved view": openSaved(),
  "a first open filled and complete": run(["k", "B", "E", "U"], open(), "built"),
  "an Apply pressed over it": run(["k", "B", "E", "U", "A"], open(), "built"),
  "a Clear issued over it": run(["k", "B", "E", "U", "C", "k", "D"], open(), "built"),
};
const RESTS = [["k", "D", "W", "B", "E", "U"], ["k", "B", "D", "E", "W", "U"], ["k", "D", "B", "E", "U", "W"], ["U", "W", "k", "D", "B", "E"], ["k", "D", "B", "W", "U", "E"], ["k", "D", "t", "B", "U", "W", "E"]];
const looked = (p, s, b) => p !== "B" || !b.done;
function rest(s, order, V) { // let every running thing end, in one fixed order of preference; one batch for each look
  const b = { done: false };
  for (let n = 0; n < 200; n += 1) {
    const e = order.find((p) => EV[p].on(s) && looked(p, s, b) && !(p === "E" && !b.done && s.look !== null && s.look.current));
    if (!e) return s;
    if (e === "k") b.done = false;
    if (e === "B") b.done = true;
    s = step(s, e, V);
  }
  throw new Error("an endless run of plans");
}
function orders(V) {
  const alphabet = ["W", "B", "E", "U", "t", "M", "R", "A", "C", "Q", "k", "D"];
  let tried = 0; let possible = 0; const hits = new Map(); let example = null;
  for (const [name, from] of Object.entries(STARTS)) {
    const go = (s, path) => {
      if (path.length >= 3) {
        possible += 1;
        for (const r of RESTS) {
          const e = rest(s, r, V);
          const v = verdict(e);
          if (v) { hits.set(v.kind, (hits.get(v.kind) ?? 0) + 1); if (v.kind === "FALSE COMPLETE" && (example === null || path.length < example.path.length)) example = { from: name, path: path.slice(), rest: r.join("") }; }
        }
      }
      if (path.length === 5) return;
      for (const e of alphabet) { tried += 1; if (EV[e].on(s)) { path.push(e); go(step(s, e, V), path); path.pop(); } }
    };
    go(from, []);
  }
  return { tried, possible, hits, example };
}
function closure(V, maxUser, users, cap) { // every interleaving of the session's own events with at most maxUser acts of the user
  const seen = new Map(); let layer = [];
  for (const [name, s] of Object.entries(STARTS)) { const key = JSON.stringify(s); seen.set(key, 0); layer.push([s, 0, name]); }
  const hits = new Map(); const first = new Map(); let states = 0; let capped = false;
  while (layer.length > 0) {
    const next = [];
    for (const [s, u, path] of layer) {
      states += 1;
      const v = verdict(s);
      if (v) { const k = v.kind + (v.never ? ", never asked for" : ", asked for and not whole"); hits.set(k, (hits.get(k) ?? 0) + 1); if (!first.has(k)) first.set(k, path); }
      for (const e of Object.keys(EV)) {
        if (USER.has(e) && (u >= maxUser || !users.includes(e))) continue;
        if (!EV[e].on(s)) continue;
        const n = step(s, e, V);
        const nu = u + (USER.has(e) ? 1 : 0);
        const key = JSON.stringify(n);
        if (seen.has(key) && seen.get(key) <= nu) continue;
        if (seen.size >= cap) { capped = true; continue; }
        seen.set(key, nu);
        next.push([n, nu, path + " " + e]);
      }
    }
    layer = next;
  }
  return { states, hits, first, capped };
}
const show = (m) => (m.size === 0 ? "none" : [...m].map(([k, v]) => k + " " + v).join("; "));
let fail = 0;
for (const V of ["built", "base", "m2", "m3", "m6", "m8"]) {
  const o = orders(V);
  const n = o.hits.get("FALSE COMPLETE") ?? 0;
  console.log("orders of three to five | " + V + " | tried " + o.tried + ", possible " + o.possible + ", each to rest in " + RESTS.length + " ways | FALSE COMPLETE " + n + " | all: " + show(o.hits) + (o.example ? " | shortest: " + o.example.from + ", " + o.example.path.join(" ") + ", then " + o.example.rest : ""));
  if (V === "built" ? n !== 0 : n === 0) fail += 1;
}
for (const [V, u, users] of [["built", 3, "MNRrACLQZz"], ["built", 2, "MRACLQSZz"], ["base", 2, "MNRrACLQ"], ["m6", 2, "MNACQ"], ["m8", 2, "MNACQ"]]) {
  const c = closure(V, u, users.split(""), 4000000);
  const n = [...c.hits].filter(([k]) => k.startsWith("FALSE COMPLETE")).reduce((a, [, v]) => a + v, 0);
  console.log("every interleaving | " + V + " | at most " + u + " acts of " + users + " | states " + c.states + (c.capped ? ", CAPPED" : ", closed") + " | FALSE COMPLETE " + n + " | all: " + show(c.hits));
  for (const [k, p] of c.first) console.log("     first of " + k + ": " + p);
  if (V === "built" ? n !== 0 || c.capped : n === 0) fail += 1;
}
console.log(fail === 0 ? "MODEL: none in the built session besides the kinds named; every changed session shows one" : "MODEL: " + fail + " lines not as expected");
process.exit(fail === 0 ? 0 : 1);
```

**r-06-compare.mjs**, sha256 f50b913736ea9789173f2a3ead6869229cc9aaabd7b49eabc3809f07bd105c12

```js
// compare.mjs <log> <expected names, comma separated, or none>: the failing tests of a verbose log against the form's list
import { readFileSync } from "node:fs";
const [log, want] = process.argv.slice(2);
const text = readFileSync(log, "utf8").replace(/\u001b\[[0-9;]*m/g, "");
const lines = text.split("\n");
const name = (l) => (/cameraFitted is true for the batch/.test(l) ? "U1" : (l.match(/fit after a move, (P\d):/) ?? [])[1] ?? l.trim());
const pass = [...new Set(lines.filter((l) => /^\s*✓ /.test(l)).map(name))];
const failed = [...new Set(lines.filter((l) => /^\s*× /.test(l)).map(name))].sort();
const expected = want === "none" ? [] : want.split(",").sort();
const missing = expected.filter((n) => !failed.includes(n));
const more = failed.filter((n) => !expected.includes(n));
console.log(log.split("/").pop() + " | " + lines.filter((l) => l.startsWith("rc=")).join(",") + " | failed: " + (failed.join(" ") || "none") + " | expected: " + (expected.join(" ") || "none") + " | expected and not failed: " + (missing.join(" ") || "none") + " | failed beyond: " + (more.join(" ") || "none") + " | passed " + pass.length);
console.log("     of the nine, passed: " + pass.filter((n) => /^(P\d|U1)$/.test(n)).sort().join(" "));
console.log(missing.length === 0 && more.length === 0 ? "AS PREDICTED" : missing.length === 0 ? "THE NAMED SET FAILS, AND MORE" : "NOT AS PREDICTED");
process.exit(missing.length === 0 ? 0 : 1);
```

**r-08-msgs.mjs**, sha256 4325a5b34b11ab177f6cb421a7ed125a5423136ac688ae4b802a79f47dcaea67

```js
// msgs.mjs <log>: each failing test's assertion messages, from the detail part of a verbose log
import { readFileSync } from "node:fs";
const lines = readFileSync(process.argv[2], "utf8").replace(/\u001b\[[0-9;]*m/g, "").split("\n");
let who = "";
const out = new Map();
for (const l of lines) {
  if (/^\s*FAIL /.test(l)) who = /cameraFitted is true/.test(l) ? "U1" : (l.match(/, (P\d):/) ?? [])[1] ?? l.trim();
  else if (who && /^(AssertionError|Error|TypeError)\b/.test(l)) { const a = out.get(who) ?? new Set(); a.add(l.trim()); out.set(who, a); }
}
for (const [k, v] of [...out].sort()) for (const m of v) console.log(k + " | " + m.slice(0, 260));
console.log("tests with messages " + out.size);
```

# Files read

**Piece checkout, D:/wt/fit-build-1223**
- Whole: the diff BASE...HEAD; `frontends/shell/src/residency/candidateArmSession.fitAfterMove.test.tsx`; `frontends/shell/src/streaming/debounce.ts`.
- Nearly whole: `frontends/shell/src/residency/candidateArmSession.ts`; `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md`.
- In part: `frontends/shell/src/canvas/WorkingCanvas.tsx`, `WorkingCanvas.wiring.test.tsx` and `viewportBbox.ts`; `frontends/shell/src/streaming/tileViewportStreamManager.ts`; `frontends/shell/src/residency/residencyStatus.ts`; `frontends/shell/src/App.tsx`; `KNOWN-LIMITATIONS.md`; `.gitattributes`.

**MAIN, D:/wt/read-main-c3428b43**
- Whole: the form; the rulings ADV-2026-12-23-13 and -16; the worker's three reports; the joined list; both form gates; the narrow read; the architect's paper on the mechanism; the tester's run report of 2026-12-22.

**D:/wt-data/fit-build-1223/w**
- Whole or in part: w-02, w-03, w-05a, w-05b, w-06a, w-06b, the w-08 set, the w-10 set, w-18, w-20 to w-23, w-26, w-27, w-31a, w-31b, w-32 to w-36, w-45a, w-45b, w-46, w-47.

**Also:** `D:/wt-data/tools/floor.sh`, whole.

# Departures

- Five outputs were longer than the tool shows. Each was read again, narrowed. No saved copy was opened.
- One short read-only script was given inline to node and not in a file. It wrote `r-03-session-code.txt`, the session's lines without comments, for my own reading.
- The checks of the runs' logs, the porcelain and the diffs were typed commands and not one script.

# The end

Floor check, exit 0:

```text
/c above floor
/d above floor
```

HEAD of the piece checkout is 1ebb48a2ac20dbeb04558a3175f4d9d55f356ab2. Its final porcelain is empty and `diff --exit-code HEAD` exits 0. The MAIN checkout's porcelain is empty. All nine holds are released, and nothing of mine runs.

No call was refused.

---

*Filed by the custodian: the reviewer's build gate of the fit after a move, at 1ebb48a2a, whole, as it arrived (62030 bytes, sha256 c2b45a024cd2a1315c7fd8e3215615d4197f0c474c76338f24ef44b0e7f73142). By the facts script and the logs its nine runs are there, one green and eight red as it says, and the tree it changed is clean again at the head.*
