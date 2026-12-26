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
- **C4.** On a first open the running load is not stopped, and with no move made after the press the fit it brings starts nothing. *False if* a plan follows the fit with no such move.

May not be said: anything about speed or how fast a Cancel is felt (docs/08, ADR-018); macOS or Linux; that Cancel stops the first load of an open; that a hand can or cannot meet the window.

**What a Cancel means, for the user:** *Cancel stops filling the map for the view on the screen; filling starts again when you move or zoom the map, when you make the map larger after a move or a zoom, or when you apply or clear a filter, colour by another column, or open a file.* One exception, as today: while the first load of an opened file still runs, a move made after Cancel may not be filled; the next move after that load has ended is (order 8). This is the rule of the piece, not a string of the app.

**What can start filling, one by one**

| What | After a press, with this piece |
|---|---|
| a wait still open | dropped: `cancelViewportDebounce` |
| a fit that comes after the press | with no move made after the press it starts nothing: both terms of fact 3 are false. Once a later move was planned or waits, the fitted view takes its place and is asked for, as today (orders 9 and 23) |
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

1. The interface doc of `relinquishFill`, last paragraph (begins "It does not stop the plan of a fitted view that is waiting"): replaced by "It also drops a view that waits to be planned, a move's or a fitted view's (`cancelViewportDebounce`): the next change of the view, or a new look, plans. Known and left: a move made after this call, while no tile frame exists, is not planned if its wait ends before the look does; and where the view shown was already whole, the stopped sentence still says that the rest was not loaded, until the next plan."
2. At the fit in `ingestAndMaybeEstablishFrame`, the sentence that begins "A Cancel (`relinquishFill`) inside that wait does not stop it": replaced by "A Cancel (`relinquishFill`) inside that wait drops it. After a Cancel both terms below are false until the next change of the view or the next plan, so a fit that comes before that starts nothing."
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
| 17 | press while an Apply's request is on its way and an earlier load still runs, frame exists | that load is not stopped (the press reaches the one before it); no plan follows its end. A move that waits is dropped too; today it is planned | "stopped", with the count of the press, while that load delivers and after its end, until the next act: **untrue; as today**. The press must fall inside one round trip; AUTONOMY §31, named in the session's comment already |
| 18 | press, then Save | none | unchanged; true |
| 19 | press, then close, open or reopen | the new session's own | the new session's; true |
| 20 | the file changes inside the wait, before or after a press | none: the session has ended | no loading sentence; the strip speaks; as today |
| 21 | press while the map is still moving (a drag in hand, a running zoom) | each later step is a new move and is planned after its wait | as 14; true. Left |
| 22 | press inside the wait, and the moved view was already loaded whole | none | "the rest of this view was not loaded", though there is no rest: **untrue, on the careful side**; today the waiting plan corrects it, after this piece the next move does |
| 23 | first open: press, then a move, and the fit comes inside that move's wait | the fitted view takes the move's place: one plan if a frame exists when the wait ends, else none (order 8) | stopped, load runs; stopped at the load's end; it goes when that plan runs; true |
| 24 | first open: press, then the look fails | none | stopped, with a fresh count; true, but the failure is not told; as today |

No order reads complete with rows missing: after a press `hasPlanned` is false until a plan runs, and `isFillComplete` reads it first. No order leaves the map waiting without a word.

### §2.4 The two things the node carries, and what is left

- **The over-budget line after a Cancel: left and named.** `relinquishFill` marks a stopped tile that has rows as partial. ADR-028's note of 2026-12-22 on lost rows counts tiles stopped before their end in the over-budget latch. So the next plan reads "over budget", its first tiles run and the queued ones are held. With this piece that plan no longer comes by itself. It still comes at the next move. A repair changes the latch's rule and is a piece of its own.
- **The comment in `App.tsx` at the Cancel handler** ("let tiling resume on the next camera change"): made true by this piece where a frame exists. The file is not edited.
- **Left:** orders 8, 11, 17, 21, 22 and 24.

### §2.5 The human's three rules (2026-12-17)

- "Opening a tool never moves the map.": not touched. No line writes the camera. Pressing Cancel in Activity's Jobs is not an opening.
- "Scrolling never changes a control that is not open.": not touched.
- "An operation says which records it will use, and how many when that is known, beside its button.": Cancel uses no records; the stopped sentence gives the count kept, as today.

