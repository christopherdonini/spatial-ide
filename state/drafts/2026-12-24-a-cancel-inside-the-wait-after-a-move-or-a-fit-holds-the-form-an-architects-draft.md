A CANCEL INSIDE THE WAIT HOLDS, THE FORM, A DRAFT: characters about 21,000 (an estimate, no counting tool); claims 4; orders of events walked 22, left untrue 3 (11 and 17 as today, 22 narrow and new); tests 4, mutations 4, existing tests changed 1; product lines about 16 (1 of code); strings changed 0; for the advisor 5, for the human 0

The fault can happen as described, by reading. It needs a press within 120 ms of the last change of the view, while something is still loading. If nothing is loading, there is no Cancel button. Nothing was run, so every outcome below is a prediction.

=== FORM ===
# frontends/shell: a Cancel pressed inside the wait after a move or after the automatic fit holds — full form, class (a), all four gates

*Node: `a-cancel-inside-the-wait-after-a-move-or-a-fit-does-not-hold`. Drafted by the architect agent on the custodian's brief, by reading at 5bbe124e3e9612bc65b9dbaaecc07f22c783eb9d (code) and main 6b11ca2c4e8a43a0d6dca83049203bf21471374a (records). Nothing was run; every outcome is a prediction. Committed before any code; append-only. §10 opens empty. Branch: `cut/a-cancel-inside-the-wait`.*

**Base:** main after pull request 485 has merged. Its full commit id, filled by a line of record before the first commit of code: ____. The facts of §0 are read again there. A fact that no longer holds stops the piece.

Shell paths are under `frontends/shell/src/`. "Session" is `residency/candidateArmSession.ts`. "The wait" is the session's `debounced`: 120 ms, the last box wins. "Plan" is one run of `handleViewportChange` that asks for tiles. "Look" is the first load of an open, an Apply, a Clear or a Colour by. "Frame" is the tile grid, fixed when the first look of an open ends. "Press" is a press of Cancel.

## §0 Disclosure

**Authority.** ADV-2026-12-23-16 item 4 (the node, graded S3 by reading); docs/01 principle 7 (every operation can be cancelled) and principle 8; ADR-028 Amendment 2 (a) and (c); ADR-006 class 1. Full gating by `governance/AUTONOMY.md` §21a: a cancellation guarantee is touched. No code before both form gates and the advisor's word on its order.

**What a user sees**

| Case; Cancel is pressed within the wait | Today | After |
|---|---|---|
| After a pan or a zoom, while other parts still load | "Filling stopped …", then filling starts again by itself | "Filling stopped …" stands until the user changes the view or asks anew |
| After the automatic fit that replaced a move | the same | the same as above |
| On a first open whose first load still runs, after a move | "Tile filling stopped … first data load is still running …"; if that load ends inside the wait, filling starts by itself | the load runs on, as the line says; when it ends the line reads "Filling stopped …" and nothing more is asked |
| After a filter's Apply, after a move | as the first or the second row | the same as the first row; the filter stays applied |
| After a new Colour by column, after a move | as the first row | the same as the first row; the colours stay applied |
| After a part had brought rows and was stopped | filling starts by itself, and the line can speak of the render budget | "Filling stopped …" stands; the rows stay on the map |

**Facts read in the code**
1. `relinquishFill` stops the running tiles, drops the queued ones, stops the look if a frame exists, sets `hasPlanned` false and `relinquishClearPending` true, and sends the stopped sentence. It touches neither `debounced` nor `pendingViewportChange`.
2. When the wait ends, `handleViewportChange` plans if a frame exists. Finding `relinquishClearPending`, it sends `candidate-fill-progress`, which removes the stopped sentence. This is the fault.
3. In `ingestAndMaybeEstablishFrame` a fit starts the wait if `hasPlanned || pendingViewportChange`. A press leaves the second one true, so a fit after the press can start the wait again.
4. Both Cancel buttons (the Filter section, the Jobs row) call `handleCancelScan` in `App.tsx`, which calls `relinquishFill` only while a look or a tile is outstanding.
5. The session already has the helper `cancelViewportDebounce()`. It ends the timer and clears the flag together. An Apply or a Clear (`cancelPendingViewportChange`), `reissueUnrestricted` and `stop` use it.
6. When a look ends, the session plans the shown view only if `!relinquishClearPending`. So a Cancel already holds there.
7. `nextResidencyStatus` lets neither a within-budget nor an over-budget event replace the stopped sentence.

