# frontends/shell: a move after a Cancel during the first load is filled — full form, class (b), all four gates

*Node: `a-move-made-after-a-cancel-before-the-first-load-has-ended-is-not-filled`. Drafted by the architect agent on the custodian's brief, by reading at bc11dfd9c62dd7eab3c5211b8327e80c3175b089 (code) and 190e72e11 (records). Nothing was run; every outcome is a prediction. Committed before any code; append-only. §10 opens empty. Branch: `cut/a-move-after-a-cancel-during-the-first-load-is-filled`.*

**Base:** main after both Cancel pieces have merged: `a-cancel-inside-the-wait-after-a-move-or-a-fit-does-not-hold` and `over-budget-sentence-stays-up-through-a-fill`. Its full commit id, filled by a line of record before the first commit of code: ____. The facts of §0 are read again there. A fact that no longer holds stops the piece. Never beside another piece that changes the session.

**Gates and ruling** (the custodian's line, filled in before the commit). Both form gates read the draft of 28793 bytes: `state/consults/gates/2026-12-26-a-move-after-a-cancel-during-the-first-load-is-filled-form-gate-reviewer.md` and `state/consults/gates/2026-12-26-a-move-after-a-cancel-during-the-first-load-is-filled-form-gate-architect.md`, each PASS WITH NOTES. The pairs of both are taken in; where both named one place, one text stands. Ruled by ADV-2026-12-26-08 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-08-a-move-after-a-cancel-during-the-first-load-the-one-ruling-after-both-form-gates.md`).

Shell paths are under `frontends/shell/src/`. "Session" is `residency/candidateArmSession.ts`. "Look" is the untiled first load of an open, an Apply, a Clear or a Colour by. "Frame" is the tile grid, fixed when the first look of an open ends. "Wait" is the session's `debounced`, 120 ms. "Press" is a press of Cancel. "Plan" is one run of `handleViewportChange` that asks for tiles. "Move" is any change of the view that the map reports.

## §0 Disclosure

**Authority.** The node (S3, class (b)); ADV-2026-12-24-67 item 5; ADV-2026-12-26-01 item 6 (test E2). docs/01 principles 7 and 8; ADR-028 Amendment 2 (a) and (c); ADR-006 class 1. Full gating by `governance/AUTONOMY.md` §21a: a cancellation guarantee is touched. No code before both form gates and the advisor's word. The reading behind it: `state/consults/2026-12-26-a-move-after-a-cancel-during-the-first-load-is-not-filled-architect-read.md`.

**What a user meets**

| | Today | After |
|---|---|---|
| Open a file, press Cancel while its first load runs, move the map before that load ends | When it ends, the view on the screen is not asked for. "Filling stopped …" stands. The next move fills | When it ends, the view then on the screen is asked for and fills. The stopped sentence goes when the move is taken up |
| The same with no move | Nothing is asked for; "Filling stopped …" stands | the same |

The sentences of today are true. The fault is that the user's move is lost.

**Facts read in the code**
1. With no frame, `relinquishFill` drops the wait and leaves the look running. It sets `relinquishClearPending`; `emitResidencyRelinquished` sets `lastEmittedRelinquishedUntiled` when a look holds a handle, and sends "Tile filling stopped …".
2. At the end of a move's wait `handleViewportChange` calls `manager.onCameraChange`. With no frame it answers `no-frame`, and the line `if (outcome.kind !== "planned") return;` leaves. Nothing keeps the move. **This is the fault.**
3. At the look's end (`onTerminal` in `issueUntiledQuery`) the frame is made. `relinquishedReEmitted` sends "Filling stopped …" with a fresh count and clears `lastEmittedRelinquishedUntiled`.
4. The block after it plans the box the canvas shows, unless term (iii) `!relinquishedReEmitted`, term (vii) `!relinquishClearPending` or another term refuses.
5. So `lastEmittedRelinquishedUntiled` is true exactly while the sentence on a running load stands and that look has not ended.
6. `nextResidencyStatus` lets no within-budget or over-budget event replace a standing stopped sentence. `candidate-fill-progress` clears it.
7. `isFillComplete` needs `hasPlanned`, which only a plan sets.
8. The automatic fit goes into the wait only if `hasPlanned || pendingViewportChange`. With no move it starts nothing.
9. `reissueUnrestricted` drops the wait by `cancelViewportDebounce()` and clears both flags.
10. A Cancel does not stop the look of an open while no frame exists. That is the human's ruling (entry 35): the frame is anchored on that look.

**Prior art.** The reuse index holds none for "view change before tile grid exists replayed after first load" and none for "cancel latch cleared by next camera move" (asked by the custodian, 2026-12-26). The pattern is our own: facts 4 and 9.

## §1 Claims

May be said when §4 and §5 hold:
- **C1.** After the last press with no frame, a later move makes the view shown at the look's end be asked for, once, with no further act, where that look ends clean and leaves a frame, and the map has a size. *False if*, there, no plan or two plans follow that end (order 3: one, of the moved view, at the wait's end).
- **C2.** With no move after the press, nothing is asked for. *False if* a tile request follows with no later change of the view and no new look.
- **C3.** A press after that move holds. *False if* a tile request follows it with no later move and no new look.
- **C4.** No complete sentence comes over a view that was not filled. *False if* one comes while a tile of the shown view is not whole, except where the first look brought the whole file and the map holds it (the accepted rule of ADR-028's note of 2026-12-24 on the view shown).
- **C5.** Where the first look still runs at the end of the move's wait, no stopped sentence stands from then on, until a new press. *False if* one does. Where the wait ends after that look has ended, the piece changes nothing.

May not be said: anything about speed; macOS or Linux; that Cancel stops the first load of an open; that a view fills when that load fails.

**What a Cancel means, corrected for this piece:** *a Cancel ends the filling of the view that is on the screen when it is pressed. A later change of the view that the map reports is a new request and is asked for: after the ordinary wait where a tile grid exists, else when the first load has ended clean and left one.* The exception in §1 of the form on a Cancel inside the wait falls away. This is the rule of the piece, not a string of the app. The map does not report the automatic fit, nor an enlargement right after one (orders 6 and 19); whether that enlargement should count is for the form on a larger map.

## §2 The change

### §2.1 Product code: one place, in the session

In `handleViewportChange`, `if (outcome.kind !== "planned") return;` becomes:

```ts
if (outcome.kind !== "planned") {
  if (outcome.kind === "no-frame" && lastEmittedRelinquishedUntiled) {
    relinquishClearPending = false;
    lastEmittedRelinquishedUntiled = false;
    deps.onResidencyStatusChange?.({ kind: "candidate-fill-progress" });
  }
  return;
}
```

- **What it does.** The move ends the standing Cancel. From then on the open is as if nobody had pressed, and the existing block (fact 4) plans the shown view.
- **The guard** is `lastEmittedRelinquishedUntiled`, not `relinquishClearPending`. With the second alone, a move after a look that failed would empty the line with nothing running and nothing asked for (order 17).
- **It refuses no move.** The form on a Cancel inside the wait forbids a test for a standing Cancel at the wait's end, because such a test would swallow the user's move. This is the opposite: the move consumes the Cancel.
- **The block on `firstLookFailureStanding`** does not move: its sentence stays until a real plan.

No change in `App.tsx`, the canvas, the tile manager, `debounce.ts`, any constant or any string.

### §2.2 Comments, same commit
1. The interface doc of `relinquishFill`, the clause that begins "Known and left: a move made after this call": the move ends the Cancel, and the view shown at the look's clean end is planned. The clause on a view already whole stays.
2. The comment of term (vii), "a relinquish in the frameless window resumes at the next camera change".
3. The docs of `relinquishClearPending` and `lastEmittedRelinquishedUntiled`: each gains this second place where it is cleared, with no plan. The same for the comment above `relinquishClearPending = true` in `relinquishFill`, which names only the next fresh plan.
4. `residency/residencyStatus.ts`, the docs of `candidate-fill-progress` and `nextResidencyStatus`, and the clause in the doc of `residencyStatusText` on when `handleViewportChange` sends that event: a move with no frame clears the stopped sentence too.
5. At the new block, by `governance/AUTONOMY.md` §31: a press while no look holds a handle, inside the ticket's round trip, sets the latch and not the flag, so a later move is still lost. By reading, no button is drawn then on an open.

### §2.3 Not chosen
- *A new flag "moved since the press", read at the look's end:* new state to clear in three places, and "Tile filling stopped …" stays up after the move.
- *Compare the shown view with the one at the press:* the automatic fit alone would count as a move and break C2.
- *Keep the wait open until a frame exists:* changes opens in which nobody pressed.
- *Let Cancel stop the look, or make the frame early:* the human's ruling (fact 10).

### §2.4 Every order of events

All start on a first open with no frame. "Fill's own" is the sentence the fill gives at rest, as after any open.

| # | Order | Asked for | Sentence at rest | True |
|---|---|---|---|---|
| 1 | press, move on the empty map, fit, end | the fitted view, once | fill's own | yes |
| 2 | press with rows on the map, move, end | the moved view, once | fill's own | yes |
| 3 | as 2, the wait still open at the end | the moved view, at the wait's end; as today | "Filling stopped …" up to then, then fill's own | yes |
| 4 | press, several moves | the last view, once | fill's own | yes |
| 5 | press, a zoom, Zoom to layer or to selection, with rows | that view, once | fill's own | yes |
| 6 | press, no move | nothing; as today | "Filling stopped …" | yes |
| 7 | press, move, wait over, press | nothing | "Filling stopped …", fresh count | yes |
| 8 | press, move, press inside the wait | nothing | as 7 | yes |
| 9 | press, move, press, move | the last view, once | fill's own | yes |
| 10 | 2, then an Apply | the new look's end plans | fill's own | yes |
| 11 | 2, then a Clear | as 10 | fill's own | yes |
| 12 | 2, then a new Colour by, attributes not held | as 10; a waiting move is dropped, the shown view is planned | fill's own | yes |
| 13 | 2, then a new Colour by, attributes held | nothing of its own; as 2 | fill's own | yes |
| 14 | 2, then a refused Apply | a new look over the last reported view; its end plans | fill's own | yes |
| 15 | press, move, the look fails before any row | nothing; no frame | the failed-load sentence | yes |
| 16 | press, move, the look fails after rows | nothing until the next move | "… part of this view failed to load …" | yes; unfilled, and said |
| 17 | press, the look fails before any row with a geometry, a move | nothing; no frame | "Filling stopped …"; as today | yes |
| 17a | press, the look fails after such rows, a move | the moved view, at its wait's end: a frame exists; as today | "Filling stopped …" up to then, then fill's own | yes |
| 18 | press, move, the look ends clean with no geometry | nothing; no frame | none, as in an open with no press | nothing is claimed |
| 19 | press, the map made larger | a reported view: as 2; right after a fit: nothing | fill's own, or "Filling stopped …" | yes |
| 20 | press, move, the map made larger or smaller | the size shown at the end | fill's own | yes |
| 21 | press, move, the file changes or another opens | nothing; the session ends | none; the strip speaks | yes |
| 22 | a project with a saved view: press, move, end | the moved view, once | fill's own | yes |
| 23 | press, move, the look brought the whole file | the shown view, once | complete, once every tile is whole; today "the rest … was not loaded" | yes |
| 24 | press, move, the look goes over the render budget | as in an open with no press | the budget sentence, which the stopped one hides today | yes |
| 25 | press, move, the look fails before any row with a geometry, the wait still open | nothing; no frame; as today | "Filling stopped …" | yes |
| 26 | press, move, the look fails after such rows, the wait still open | the moved view, at the wait's end; as today | "Filling stopped …" up to then, then fill's own | yes |
| 27 | press, move, the look ends clean with no geometry, the wait still open | nothing; no frame; as today | "Filling stopped …" | yes |
| 28 | press, a move away and a move back to the view at the press | that view, once: a move is a later change of the view, wherever it ends | fill's own | yes |

**No order gives a complete sentence over a view that was not filled:** fact 7, which this piece does not touch.

### §2.5 The status bar, sentence by sentence

No sentence is reworded. When each is shown:

| Sentence | Worded by | No longer shown | Shown newly |
|---|---|---|---|
| "Tile filling stopped — showing N features already loaded; this view's first data load is still running and Cancel does not stop it." | the human's trim | from the end of a later move's wait | nowhere |
| "Filling stopped — showing N features already loaded; the rest of this view was not loaded." | approved by the human | at the look's end and after it, where a move followed the last press and its wait was over | nowhere |
| the empty line | — | nowhere | from the end of that wait until the fill rests or a sentence on the budget or on a failed load comes; in order 18, and where the map has no size, until a later act |
| "Showing all features in view. N features loaded, including any outside the view." | the advisor's, in the human's approved ADV-2026-12-06-14 | nowhere | when the view has filled: orders 1, 2, 4, 5, 9, 13, 19 (where the larger map is reported), 20, 22, 23, 28 |
| "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." | approved by the human | nowhere | in the same orders, where the plan could not ask for the whole view |
| "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." | approved, with a phrase of the human's | nowhere | order 16; and where a tile of the new plan fails |
| "The map couldn’t load data from this file. Reopen the file to try again." | the human | nowhere | order 15 |
| the same first sentence, then "To try again, open another file or project, then open this project again." | the first the human's, the second the advisor's | nowhere | order 15 in a project |
| "Showing N features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." | the advisor's, in the same approved message | nowhere | order 24: from the first load's next batch over the budget after that wait, or at its end; and at rest where the filled view is over the budget |
| that sentence with " Filling is paused until the next pan or zoom." or " Filling has finished for this view — the render budget is full; pan or zoom to see other areas." | approved by the human; the human's | nowhere | as the line above, where tiles still wait, or none does |
| "The map couldn’t load data for this view. Pan or zoom to try again."; the budget line with a total; the ceiling line of the other arm, "N of M features rendered — declared ceiling reached (MAX_RESIDENT_VERTICES)" | the human; the human's sight; its comment names no author | no change | no change |

### §2.6 Left, and named
- Order 16: after a look that failed with rows, the next move fills, as in an open with no press.
- Order 18, and a map with no size at the look's end: no plan and an empty line.
- The N in "Tile filling stopped …" is the count at the press and does not grow while rows arrive.
- A press with no move over a view already whole still says that the rest was not loaded.
- The case of §2.2 item 5.
- A map still moving when Cancel is pressed: the views it reports after the press now end the Cancel also with no frame, as they already did with one.
- A look that had passed the render budget before the move's wait ends: from then the line is empty until the look's next batch or its end, and does not say that parts are not drawn.
- A map made larger right after a fit: not reported, so it does not end the Cancel (order 19).

### §2.7 The human's three rules (2026-12-17)
- "Opening a tool never moves the map.": not touched; no line writes the camera.
- "Scrolling never changes a control that is not open.": not touched.
- "An operation says which records it will use, and how many when that is known, beside its button.": not touched; Cancel uses no records.

### §2.8 Words, fenced by the advisor after the build gates from a clause table of each

**1. ADR-028, a new dated note at the end;** nothing above is edited. It must say:
- the trigger: a move made after a Cancel, whose wait ended before the first look of an open did, was not planned;
- that such a move now ends the Cancel, and the view shown at that look's end is planned once, where the look ends clean and leaves a tile frame, the map has a size, and no further Cancel came;
- that the stopped sentence can therefore be cleared before a plan runs, and that no completeness is claimed by that (Amendment 2 (c) holds);
- that a Cancel with no later change of the view that the map reports, and one pressed after such a change, hold as before;
- what is left (§2.6); ADR-006 class 1; no wire change; no performance claim; Amendment 3's consequence 5;
- a reopen condition: after the last Cancel the map, which has a size, reports a view, the first look then ends clean and leaves a tile frame, and no plan asks for the view shown.

It narrows two passages by name, the first two below, and supersedes those of the two notes after them:
- **Amendment 2 (c)**, on the live-tense variant of the stopped sentence: "retires itself at that stream's own terminal". It can now go earlier, at the end of a later move's wait.
- **The note of 2026-12-24** on a failed first look, in "What is left": "Once a plan has run, or after a Cancel, a failed first look is told only in the session log". The note of 2026-12-25 already changed it for the strip and Problems. After a Cancel and a move whose wait is over, the status line tells the failure too (orders 15 and 16).
- **The note of 2026-12-23** on the automatic fit: "Where no tile frame exists when the wait ends, the clean end of the first look plans the shown view, as before, unless a Cancel came first." It now needs a Cancel after the last change of the view.
- **The note of 2026-12-26** on a Cancel that drops the waiting view, in "What is left": "A first look that still runs after the Cancel plans nothing at its end, as before." and "A move made after the Cancel, while no tile frame exists, is not planned if its wait ends before the first look does; a move made after that look has ended is, if the look left a tile frame." The same note's clause on how long the stopped sentence stands ("until a later view is planned, a new first look begins or the session ends") gains this one more end.

**2. `KNOWN-LIMITATIONS.md`, item 64, source comment** (its shown text stays). Untrue after: "a Cancel during the first look, after which no plan runs until the next pan or zoom", where that pan or zoom comes before the look ends; and "a move made after the press, while no tile frame exists, is not planned either, if its wait ends before the first look does".

**3. `KNOWN-LIMITATIONS.md`, item 113.**
- Its bullet that begins "If you press Cancel during the first load after an open, the status bar says that filling stopped" and goes on "and not that the load failed": true only where the map is not moved after the press. After a move the status bar does say that the load failed (orders 15 and 16).
- Its source comment says that a pan or zoom during the first load after an open, or during a later one while the map has loaded nothing since the open, "does not change what the status bar says of that load". After a Cancel it now does, in both. Its clause on the Cancel case after an Apply or a Clear needs the same limit as the bullet: no move after the press.

**Stay true, not edited:** items 7, 56, 68, 107 and 110; walkthrough rows L2 to L4. L4 says of the sentence on a running load that it is "sticky until the state resolves"; a move is now one way it resolves.

## §3 Fixtures
- **Tests:** the rig of `residency/candidateArmSession.fitAfterMove.test.tsx` (`openRig`, `moveTo`, `afterWait`, `drain`, `press`, `expectFilled`, `expectFitSetup`). Added in that file: the view `W = box(4.8, -0.025, 6.2, 1.025)`, a 4 to 3 box around row 3; a rig helper `lookFail(look)`, which ends a look with `ProducerFailed`, `engine.stream_failed`; and an optional last argument of the rig's `reissue`, handed to `reissueUnrestricted` as its options. No existing call changes. The look leaves row 3 out, so row 3 on the map proves that the view was asked for.
- **App, first choice:** `polygons-100k.parquet`, which the walkthrough's Part L uses, sha256 9ecd79242ac7d99e09f1989c8c124fd53dcd697689546ec6013949f806ca6043.
- **App, second choice:** `H.parquet`, sha256 d87b65d811481e0d3ad764bc19fe91fe67af5f3237ce1dd254039825e2199f41, not in the repository; only the runs use it. §5 says when it is taken. A missing file or another hash is a stop.
- **Portability (R3):** no branch by system. macOS and Linux are not run in the app.

## §4 Tests and mutations

### §4.1 New, in that file, a `describe` "a move after a Cancel during the first load" at its end

`plans()` counts `no-frame` calls too, so each test counts from the look's end. "Open" is `reissue(null, false)`.

| Test | Steps | Asserts | Base | Red by |
|---|---|---|---|---|
| `move after a Cancel, N1: a move made before the first load ends is planned at its end, and fills` | open; `lookBatch`; press; `moveTo(W)`; `afterWait`; set-up: no frame, no tile query; `lookEnd`; `drain`, `afterWait`, `drain` | one plan from the look's end on, of the shown box; `expectFilled`; `flaws.tiles` empty | red | NA, NC |
| `move after a Cancel, N2: where the fit replaced the move, the fitted view is planned` | open; press; `moveTo(V)` on the empty map; `afterWait`; `lookBatch`, which fits; `lookEnd`; `expectFitSetup`; drain as N1 | one plan, of the fitted box; `expectFilled` | red | NA, NC |
| `move after a Cancel, N3: a second Cancel after the move holds` | as N1 to `afterWait`; press; the look delivers row 3; `lookEnd`; `afterWait` | no plan and no tile query from the second press on; "Filling stopped — showing 3 features …" | green | NB |
| `move after a Cancel, N4: the stopped sentence goes when the move is taken up` | as N1, reading the words | after the press "Tile filling stopped …"; after the wait and right after `lookEnd` nothing; no `candidate-relinquished` event after the wait; complete at rest | red | NA, NC |
| `move after a Cancel, N5: a first load that then fails is told as failed` | open; press; `moveTo(V)`; `afterWait`; `lookFail` | "The map couldn’t load data from this file. Reopen the file to try again."; no plan | red | NA |
| `move after a Cancel, N6: a move after the load has failed leaves the stopped sentence` | open; press; `lookFail`; set-up: "Filling stopped …"; `moveTo(V)`; `afterWait` | no status event after the move; the same sentence | green | ND |
| `move after a Cancel, N7: a first load that ends inside the move's wait leaves the plan to the wait's end` | open; `lookBatch`; press; `moveTo(W)`; in the same turn `lookEnd`; then drain as N1 | right after `lookEnd` "Filling stopped …" and no plan; then one plan, of the moved box; `expectFilled` | green | NF |
| `move after a Cancel, N8: a first load that fails after rows is told as partly failed` | open; `lookBatch`; press; `moveTo(W)`; `afterWait`; `lookFail` | "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."; no plan | red | NA, NC |
| `a waiting move, E2: a new first load with the view kept drops it, and the load's end plans the shown view` | `settled(null, false)`; `moveTo(W)`; in the same turn `reissue(null, false, { keepCamera: true })`; `afterWait`; `lookBatch`; `lookEnd`; drain as N1 | no plan while the look runs; one plan from its end on, of the shown box; `expectFilled` | green | NE1, NE2 |

N3, N6, N7 and E2 are green on the base by reading: N3 and N6 guard against doing too much, N7 guards order 3, and E2 guards a line that no test guards today. The other five are shown red on the base before the product lines are written.

### §4.2 Existing tests
None is edited. **Must stay green:** P1 to P8 and H1 to H4 of the same file (H2 is the guard of C2); "U-FL2 (a)" and the two tests on "a frameless-bootstrap relinquish" in `candidateArmSession.test.ts`; LB3 in `candidateArmSession.loadFailed.test.ts`; K1 to K5 of the second Cancel piece; the whole shell suite. By reading, no existing test presses with no frame and then moves. One that turns red is a stop, not an edit.

### §4.3 Mutations, exact, all in the session
- **NA:** in `handleViewportChange`, delete the new inner `if` and its body.
- **NB:** in the block at the look's end, delete the terms `!relinquishedReEmitted &&` and `!relinquishClearPending &&` together; either alone still refuses. H2 goes red too.
- **NC:** in the new body, delete the line that sends `candidate-fill-progress`.
- **ND:** in the new condition, `relinquishClearPending` in place of `lastEmittedRelinquishedUntiled`.
- **NF:** in `handleViewportChange`, after `if (stopped) return;`, add `if (relinquishClearPending) return;`. Red in N7 at the plan after the wait. N1, N2, N4, N5 and N8 go red too, and so may tests of the first Cancel piece.
- **NE1:** in `reissueUnrestricted`, delete `cancelViewportDebounce();`. Red at "no plan while the look runs".
- **NE2:** there, `debounced.cancel();` in its place. Red at the one plan after the look's end.

They are run on this one file. Each is made, seen red by an assertion that is not a set-up line, recorded with its message and the commit, and taken back. The report gives each changed line. A mutation that stays green stops the piece.

## §5 Runs, predictions, stops

**Tests.** On the base: the new tests, five red and four green as §4.1 says. At the head: all green; then the mutations; then the shell's whole verify.

**App, one run at the base and one at the head,** two valid starts each. A start is a page reload and a fresh open. The driver starts from the one of the run of record on a Cancel after a move; its new hash is recorded. As soon as `button.filter-cancel` stands, it clicks it by the real mouse and then turns the wheel one notch over the map, away from the map's centre. It stamps with the page's clock each text of `.residency-status`, each coming and going of `button.filter-cancel`, each `view-state` line and each `viewport_query` that has an area. It prints whether the map's fit came before the press or after the move: the fit's `view-state` line has the target 0, 0 and a new origin, and the wheel's has not. No other act follows until rest.

**The file.** At the base `polygons-100k.parquet` is tried first, at most six starts. If fewer than two are valid, `H.parquet`, at most six. If fewer than two are valid there too, stop. The head uses the base's file, at most six starts. No record I read says how long the first load of either lasts.

**A start is valid** when all of these hold:
- "Tile filling stopped …" was seen after the press, and a `view-state` line that is not the fit's came after the press and before the look's end; where the driver cannot tell the two apart, the start is void;
- *both:* the gap is the time from the last such line, or from the fit's line where that came less than 250 ms after it (the fit then starts the wait again), to the first "Filling stopped …" after the press. A gap under 250 ms makes the start void: the look ended inside the wait (order 3), or the wait's timer may have been late;
- *base:* "Filling stopped …" came, and the gap is 250 ms or more;
- *head:* either no "Filling stopped …" came after the press, or it came with a gap of 250 ms or more. The second is a valid start that shows the fault: a stop, never a void;
- no change of the canvas's size, and the window stayed to the end.

A start that misses one is void and its report says which.

| Run | Prediction |
|---|---|
| R1, base, before any product line | "Filling stopped …" stands and no `viewport_query` with an area comes in the 10 s after it |
| R2, head | with no further act, area requests follow and no stopped sentence comes again. At rest on the first file: the complete sentence, or "… some areas were not loaded …" where the plan could not ask for all. On `H.parquet`: a budget sentence, because its unfiltered view was over the budget in the run of record |

**If a call answers that the page or the browser has been closed** (ADV-2026-12-25-21 item 4, paraphrased): before anything is stopped or started, the agent notes whether the app's process still runs, its exit code if it has ended, and whether the debugging port still answers; then it reports. Nobody opens a file in the app's own store or log folder for this. Each run's report says whether the window stayed to the end.

**No walkthrough row is added with this form.** No string is new, and the run and N1 to N8 carry the claim. Row L4 asks for the press in "a timing-tight window" and calls a miss no deviation. The report of R2 gives how long the first load ran after the press on each file; where a hand can press and then move inside it, a row of its own joins the walkthrough by a class 9 amendment before the build gates, else the closing amendment says that none does and why.

**What cannot invalidate:** any duration but the 250 ms order above.

**Stops, to the advisor:** R1 shows an area request in a valid start (the fault is not shown; no code is written); R2 shows none, or a "Filling stopped …" with a gap of 250 ms or more; a complete sentence before the first area request, or while `button.filter-cancel` stands, where its number is not the file's whole count (C4); no file gives two valid starts; the need for another product line, a second product file with code, or a string.

## §6 Instruments
vitest, the driver of §5, `verify-test-claims`, `verify-cites`, `verify-mutation`. All are assertions; nothing is measured against docs/08. No dev-only hook or trace is added.

## §7 Estimate and ceilings (added plus removed, from the merge base)

| File | Estimate | Ceiling |
|---|---|---|
| `residency/candidateArmSession.ts` | 30, of them 9 of code (8 added, 1 removed) | 44, of them 9 of code |
| `residency/residencyStatus.ts`, comments alone | 4 | 8 |
| `residency/candidateArmSession.fitAfterMove.test.tsx` | 175 | 240 |
| ADR-028's note | 3 | 6 |
| `KNOWN-LIMITATIONS.md` | 6 | 10 |

An overrun is class 8; this table is not edited. The comment of term (vii) stands on a line of code; a change of that comment alone counts as comment. **One stop:** a tenth changed line of product code, a line of code in a second product file, or more than 300 test lines.

## §8 Block on sight
1. Product code beside the block of §2.1.
2. A string of the app changed by a byte.
3. A move refused or dropped because a Cancel stands.
4. A tile request after a press with no later change of the view and no new look.
5. The first look of an open stopped by a Cancel while no frame exists, or a frame made before that look ends.
6. A complete sentence over a view that no plan asked for, but for the case C4 excepts.
7. The stopped sentence cleared by a move after the look has failed, while no tile frame exists.
8. An existing test edited.
9. A line of ADR-028 above the new note edited, or a clause of the note that the code does not bear.
10. A sentence shown newly that §2.5 does not list.
11. A claim of speed, or that the runs show what a hand meets.
12. A product line committed before R1 is recorded.

## §9 Order and gates

**Must have merged first:** both Cancel pieces.

| Piece | Shared | Meaning |
|---|---|---|
| after a Cancel a move fills the view | the session (`relinquishFill`), ADR-028's end | the base. It changes what a press does to stopped tiles; with no frame there are none |
| a larger map asks by itself | the session, ADR-028's end | its ask must go through the one wait and must not need `hasPlanned`. Otherwise an enlargement after a press with no frame is lost. Whichever merges second reads this |
| the covering piece | the session | it must not assume that no plan follows a press with no frame |
| several features | not read | its code is compared by path at the main-in |
| the release branch | nothing | nothing here touches it; whether the fault stands there was not read |

**Steps.** 1. Two form gates: the reviewer, and an architect who did not draft this; each with §2.5 as its own table. 2. The advisor's word. 3. The form committed, the base line filled, the facts read again. 4. R1, recorded. 5. The tests, five red and four green. 6. The block and the comments; all green. 7. The mutations. 8. The verify, then R2. 9. Two build gates. 10. The advisor fences the words of §2.8; they are committed. 11. Main taken in, a narrow read if a path was shared, a closing amendment of references.

**Posture:**
- docs/09: changes nothing.
- How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. The same requests go over the same channel, one plan more after a press and a move.
- What the page may call, and `capabilities/`: changes nothing.

**Open points,** each with the default this form takes:
- **O1.** If neither file's first load lasts long enough: stop to the advisor, who may order a file made for it or a project saved with a filter that matches late. Default: as said.
- **O2.** The note of 2026-12-26 holds three clauses this piece changes, not one. Default: the new note names all three (§2.8).
- **O3.** The larger map may be ready first. Default: the advisor sets the order; the second takes up the line of the table above.
- **O4.** An app suite beside the run of §5, such as `e2e:jobs`, which presses this Cancel. Default: none; the code path of an open with no press is unchanged.

## §10 Amendments

(empty)

### Amendment 1, 2026-12-26 (before any code; it names the base)

- **Line of record, the base:** `875eae48301cd4057a6c2ba728810f48991da146`, main at the merge of pull request 496 (`over-budget-sentence-stays-up-through-a-fill`). The piece's branch, `cut/a-move-after-a-cancel-during-the-first-load-is-filled`, starts there. The worker reads the facts of §0 again at it before the first edit and gives each in the build report: holds or not. One that does not hold stops the piece.

### Amendment 2, 2026-12-26 (class 9, scope addition by `state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-43-a-move-after-a-cancel-during-the-first-load-the-words-after-both-build-gates.md`, item 6: a row of the walkthrough joins the piece; written after both build gates and before the commit of words)

- **Where it comes from:** ADV-2026-12-26-08 item 4 leaves it to run R2 whether a row is owed. Run R2 shows that the first load runs on after the press long enough for a hand to press and then move, and both build gates say that a row is owed (`state/consults/gates/2026-12-26-a-move-after-a-cancel-during-the-first-load-is-filled-build-gate-architect.md`, answer 6; `state/consults/gates/2026-12-26-a-move-after-a-cancel-during-the-first-load-is-filled-build-gate-reviewer.md`, D3). The ruling takes the architect's row.
- **§2, its shape:** one new row, L4a, directly after row L4 of Part L in `frontends/shell/MANUAL-WALKTHROUGH.md`: 750 bytes without its line end, sha256 693ecd701fec06b8e052755d95f645e7fd1af43418d18c3bd4f13ae39517865e. No row above or below it is changed, and no string of the app.
- **§4, tests:** none and no mutation, since no code changes. What the row lets a person see is held by tests N1 and N2.
- **§5, unchanged:** every run, prediction and stop. **It would be invalid** if the row said something that the code at the head does not do, or if row L4's file were not the one on which the architect found that a drag of about half the map's height shows new ground. The reviewer's narrow read says both.
- **§7:** `frontends/shell/MANUAL-WALKTHROUGH.md` joins the piece's files: estimate 1 line, ceiling 2, added plus removed. The table above is not edited.
- **§8, one more sight:** a row that reads a miss as a deviation, or that says a run has shown a hand doing it. **§9:** the row goes into the one commit of words, step 10; the narrow read signs it.
- **What the ruling fences besides,** in that same commit: the note at ADR-028 (heading 184 bytes, body 3512 bytes), one passage of the source comment of item 64, the bullet and two clauses of the source comment of item 113 in `KNOWN-LIMITATIONS.md`, and four comments of the session file. Each fence was compared by script with the filed report it comes from; the one difference is the word the ruling names as the advisor's own.

### Amendment 3, 2026-12-26 (the closing amendment, class 1: references and figures only; pull request 502 at `cf2a042b12f83ab0e0451447d1a0c2bc918fc54d`)

No code and no test changes with this amendment. No row of §7, nor of Amendment 2, is over its ceiling.

- **The commits,** on the base `875eae48301cd4057a6c2ba728810f48991da146`: a183fe25c the block, its comments and its tests; bb7f2c6e7 the lines of the observed mutations; fcf25c28b main taken in at 9a0d6a34f; 59ad4c8ef the ruled words and row L4a; eb4491574 the note at ADR-028, one comment and row L4a after the narrow read; cf2a042b1 the last two texts, by its subject "docs: a move after a Cancel during the first load: row L4a and the note's last condition (a-move-made-after-a-cancel-before-the-first-load-has-ended-is-not-filled)". Both build gates read the range up to bb7f2c6e7.
- **The size,** added plus removed: 224 lines in 6 files from main at 9a0d6a34f: the session file 27 of 44, of them 9 of code; the status file's comments 6 of 8; the test file 180 of 240; the note 4 of 6; `KNOWN-LIMITATIONS.md` 6 of 10; the walkthrough's row 1, by Amendment 2.
- **The words:** ADV-2026-12-26-43 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-43-a-move-after-a-cancel-during-the-first-load-the-words-after-both-build-gates.md`), then ADV-2026-12-26-49 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-49-a-move-after-a-cancel-during-the-first-load-the-note-after-the-narrow-read.md`) and ADV-2026-12-26-52 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-52-a-move-after-a-cancel-during-the-first-load-both-offered-pairs-taken.md`), which replace the texts of the note and of row L4a.
- **The gates.** Architect: PASS WITH NOTES (`state/consults/gates/2026-12-26-a-move-after-a-cancel-during-the-first-load-is-filled-build-gate-architect.md`). Reviewer: PASS WITH NOTES (`state/consults/gates/2026-12-26-a-move-after-a-cancel-during-the-first-load-is-filled-build-gate-reviewer.md`). No finding blocked. The reviewer's narrow read at 59ad4c8ef: PASS WITH NOTES (`state/consults/gates/2026-12-26-a-move-after-a-cancel-during-the-first-load-is-filled-narrow-read-reviewer.md`). Its second narrow read, at eb4491574: PASS WITH NOTES (`state/consults/gates/2026-12-26-a-move-after-a-cancel-during-the-first-load-the-second-narrow-read-reviewer.md`); its two pairs are the last commit, which by ADV-2026-12-26-52 item 3 takes no further read, and a script showed that it changes those two places alone (`state/consults/gates/2026-12-26-a-move-after-a-cancel-during-the-first-load-the-last-words-worker-report.md`).
- **Run R1, more starts than §5 allows.** §5 allows at most six starts on each file. R1 made ten on `polygons-100k.parquet`: six void, with no press, by a fault of the driver; two that showed the fault but are not counted, since the canvas's size was not observed; two valid. `H.parquet` had six starts in that same first series, all void in the same way. None of the void starts says anything of the product.
- **Run R2, on the first file alone.** Two valid starts of two. §5 asks for the time the first load ran on after the press on each file; the second file was not measured.
- **An act §5 does not name.** Before the press the driver turned the real wheel over the Inspector, since the button stood below the window's edge. The press is therefore not at the button's first frame.
- **What proves what.** R2 proves the way from the button to the request for the area shown. That rows which the first load left out then come is proven by test N1, where the third row is one of them, and not by R2.
- **The row of the walkthrough** joined by Amendment 2, so the last sentence of §5 on a row that does not join falls away. No hand has done it yet.
- **The checks** at the head: every job of the eight runs is green. The two runs of Governance CI are green at their second attempt: at the first, GitHub refused the plan check its own requests with a rate limit, and no check of content failed (ADV-2026-12-26-07). No macOS job is owed, since no Rust, Cargo or workflow file changes. The runs: 51992813984 (Exposure scan, pull_request); 51992813975 (DCO sign-off, pull_request); 51992813996 (Ported notices, pull_request); 51992813985 (Product CI — shell, pull_request); 51992814046 (Governance CI — plan, queue, site, pull_request); 51992808210 (Ported notices, push); 51992808197 (Product CI — shell, push); 51992808207 (Governance CI — plan, queue, site, push).
- **Main since the base:** what main gained after 9a0d6a34f touches none of the piece's six files, so main was not taken in again.