### §2.6 Words

**No string the app shows changes.** The two stopped sentences are the human's rulings of 2026-09-05 and 2026-09-06 and stay to the byte.

Texts that become untrue. Both are fenced by the advisor after the build gates, from a clause table of each gate, and land in this pull request:

1. **`KNOWN-LIMITATIONS.md`, item 64, source comment** (its shown text stays). Verbatim, to be replaced: "(the exception: a Cancel pressed while a view waits to be planned, a move's or the fitted view that replaced it, leaves that wait running, and the view it then holds is planned when it ends, if a tile frame then exists)". Proposed: "(a view that waits to be planned when Cancel is pressed is dropped with its wait; a move made after the press is not planned either, if its wait ends before the first look does)".
2. **ADR-028**, the note of 2026-12-23 on the automatic fit. Verbatim, no longer true: "A Cancel pressed while the fitted view waits does not stop its plan if a tile frame exists when the wait ends, as a Cancel pressed just after a move does not." Nothing above is edited. A new dated note is appended at the end of the file. Proposed:

> **Trigger.** The note of 2026-12-23 on the automatic fit left one case: a Cancel pressed while a view waited to be planned did not stop that plan, and filling started again by itself. The piece `a-cancel-inside-the-wait-after-a-move-or-a-fit-does-not-hold` is the answer. **What changes.** A Cancel now also drops the view that waits to be planned, a move's or a fitted view's, and a fit that comes after the Cancel starts no plan unless a later move was planned or waits. The stopped sentence then stands until a later change of the view is planned or a new first look begins. Amendment 2 (a) says that future planning is unaffected; this note reads that as the plans of later changes of the view and of new looks, and not the plan of a view reported before the Cancel. **What does not.** What a Cancel stops otherwise, the first look of an open that it does not stop, the latch, the protection, the cover, the fit and the sentences are unchanged. **What is left.** A move made after the Cancel, while no tile frame exists, is not planned if its wait ends before the first look does; a move made after that look has ended is. After a Cancel stopped a tile that had delivered rows, the next plan can still read as over the render budget, because the latch counts such a tile. Where the view shown was already whole, the stopped sentence still says that the rest was not loaded, until the next plan. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** A tile request after a Cancel, with no later change of the view and no new look before it, reopens this as a defect.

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
| `cancel in the wait, H2: on a first open, the fit that comes after the Cancel starts no plan` | as P5: `reissue(null, false)`; `moveTo(V)`; press; set-up: the event carries `untiledStreamStillRunning`; `lookBatch`; `lookEnd`; `expectFitSetup` (it needs the frame, which the look's end sets); `afterWait` | no plan, no tile query; the words are "Filling stopped — showing 2 features …" | red | MA, MB, MD |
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

Reason: it wrote down the behaviour this piece ends. Its recorded lines are replaced by MA with a fresh observation. The mutation they named (M8 of the earlier form) stays recorded at P1. Of that form, M1, M3, M5 and M8 no longer turn P8 red, and its C6 is superseded by C1 and C2 here.

**Must stay green unedited:** P1 to P7; every other `candidateArmSession.*` file (none presses Cancel with a wait open, by reading), `App.jobs.test.tsx`, `App.layout.test.tsx`, `App.lateResult.test.tsx`, `App.streamFailure.test.tsx`; the whole shell suite. One that turns red is a stop, not an edit.

### §4.3 Mutations, exact, all in the session

- **MA:** in `relinquishFill`, delete `cancelViewportDebounce();`. Red: H1, H2, H4, P8.
- **MB:** there, replace it by `debounced.cancel();`. Red: H2.
- **MC:** in `onViewportChanged`, first line, add `if (relinquishClearPending) return;`. Red: H3, P8. P4 stops too, but at its set-up line, and is not counted. Tests of other files that move after a Cancel go red as well, so the four mutations are run on this one file.
- **MD:** in `relinquishFill`, replace it by `pendingViewportChange = false;`. Red: H1, H2, H4, P8.

Each is made, run, seen red by an assertion that is not a set-up line, recorded with its message and the commit, and taken back. The report gives each changed line. A mutation that stays green stops the piece.

## §5 Runs, predictions, stops

**The driver** starts from `drive.mjs` of the run of 2026-12-22, sha256 d4f395dec24779e2f94a58f3eddf9c8da4896f92add655dcf7534ceeafecde7c; its new hash is recorded. It adds a script in the page, not in the app, that (i) wraps `console.debug` and stamps each `[render-trace]` line `view-state` and `viewport_query` with the page's clock, (ii) records each text of `.residency-status` with the same clock, and (iii) clicks `button.filter-cancel` 40 ms after the chosen `view-state` line and stamps the click. The click is the page's own, so the run does not show what a hand can do.

- **Case M (a move).** Open, Apply `k = 1`, wait until at least one tile has ended and Cancel stands; one real wheel notch over the map; the press 40 ms after its `view-state` line.
- **The automatic fit is not run in the app.** It hands its box to the same wait; P8, H2 and H4 carry it on the real session and canvas.

**Proof that the press fell inside the wait:** the button was there at the click; the click is less than 120 ms after the last `view-state` line; the stopped sentence was seen. A `viewport_query` with an area before the click says nothing: the earlier plan's queue sends one when a tile ends. After the click that queue is empty, so in R1 the first such request comes 118 ms or more after that `view-state` line (2 ms are left for the clock); an earlier one makes the try void.

**A try is void** if any of these fails, or if a `view-state` line or a change of the canvas's size comes in the 3 s after the press. At most six starts per case; too few valid tries is a stop.

| Run | When | Valid tries | Prediction |
|---|---|---|---|
| R1 | at the base, before any product line | 2 of M | in the 3 s after the press at least one `viewport_query` with an area, no `view-state` line before it, and the stopped sentence goes |
| R2 | at the head | 3 of M | no such request; the stopped sentence stands for 3 s. Then one wheel notch: requests follow. The end sentence is recorded, not predicted (order 11) |
| R3 | at the head, once | `e2e:jobs`, as `e2e/README.md` gives it: of the three suites considered, the one that presses this Cancel | pass, unedited |

**Not run in the app:** the first open (the load must end inside 120 ms of the press; H2 carries it), Colour by, a resize after a press.

**What cannot invalidate:** any duration but the 120 ms order above and the 118 ms of the proof.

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
| a larger map asks by itself | the session, the same | **its test G5 and its order 10 state today's fault as the wanted result, and its mutation L10 is this piece's repair.** Whichever merges second carries the change. Proposed: this piece first, and that form's G5, order 10 and L10 are turned round before its commit, with its fact 4 (a Cancel does not cancel the wait) and its clause on the doc of `relinquishFill` |
| the covering piece | the session: it adds `cancelUnplacedRows()` in `relinquishFill` | none against it: after a Cancel it too asks nothing until the next plan |
| a failed load says its cause | the session, in the look's end | none |

If the larger map merges first, its G5 becomes a second changed test here, by an amendment before code: after a Cancel inside the wait, no plan and the stopped sentence stands.

**Steps.** 1. Two form gates: the reviewer, and an architect who did not draft this. 2. The form committed, the base line filled. 3. R1, recorded. 4. The tests, H1, H2, H4 and the new P8 red, H3 green. 5. The line and the comments; all green. 6. The mutations. 7. R2 and R3. 8. Two build gates. 9. The advisor fences the words of §2.6; they are committed. 10. Main taken in, a narrow read if a path was shared, and a closing amendment of references.

**Posture,** each text opened: (a) docs/09: changes nothing. (b) ADR-019 and ADR-020: change nothing; no new command, ticket or origin; fewer requests are made. (c) what the page may call and `capabilities/`: changes nothing.

**Not claimed:** that a Cancel stops the first load of an open; that a press outlasts a map that is still moving; that the over-budget line after a Cancel is right; that a Cancel holds on the baseline arm, which only a dev-only switch selects and whose own wait is not touched.

## §10 Amendments

(empty)

### Amendment 1, 2026-12-24 (before any code; it names the base and the ruling)

1. **The ruling** after both form gates is ADV-2026-12-24-67 (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-67-a-cancel-inside-the-wait-holds-the-one-ruling-after-both-form-gates.md`). It takes the form as the joined draft has it. Item 1 takes the reading of Amendment 2 (a) into the note's words; item 8 asks both build gates to read the second half of order 17 against the code and to say whether it is true.
2. **The base** is main at `b847a1832b437dbdf5ae276483052c6df84df8ce`, the merge of pull request 485. Between `5bbe124e3e9612bc65b9dbaaecc07f22c783eb9d`, where the code was read, and that commit nothing changes under the shell's source but one test of the notices and the test runner's configuration; every fact of §0 stands on the same bytes.
3. **R1 may run at that code now.** The tests and the line wait: the piece on a failed load that says its cause is being built on the same session file, and §9 lets no two pieces stand on it together. A later amendment names the commit of main the worker starts from, says what that piece changed in the session, and says whether R1 still speaks for it.

### Amendment 2, 2026-12-25 (before any code; it names the commit the worker starts from)

1. **The worker starts from** main at the commit that holds this amendment. The last merge of code in it is `2c38dd8cb4a28a035b789b5e2158016c4ff8fd29`, pull request 489, the piece on a failed load that says its cause. Between the two stand records alone.
2. **What that piece changed in the session file:** a report of a failed load, given to the App once for each code (`tellLoadFailure`, `toldLoadFailures`, the option `onLoadFailed`), called from the first look's end and from the manager's `onTerminal`, and emptied in `reissueUnrestricted`; and comments. `relinquishFill`, `cancelViewportDebounce` and `handleViewportChange` have the same bytes as at `b847a1832b437dbdf5ae276483052c6df84df8ce`, by a comparison. Every fact of §0 stands.
3. **R1 still speaks for the base.** It ran at `a0dc4da81b03185f491033ae9c77a37fa8ba62ac` (`state/consults/2026-12-24-a-cancel-just-after-a-move-run-r1-and-the-over-budget-line-after-a-cancel-third-start-tester-report.md`). The lines it exercises are those of item 2; a failure told above the map comes from no line the wait or a press reaches.
4. **Also merged since:** pull requests 481 and 488. In the shell's source they change the summary of an opened file and the message types alone.
5. **The words of §2.6 for ADR-028** are now those of the architect's read (`state/consults/2026-12-25-after-a-cancel-and-a-move-the-release-branch-and-the-note-for-adr-028-architect-read.md`), as the base; the advisor fences them after the build gates, which say of each clause whether it is true (ADV-2026-12-25-06 item 3).

### Amendment 3, 2026-12-26 (the closing amendment, written after the results were seen; pull request 492 at `bc11dfd9c62dd7eab3c5211b8327e80c3175b089`; class 9, scope addition by `state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-01-a-cancel-inside-the-wait-holds-the-words-after-both-build-gates.md`: the source comment of item 68 of `KNOWN-LIMITATIONS.md` joins the piece)

References, figures and hashes only, and the readings the build gates ask for. No code and no test changes with this amendment.

- **The scope addition.** One clause in the source comment of item 68, by item 2 of the ruling. Its shape: a comment, no shown text. No test and no mutation, since no code changes. What §5 declares unchanged stays so. It would be invalid if the clause were untrue at the head; the narrow read signs it.
- **The commits,** on main at `57f01c4c4e883b4a7debac10c01b276e309581b8`: c7837dc46 the line, the comments and the tests; c7ad69ef7 the observed mutations; both build gates read the range up to there. Then 876182cfe the words, fa1ab5099 main at d98e77ed3 taken in, bc11dfd9c two clauses of the note of ADR-028.
- **The size,** added plus removed: `candidateArmSession.ts` 7, of them 1 of code, against 28 and 1; its test file 106 of 200; the words 8 of 14. In all 121 in 4 files. The first line of the worker's report gives the session file 113 lines; that is the sum of 7 and 106, and the session file has 7.
- **The words.** ADV-2026-12-26-01 rules the source comments of items 64 and 68 and the note of ADR-028, from the custodian's paper (`state/consults/gates/2026-12-26-a-cancel-just-after-a-move-holds-both-build-gates-joined-for-the-advisor.md`). ADV-2026-12-26-02 corrects two clauses of the note after the narrow read (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-02-two-clauses-of-the-note-on-a-cancel-after-the-narrow-read.md`): the note's body has 2885 bytes without its last newline, sha256 526759cde45eb7f490575d990fe36aa73798ad4f9f86fb2f2454654e6d45f30f. The custodian checked the commit by that hash and by a diff that shows the two places alone, as its item 3 orders.
- **The gates.** Architect: PASS WITH NOTES (`state/consults/gates/2026-12-25-a-cancel-just-after-a-move-holds-build-gate-architect.md`). Reviewer: PASS WITH NOTES (`state/consults/gates/2026-12-25-a-cancel-just-after-a-move-holds-build-gate-reviewer.md`). No finding blocked. The reviewer's narrow read of the words and of main taken in, at fa1ab5099: PASS WITH NOTES (`state/consults/gates/2026-12-26-a-cancel-just-after-a-move-holds-the-words-and-main-taken-in-narrow-read-reviewer.md`); the words stand as ruled, no code line and no test line changed after c7ad69ef7, and the change of the piece is the same before and after the merge. It signed every clause but one of the note, which ADV-2026-12-26-02 then corrected. The reviewer's bounds script at the build gate ended with exit code 1 on two lines, by a fault of its own reader; it showed the same bounds another way and did not edit the script.
- **The runs.** R1, the fault on the base, two valid tries of two: `state/consults/2026-12-24-a-cancel-just-after-a-move-run-r1-and-the-over-budget-line-after-a-cancel-third-start-tester-report.md`. R2, three valid tries with no request after any, and R3, `e2e:jobs`: the worker's report (`state/consults/gates/2026-12-25-a-cancel-just-after-a-move-holds-build-worker-report.md`). After R2's commit only comments of the test file and the ruled words follow from this piece.
- **Order 24:** since pull request 489 the attention strip or Problems tells the failure; the status sentence is as the table says.
- **Section 1's sentence** is read as the build gate of the architect words it in its answer 4:

  > Cancel stops filling the map for the view on the screen; filling starts again when you move or zoom the map, when you make the map larger after a move or a zoom, when you apply or clear a filter, when a new Colour by column makes the map load its features again, or when you open a file. One exception, as before: Cancel does not stop the first load of an opened file. While that load runs, a move made after Cancel may not be filled; the next move after it has ended is, if the load brought features to the map.

- **Claim C1** is read with: a press while an Apply's request is on its way excepted. If the kernel then refuses that Apply, the request that brings the last view back is a new look, and filling starts again although Cancel was pressed. So it was on the base; the source comment of item 68 records it.
- **Mutation MD's messages,** four red tests, from the worker's log:
  - P8: "no plan came after the Cancel: expected 1 to be +0", "the stopped sentence stands, no event after the press: expected 1 to be +0", "the move was planned, once: expected 2 to be 1";
  - H1: "no plan after the press: expected 1 to be +0", "no tile query after the press: expected 3 to be +0", "nothing is outstanding: expected [ 'sh_t84', 'sh_t85', 'sh_t86' ] to deeply equal []", "no status event after the press's own: expected 1 to be +0", "the words are the stopped sentence: expected '(the status line shows nothing)' to match /^Filling stopped — showing \d+ featur…/";
  - H2: "no plan: expected 1 to be +0", "no tile query: expected 3 to be +0", "the words are the stopped sentence with the fresh count: expected '(the status line shows nothing)' to match /^Filling stopped — showing 2 features /";
  - H4: "no over-budget event after the press: expected [ 'candidate-fill-progress', …(1) ] to not include 'candidate-over-budget'", "the words are the stopped sentence: expected 'Showing 3 features — parts of this vi…' to match /^Filling stopped — showing \d+ featur…/".
- **What goes on.** The architect's four conditions, and its one rule for a larger map after a Cancel, go to the gates of that piece (ADV-2026-12-24-67 item 7, ADV-2026-12-25-09 item 5). E1, that test H4 does not assert that no plan ran before the press, is left as it is. E2, a test for a waiting move dropped by a new Colour by column, goes to the form of the node a-move-made-after-a-cancel-before-the-first-load-has-ended-is-not-filled. Row L3 of the walkthrough stays as it is until the next piece.
- **The checks** at the head: all 10 jobs are green. The runs: DCO sign-off 51873136873; Exposure scan 51873136840; Governance CI — plan, queue, site 51873132362; Governance CI — plan, queue, site 51873136817; Ported notices 51873132370; Ported notices 51873136845; Product CI — shell 51873136911. No Rust, Cargo or workflow file is in the piece's own change.