**Where the pattern comes from.** The reuse index holds no prior art for this, asked three times. The pattern is our own: facts 5 and 6.

**How often it can be met.** The window is 120 ms. A hand moves the pointer from the map to the button more slowly, so after a move it takes the keyboard or a second pointer. After the automatic fit, which comes unannounced, it takes chance alone. No figure is claimed.

## §1 Claims

May be said when §4 and §5 hold:

- **C1.** A press inside the wait drops the waiting view: no tile is asked for until the user changes the view or asks anew. *False if* a tile request follows the press with neither of these before it (order 17 excepted).
- **C2.** The stopped sentence stands for as long. No complete sentence comes while a tile of the shown view is not whole. *False if* another sentence replaces it with no new act.
- **C3.** Where a frame exists when its wait ends, a move after the press is planned once, for the new view, also when it is made inside the old wait. *False if* no plan or two plans follow.
- **C4.** On a first open the running load is not stopped, and the fit it brings starts nothing after the press. *False if* a plan follows the fit.

May not be said: anything about speed or how fast a Cancel is felt (docs/08, ADR-018); macOS or Linux; that Cancel stops the first load of an open; that a hand can or cannot meet the window.

**What a Cancel means, for the user:** *Cancel stops filling the map for the view on the screen; filling starts again when you move or zoom the map, or when you apply or clear a filter, colour by another column, or open a file.* This is the rule of the piece, not a string of the app.

**What can start filling, one by one**

| What | After a press, with this piece |
|---|---|
| a wait still open | dropped: `cancelViewportDebounce` |
| a fit that comes after the press | starts nothing: both terms of fact 3 are false |
| the first load's own plan at its end | nothing (fact 6), as today |
| a map made larger | after a pan or zoom, it asks for the larger view, as today: the view changed. After a fit or an applied saved view, it asks nothing |
| a pan, a zoom, Zoom to layer or to selection | asks |
| Apply, Clear, a card change, Colour by | a new first load, which asks |
| close, open, reopen | a new session, which asks for its own view |
| `viewShown`, Save | nothing; neither plans |

Why not "the next move and nothing else": the other acts are requests of the user's own, and a map made larger shows ground they have not yet cancelled.

## §2 The change

### §2.1 Product code: one line, in the session

In `relinquishFill`, as its first statement, before `manager.relinquishOutstanding()`:

```ts
cancelViewportDebounce();
```

- **Why there.** It is the one place both buttons reach and the place where the rule of a Cancel lives. The helper keeps timer and flag together.
- **Not in `App.tsx`:** the session owns the wait, and any other caller would miss it.
- **Not a test when the wait ends** (do nothing if a Cancel stands): that would also swallow the user's next move, which must fill.
- **Not `pendingViewportChange = false` alone, nor `debounced.cancel()` alone:** the first leaves the timer, the second lets a later fit start the wait again.

**A move made before the press and never planned is lost, on purpose.** Its view is on the screen and is not asked for. The line says how many features are loaded and that the rest of the view was not. That is true, but for order 22.

No change in `App.tsx`, the canvas, the tile manager, `debounce.ts`, `residencyStatus.ts`, any constant or any string.

### §2.2 Comments in the session, same commit

1. The interface doc of `relinquishFill`, last paragraph (begins "It does not stop the plan of a fitted view that is waiting"): replaced by "It also drops a view that waits to be planned, a move's or a fitted view's (`cancelViewportDebounce`): the next change of the view, or a new look, plans. Known and left: a move made after this call, while no tile frame exists, is not planned if its wait ends before the look does."
2. At the fit in `ingestAndMaybeEstablishFrame`, the sentence that begins "A Cancel (`relinquishFill`) inside that wait does not stop it": replaced by "A Cancel (`relinquishFill`) inside that wait drops it. After a Cancel both terms below are false, so a fit that comes later starts nothing."
3. The doc of `pendingViewportChange`: `relinquishFill` joins the list of the callers of `cancelViewportDebounce`.

### §2.3 Every order of events

"Stopped" is "Filling stopped …"; "stopped, load runs" is "Tile filling stopped … still running and Cancel does not stop it."

| # | Order | Requests after the press | Sentence; is it true |
|---|---|---|---|
| 1 | press with no wait open, tiles loading | none | stopped; true; as today |
| 2 | press inside the wait of a pan or zoom, frame exists | none (today: one plan) | stopped; true |
| 3 | press at the wait's end | the two are separate tasks: press first is order 2, plan first is order 4 | true |
| 4 | press after the plan | none; its tiles are stopped, as today | stopped; true |
| 5 | press inside the wait of the automatic fit after an Apply or a Clear, look running or tiles loading | none (today: one plan); the look is stopped | stopped; true |
| 6 | first open, no frame: move, press in its wait, then the first rows, the fit, the look's end | none; the look runs on | stopped, load runs; at the end stopped, with a fresh count; true |
| 7 | first open: move, first rows and the fit, press in the fit's wait | as 6 | as 6; true |
| 8 | first open: press, then a move whose wait ends before the look does | none, not even at the look's end; the next move asks. As today, left (§2.4) | as 6; true, a word stands |
| 9 | Apply, a move, press before the first rows, frame exists | none; the look is stopped | stopped, 0 features; true. The next move is planned; its first rows fit the map and the fitted view is filled, as today |
| 10 | Colour by, a move, press | as 9, without a fit | stopped; true |
| 11 | press stops a part that had brought rows; later a move | none until the move | stopped; true. After the move the over-budget line can stand with parts held: **its reason is untrue; as today after any Cancel; left** (§2.4) |
| 12 | press, then the fit would come, frame exists | none: the look is stopped and its late rows are dropped | stopped; true |
| 13 | two presses | with a frame the button is gone after the first; without one the second repeats the sentence and drops a newer wait | true |
| 14 | press, then a move inside the old wait | one plan, of the new view | the stopped sentence goes when that plan runs; then nothing, then the view's own; true |
| 15 | press, then the map is made larger or smaller | larger after a reported view: one plan; after a fit or a saved view, or smaller: none | true |
| 16 | press, then Apply, Clear, a card change or Colour by | a new first load | cleared by `query-issued`; true |
| 17 | press while an Apply's request is on its way, frame exists | that load is not stopped; no plan follows its end | "stopped" while that load still delivers: **untrue inside one round trip; as today**; AUTONOMY §31, named in the session's comment already |
| 18 | press, then Save | none | unchanged; true |
| 19 | press, then close, open or reopen | the new session's own | the new session's; true |
| 20 | the file changes inside the wait, before or after a press | none: the session has ended | no loading sentence; the strip speaks; as today |
| 21 | press while the map is still moving (a drag in hand, a running zoom) | each later step is a new move and is planned after its wait | as 14; true. Left |
| 22 | press inside the wait, and the moved view was already loaded whole | none | "the rest of this view was not loaded", though there is no rest: **untrue, on the careful side**; today the waiting plan corrects it, after this piece the next move does |

No order reads complete with rows missing: after a press `hasPlanned` is false until a plan runs, and `isFillComplete` reads it first. No order leaves the map waiting without a word.

### §2.4 The two things the node carries, and what is left

- **The over-budget line after a Cancel: left and named.** `relinquishFill` marks a stopped tile that has rows as partial. ADR-028's note of 2026-12-22 on lost rows counts tiles stopped before their end in the over-budget latch. So the next plan reads "over budget", its first tiles run and the queued ones are held. With this piece that plan no longer comes by itself. It still comes at the next move. A repair changes the latch's rule and is a piece of its own.
- **The comment in `App.tsx` at the Cancel handler** ("let tiling resume on the next camera change"): made true by this piece where a frame exists. The file is not edited.
- **Left:** orders 8, 11, 17, 21 and 22.

### §2.5 The human's three rules (2026-12-17)

- "Opening a tool never moves the map.": not touched. No line writes the camera. Pressing Cancel in Activity's Jobs is not an opening.
- "Scrolling never changes a control that is not open.": not touched.
- "An operation says which records it will use, and how many when that is known, beside its button.": Cancel uses no records; the stopped sentence gives the count kept, as today.

### §2.6 Words

**No string the app shows changes.** The two stopped sentences are the human's rulings of 2026-09-05 and 2026-09-06 and stay to the byte.

Texts that become untrue. Both are fenced by the advisor after the build gates, from a clause table of each gate, and land in this pull request:

1. **`KNOWN-LIMITATIONS.md`, item 64, source comment** (its shown text stays). Verbatim, to be replaced: "(the exception: a Cancel pressed while a view waits to be planned, a move's or the fitted view that replaced it, leaves that wait running, and the view it then holds is planned when it ends, if a tile frame then exists)". Proposed: "(a view that waits to be planned when Cancel is pressed is dropped with its wait; a move made after the press is not planned either, if its wait ends before the first look does)".
2. **ADR-028**, the note of 2026-12-23 on the automatic fit. Verbatim, no longer true: "A Cancel pressed while the fitted view waits does not stop its plan if a tile frame exists when the wait ends, as a Cancel pressed just after a move does not." Nothing above is edited. A new dated note is appended at the end of the file. Proposed:

> **Trigger.** The note of 2026-12-23 on the automatic fit left one case: a Cancel pressed while a view waited to be planned did not stop that plan, and filling started again by itself. The piece `a-cancel-inside-the-wait-after-a-move-or-a-fit-does-not-hold` is the answer. **What changes.** A Cancel now also drops the view that waits to be planned, a move's or a fitted view's, and a fit that comes after the Cancel starts no plan. The stopped sentence then stands until a later change of the view is planned or a new first look begins. Where Amendment 2 (a) says that future planning is unaffected, it means the plans of later changes of the view and of new looks. **What does not.** What a Cancel stops otherwise, the first look of an open that it does not stop, the latch, the protection, the cover, the fit and the sentences are unchanged. **What is left.** A move made after the Cancel, while no tile frame exists, is not planned if its wait ends before the first look does; the next move is. After a Cancel stopped a tile that had delivered rows, the next plan can still read as over the render budget, because the latch counts such a tile. Where the view shown was already whole, the stopped sentence still says that the rest was not loaded, until the next plan. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** A tile request after a Cancel, with no later change of the view and no new look before it, reopens this as a defect.

**Stay true, not touched:** items 39, 68, 110 and 113; walkthrough rows L2 to L4 and AF4. L3 ("Filling resumes") becomes more exactly true. No walkthrough row is added: a hand cannot be asked to hit 120 ms.

## §3 Fixtures

- **Tests:** the rig of `residency/candidateArmSession.fitAfterMove.test.tsx` (`openRig`, `toTheFit`, `expectFilled`, `afterWait`), unchanged; two constants are added in the file: `V2 = box(0.3, -0.025, 1.7, 1.025)` and `V3 = box(0.6, -0.025, 2, 1.025)`.
- **App:** `H.parquet` of the run of 2026-12-22 (`state/consults/2026-12-22-apply-then-a-pan-before-the-first-batch-one-run-of-the-app-tester-report.md`), sha256 d87b65d811481e0d3ad764bc19fe91fe67af5f3237ce1dd254039825e2199f41, filter `k = 1`. It was chosen because after that Apply about 120 tiles load three at a time, so Cancel stands long enough. It is not in the repository. If it is missing or its hash differs, stop.
- **Portability (R3):** no branch by system. macOS and Linux are not run.

## §4 Tests and mutations

### §4.1 New, in `residency/candidateArmSession.fitAfterMove.test.tsx`, a second `describe` "a Cancel inside the wait holds", at the file's end

| Test | Steps | Asserts | Base | Red by |
|---|---|---|---|---|
| `cancel in the wait, H1: a move waiting when Cancel is pressed is not planned, and the stopped sentence stands` | scene rows 1 to 3; `settled(null, false)`; `reissue(F)`; `moveTo(V)`; `afterWait`; set-up: one plan, tiles held; `moveTo(V2)`; press; `afterWait` | no plan and no query after the press; nothing outstanding; no status event after the press's own; the words are the "Filling stopped …" sentence | red | MA, MD |
| `cancel in the wait, H2: on a first open, the fit that comes after the Cancel starts no plan` | as P5: `reissue(null, false)`; `moveTo(V)`; press; set-up: the event carries `untiledStreamStillRunning`; `lookBatch`; `expectFitSetup`; `lookEnd`; `afterWait` | no plan, no tile query; the words are "Filling stopped — showing 2 features …" | red | MA, MB, MD |
| `cancel in the wait, H3: a move inside the old wait is planned once, for the new view, and fills` | as H1 to the press; `moveTo(V3)` in the same turn; `afterWait` | exactly one plan after the press, of V3's box; then `drain`, `afterWait`, `drain`: the complete sentence, `notWhole()` empty, `flaws.tiles` empty | green | MC |
| `cancel in the wait, H4: a tile that had brought rows is stopped, and no over-budget sentence comes by itself` | scene rows 1 to 4; `settled(null, false)`; `toTheFit(rig, F)`; `deliver` rows 1 and 4 on tile 7:4 without an end; press; `afterWait` | set-up: that tile was cancelled and no plan ran before the press; then no plan, no `candidate-over-budget` event, stopped stands, row 4 still held | red | MA, MD |

H3 is green on the base by reading and guards the repair against doing too much. H1, H2 and H4 are shown red on the base before the product line is written.

### §4.2 Existing test that changes

**P8**, `fit after a move, P8: after a Cancel inside the wait, the complete sentence comes only when the fitted view is filled`, same file. The name stays; it is still what the test proves, and a merged form cites it.

| | Old | New |
|---|---|---|
| after the press and a full wait | one plan | no plan |
| the sentence then | `candidate-fill-progress` was the first event | the stopped sentence stands, no event |
| then | `drain`, filled | `moveTo` the box the canvas shows, `afterWait`: one plan; `drain`: `expectFilled`, and `flaws.tiles` empty from the press on |

Reason: it wrote down the behaviour this piece ends. Its recorded lines are replaced by MA with a fresh observation. The mutation they named (M8 of the earlier form) stays recorded at P1.

**Must stay green unedited:** P1 to P7; every other `candidateArmSession.*` file (none presses Cancel with a wait open, by reading), `App.jobs.test.tsx`, `App.layout.test.tsx`, `App.lateResult.test.tsx`, `App.streamFailure.test.tsx`; the whole shell suite. One that turns red is a stop, not an edit.

### §4.3 Mutations, exact, all in the session

- **MA:** in `relinquishFill`, delete `cancelViewportDebounce();`. Red: H1, H2, H4, P8.
- **MB:** there, replace it by `debounced.cancel();`. Red: H2.
- **MC:** in `onViewportChanged`, first line, add `if (relinquishClearPending) return;`. Red: H3, P4, P8.
- **MD:** in `relinquishFill`, replace it by `pendingViewportChange = false;`. Red: H1, H2, H4, P8.

Each is made, run, seen red by an assertion that is not a set-up line, recorded with its message and the commit, and taken back. The report gives each changed line. A mutation that stays green stops the piece.

## §5 Runs, predictions, stops

**The driver** starts from `drive.mjs` of the run of 2026-12-22, sha256 d4f395dec24779e2f94a58f3eddf9c8da4896f92add655dcf7534ceeafecde7c; its new hash is recorded. It adds a script in the page, not in the app, that (i) wraps `console.debug` and stamps each `[render-trace]` line `view-state` and `viewport_query` with the page's clock, (ii) records each text of `.residency-status` with the same clock, and (iii) clicks `button.filter-cancel` 40 ms after the chosen `view-state` line and stamps the click. The click is the page's own, so the run does not show what a hand can do.

- **Case M (a move).** Open, Apply `k = 1`, wait until at least one tile has ended and Cancel stands; one real wheel notch over the map; the press 40 ms after its `view-state` line.
- **Case F (the automatic fit).** Open, Apply, one wheel notch 72 ms after the Apply (as try z1 of that run); wait for the first tile request; the press 40 ms after the next `view-state` line that no wheel event preceded within 120 ms. That line is the fit's.

**Proof that the press fell inside the wait:** the button was there; the press is less than 120 ms after the last `view-state` line; no `viewport_query` with an area lies between that line and the press's 120 ms mark; the stopped sentence was seen.

**A try is void** if any of these fails, or if a `view-state` line or a change of the canvas's size comes in the 3 s after the press. At most six starts per case; too few valid tries is a stop.

| Run | When | Valid tries | Prediction |
|---|---|---|---|
| R1 | at the base, before any product line | 2 of M, 2 of F | in the 3 s after the press at least one `viewport_query` with an area, no `view-state` line before it, and the stopped sentence goes |
| R2 | at the head | 3 of M, 3 of F | no such request; the stopped sentence stands for 3 s. Then one wheel notch: requests follow. The end sentence is recorded, not predicted (order 11) |
| R3 | at the head, once each | `e2e:open-fills-fit-view`, `e2e:jobs`, `e2e:regression`, as `e2e/README.md` gives them | pass, unedited |

**Not run in the app:** the first open (the load must end inside 120 ms of the press; H2 carries it), Colour by, a resize after a press.

**What cannot invalidate:** any duration but the 120 ms order above.

**Stops, to the advisor:** R1 shows no request after a valid press (the fault is then not shown, and no code is written); R2 shows one; a complete sentence after a press with no new act; a suite of R3 fails; any need to change a second product file or a string.

## §6 Instruments

vitest, the driver of §5, `verify-test-claims`, `verify-cites`. No dev-only hook or product trace is added.

## §7 Estimate and ceilings (added plus removed, from the merge base)

| File | Estimate | Ceiling |
|---|---|---|
| `residency/candidateArmSession.ts` | 16, of them 1 of code | 28, of them 1 of code |
| `residency/candidateArmSession.fitAfterMove.test.tsx` | 130 | 200 |
| ADR-028's note, item 64's comment | 8 | 14 |

An overrun is class 8; this table is not edited. **Stop** at a second line of product code, a second product file, or 280 test lines.

## §8 Block on sight

1. Product code beside the one line of §2.1.
2. A test for a standing Cancel at the wait's end, or in `onViewportChanged`.
3. A string of the app changed, or a stopped sentence by a byte.
4. The first look of an open stopped by a Cancel while no frame exists.
5. A change to the over-budget latch, `markTilePartial` or `tilesEndedShort`.
6. A test edited that §4.2 does not name, or P8 renamed.
7. A line of ADR-028 above the new note edited, or a clause of the note that the code does not bear.
8. A claim of speed, or that the runs show what a hand meets.
9. The product line committed before R1 is recorded.

## §9 Order and gates

**Must have merged first:** pull request 485. **Never beside another piece that changes the session file.** Shared paths:

| Piece | Shared | Meaning |
|---|---|---|
| pull request 485 (a failed first look) | the session, ADR-028's end, KNOWN-LIMITATIONS | the base |
| a larger map asks by itself | the session, the same | **its test G5 and its order 10 state today's fault as the wanted result, and its mutation L10 is this piece's repair.** Whichever merges second carries the change. Proposed: this piece first, and that form's G5, order 10 and L10 are turned round before its commit |
| the covering piece | the session: it adds `cancelUnplacedRows()` in `relinquishFill` | none against it: after a Cancel it too asks nothing until the next plan |
| a failed load says its cause | the session, in the look's end | none |

If the larger map merges first, its G5 becomes a second changed test here, by an amendment before code: after a Cancel inside the wait, no plan and the stopped sentence stands.

**Steps.** 1. Two form gates: the reviewer, and an architect who did not draft this. 2. The form committed, the base line filled. 3. R1, recorded. 4. The tests, H1, H2, H4 and the new P8 red, H3 green. 5. The line and the comments; all green. 6. The mutations. 7. R2 and R3. 8. Two build gates. 9. The advisor fences the words of §2.6; they are committed. 10. Main taken in, a narrow read if a path was shared, and a closing amendment of references.

**Posture,** each text opened: (a) docs/09: changes nothing. (b) ADR-019 and ADR-020: change nothing; no new command, ticket or origin; fewer requests are made. (c) what the page may call and `capabilities/`: changes nothing.

**Not claimed:** that a Cancel stops the first load of an open; that a press outlasts a map that is still moving; that the over-budget line after a Cancel is right.

## §10 Amendments

(empty)
=== END OF FORM ===

**POINTS FOR THE ADVISOR**

1. **Order against the larger map.** That draft writes today's fault down as the result it wants, in its G5 and order 10. I recommend this piece first, because it is small, needs no word of the human's, and lets G5 be written right the first time.
2. **Order 22.** With a view that was already whole, "the rest of this view was not loaded" stands until the next move. Today the waiting plan corrects it. I recommend keeping the human's words and naming the case. The error is on the careful side and needs the same 120 ms.
3. **The over-budget line after a Cancel.** By reading, ordinary use reaches it with no timing: Cancel while a part has brought rows, then pan. These are the steps of walkthrough rows L2 and L3. I recommend a node of its own, with one run of the app before any design. The grade is yours.
4. **Order 8.** On a first open, a move made after Cancel is not asked for when the first load ends; the next move is. The line is true, so I left it out of this piece. I recommend a line on the same node or none.
5. **Words to fence after the build gates:** ADR-028's note and the clause in item 64's comment (§2.6). The note also reads one sentence of Amendment 2 (a), "future planning is unaffected", more narrowly. Please look at that clause first.

**For the human:** nothing.

**FILES READ**
- *In D:/wt/firstlook-a-1224:*
  - whole: `residencyStatus.ts`, `debounce.ts`, `candidateArmSession.fitAfterMove.test.tsx`, docs/09, `capabilities/default.json`;
  - the session, nearly whole;
  - in part: `App.tsx`, `WorkingCanvas.tsx`, `tileViewportStreamManager.ts`, `tileResidentSet.ts`, `renderTrace.ts`, `FilterPanel.tsx`, `package.json`, KNOWN-LIMITATIONS, ADR-028 (Amendment 2 and the notes from 2026-12-22 on);
  - by search or in part: docs/01, docs/08, `candidateArmSession.test.ts` and its sibling tests, the App tests, the walkthrough, the e2e folder;
  - ADR-019 and ADR-020: headings and decision lines only.
- *In D:/wt/read-main-6b11ca2c:*
  - whole: the preregistration template, the form of the fit after a move, ADV-2026-12-24-35 and -40, two tester reports (2026-12-22 and 2026-12-23);
  - in part: the narrow read (topic 4), ADV-2026-12-23-16, `governance/AUTONOMY.md` §21 to §22, the larger map's draft, the forms of the covering piece, of a failed load and of a failed first look, the human's message of 2026-12-17, PLAN.yaml.

**NOT READ:** the bodies of most tests in `candidateArmSession.test.ts` (I checked by search and by reading the Cancel blocks that none presses Cancel with a wait open); the full text of ADR-018, ADR-019 and ADR-020; the baseline arm's Cancel; the two drivers; the visible text of item 39 past its first lines.

**DEPARTURES**
- The character count is an estimate; I have no counting tool.
- The brief did not name the larger map's draft form. I read it in the named worktree because ADV-2026-12-24-35 rests on it. It is where the conflict of point 1 was found.
- The brief asks for a press by the driver. The form makes it a click by a script in the page, because a pointer's travel cannot be held to 40 ms, and says so.
- Several searches printed "Omitted long matching line" and were asked again more narrowly. Two results were too long and the tool saved a copy; neither copy was opened.
- The pieces open now are taken from the forms and rulings; a search of PLAN.yaml for nodes in progress found nothing under the words I tried.

REPORT PATH: state/drafts/2026-12-24-a-cancel-inside-the-wait-after-a-move-or-a-fit-holds-the-form-an-architects-draft.md

No call was refused.

---

*Filed by the custodian as it arrived, (30447 bytes, sha256 6d7a736b9ff2c3753d22addf2e4e7d87f1422a44e0801a2961e6594e2be505dd). A draft made by reading alone. No code before the advisor has ruled on it and on its order against the piece in which a larger map asks by itself.*
